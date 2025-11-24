import { useState } from "react";
import { useLocation } from "wouter";
import { GoogleLogin } from "@react-oauth/google";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [adminToken, setAdminToken] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [isRegistering, setIsRegistering] = useState(false);
  const { toast } = useToast();
  const [, setLocation] = useLocation();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      const endpoint = isRegistering ? "/api/auth/register" : "/api/auth/login";
      const body = isRegistering 
        ? { email, password, adminToken }
        : { email, password };
      
      const response = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });

      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.error || "Erro na autenticação");
      }

      const data = await response.json();
      localStorage.setItem("user", JSON.stringify(data));

      toast({
        title: "Sucesso",
        description: isRegistering ? "Conta criada!" : "Login realizado!",
      });

      if (data.isAdmin) {
        setLocation("/admin");
      } else {
        setLocation("/");
      }
    } catch (error: any) {
      toast({
        title: "Erro",
        description: error.message,
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleReset = () => {
    setEmail("");
    setPassword("");
    setAdminToken("");
  };

  const handleToggleMode = () => {
    setIsRegistering(!isRegistering);
    handleReset();
  };

  const handleGoogleLogin = async (token: string) => {
    setIsLoading(true);
    try {
      const response = await fetch("/api/auth/google", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ token }),
      });

      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.error || "Erro ao fazer login com Google");
      }

      const data = await response.json();
      localStorage.setItem("user", JSON.stringify(data));

      toast({
        title: "Sucesso",
        description: "Login realizado com Google!",
      });

      if (data.isAdmin) {
        setLocation("/admin");
      } else {
        setLocation("/");
      }
    } catch (error: any) {
      toast({
        title: "Erro",
        description: error.message,
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar cartItemCount={0} />
      <main className="flex-1 py-12">
        <div className="max-w-md mx-auto px-4">
          <Card className="p-6">
            <h1 className="text-3xl font-heading font-bold mb-2 text-center">
              {isRegistering ? "Criar Conta" : "Login"}
            </h1>
            {isRegistering && (
              <p className="text-sm text-muted-foreground text-center mb-6">
                Deixe o token em branco para criar conta de cliente
              </p>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <Label htmlFor="email">Email</Label>
                <Input
                  id="email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="seu@email.com"
                  required
                  data-testid="input-email"
                />
              </div>

              <div>
                <Label htmlFor="password">Senha</Label>
                <Input
                  id="password"
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Sua senha"
                  required
                  data-testid="input-password"
                />
              </div>

              {isRegistering && (
                <div>
                  <Label htmlFor="adminToken">Token de Vendedora (Opcional)</Label>
                  <Input
                    id="adminToken"
                    type="password"
                    value={adminToken}
                    onChange={(e) => setAdminToken(e.target.value)}
                    placeholder="Deixe em branco se for cliente"
                    data-testid="input-admin-token"
                  />
                </div>
              )}

              <Button
                type="submit"
                className="w-full"
                disabled={isLoading}
                data-testid="button-submit"
              >
                {isLoading ? "Processando..." : isRegistering ? "Criar Conta" : "Entrar"}
              </Button>
            </form>

            <div className="mt-6 space-y-4">
              <div>
                <div className="relative mb-4">
                  <div className="absolute inset-0 flex items-center">
                    <div className="w-full border-t border-border"></div>
                  </div>
                  <div className="relative flex justify-center text-xs uppercase">
                    <span className="bg-background px-2 text-muted-foreground">Ou</span>
                  </div>
                </div>

                <div className="flex justify-center">
                  <GoogleLogin
                    onSuccess={(credentialResponse) => {
                      if (credentialResponse.credential) {
                        handleGoogleLogin(credentialResponse.credential);
                      }
                    }}
                    onError={() => {
                      toast({
                        title: "Erro",
                        description: "Falha ao fazer login com Google",
                        variant: "destructive",
                      });
                    }}
                  />
                </div>
              </div>

              <div className="p-4 bg-secondary/30 rounded-lg text-center text-sm">
                {isRegistering ? (
                  <>
                    <p className="mb-2">Já tem conta?</p>
                    <button
                      type="button"
                      onClick={handleToggleMode}
                      className="text-primary font-semibold hover:underline"
                    >
                      Faça login aqui
                    </button>
                  </>
                ) : (
                  <>
                    <p className="mb-2">Não tem conta?</p>
                    <button
                      type="button"
                      onClick={handleToggleMode}
                      className="text-primary font-semibold hover:underline"
                    >
                      Crie uma agora
                    </button>
                  </>
                )}
              </div>
            </div>
          </Card>

          {isRegistering && (
            <Card className="mt-4 p-4 bg-accent/5">
              <p className="text-xs text-muted-foreground">
                <strong>💡 Dica para Vendedora:</strong> Se você é a dona da loja, insira o token de vendedora ao criar a conta. Com o token correto, você terá acesso ao painel de vendas e poderá acompanhar todos os pedidos.
              </p>
            </Card>
          )}
        </div>
      </main>
      <Footer />
    </div>
  );
}

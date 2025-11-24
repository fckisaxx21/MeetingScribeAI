import { useState } from "react";
import { useLocation } from "wouter";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { useToast } from "@/hooks/use-toast";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [isRegistering, setIsRegistering] = useState(false);
  const [isAdmin, setIsAdmin] = useState(false);
  const { toast } = useToast();
  const [, setLocation] = useLocation();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      const endpoint = isRegistering ? "/api/auth/register" : "/api/auth/login";
      const body = isRegistering 
        ? { email, password, isAdmin }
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
    setIsAdmin(false);
  };

  const handleToggleMode = () => {
    setIsRegistering(!isRegistering);
    handleReset();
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
                Marque a opção abaixo se você é vendedora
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
                <div className="flex items-center space-x-2 p-3 bg-primary/5 rounded-lg border border-primary/10">
                  <Checkbox
                    id="isAdmin"
                    checked={isAdmin}
                    onCheckedChange={(checked) => setIsAdmin(checked as boolean)}
                    data-testid="checkbox-admin"
                  />
                  <Label htmlFor="isAdmin" className="cursor-pointer mb-0">
                    Sou vendedora (acesso ao painel de vendas)
                  </Label>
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

            <div className="mt-6 p-4 bg-secondary/30 rounded-lg text-center text-sm">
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
          </Card>

          {isRegistering && (
            <Card className="mt-4 p-4 bg-accent/5">
              <p className="text-xs text-muted-foreground">
                <strong>💡 Dica:</strong> Se você é a dona da loja, marque a opção "Sou vendedora" ao criar a conta. Depois de fazer login, você terá acesso ao painel de vendas onde pode acompanhar todos os pedidos e receber notificações.
              </p>
            </Card>
          )}
        </div>
      </main>
      <Footer />
    </div>
  );
}

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

export default function LoginPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar cartItemCount={0} />
      <main className="flex-1 py-12">
        <div className="max-w-md mx-auto px-4">
          <Card className="p-8">
            <h1 className="text-3xl font-heading font-bold mb-6 text-center">
              Entrar na Conta
            </h1>
            
            <div className="space-y-4">
              <p className="text-center text-muted-foreground mb-6">
                Clique abaixo para fazer login com sua conta
              </p>
              
              <Button
                onClick={() => {
                  window.location.href = "/api/login";
                }}
                className="w-full text-lg py-6"
                data-testid="button-login-replit"
              >
                Fazer Login
              </Button>
            </div>

            <div className="mt-8 p-4 bg-accent/5 rounded-lg text-center text-sm">
              <p className="text-muted-foreground">
                Use sua conta para entrar e acompanhar seus pedidos, ou fazer login com segurança.
              </p>
            </div>
          </Card>
        </div>
      </main>
      <Footer />
    </div>
  );
}

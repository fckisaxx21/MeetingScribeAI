import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { CheckCircle } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function SuccessPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1 flex items-center justify-center py-12 md:py-16">
        <div className="max-w-md w-full px-4">
          <Card className="p-8 text-center">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-green-100 text-green-600 mb-6">
              <CheckCircle className="h-8 w-8" />
            </div>
            <h1 className="text-3xl font-heading font-bold mb-3">
              Pagamento Realizado!
            </h1>
            <p className="text-muted-foreground mb-6">
              Obrigada pela sua compra! Você receberá um e-mail de confirmação em breve com os detalhes do pedido e informações de entrega.
            </p>
            <p className="text-sm text-muted-foreground mb-8">
              Número do pedido: #{Math.random().toString(36).substr(2, 9).toUpperCase()}
            </p>
            <Link href="/catalogo">
              <Button className="w-full rounded-full" size="lg">
                Continuar Comprando
              </Button>
            </Link>
            <Link href="/">
              <Button variant="outline" className="w-full mt-3 rounded-full">
                Voltar ao Início
              </Button>
            </Link>
          </Card>
        </div>
      </main>
      <Footer />
    </div>
  );
}

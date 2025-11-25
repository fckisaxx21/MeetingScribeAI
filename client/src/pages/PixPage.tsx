import { useLocation } from "wouter";
import { useEffect, useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Copy, Check } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

export default function PixPage() {
  const [location] = useLocation();
  const { toast } = useToast();
  const [copied, setCopied] = useState(false);

  const searchParams = new URLSearchParams(window.location.search);
  const pixUrl = searchParams.get("url");
  const pixData = searchParams.get("pix");

  useEffect(() => {
    if (!pixUrl && !pixData) {
      window.location.href = "/carrinho";
    }
  }, [pixUrl, pixData]);

  const handleCopyPix = () => {
    if (pixData) {
      navigator.clipboard.writeText(pixData);
      setCopied(true);
      toast({
        title: "Copiado!",
        description: "Chave PIX copiada para a área de transferência",
      });
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const handleRedirectToMercadoPago = () => {
    if (pixUrl) {
      window.location.href = pixUrl;
    }
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar cartItemCount={0} />
      <main className="flex-1 py-8 md:py-12">
        <div className="max-w-2xl mx-auto px-4 md:px-8">
          <div className="text-center mb-8">
            <h1 className="text-3xl md:text-4xl font-heading font-bold mb-2">
              Pagamento via PIX
            </h1>
            <p className="text-muted-foreground">
              Escaneie o código QR ou copie a chave para pagar
            </p>
          </div>

          <Card className="p-8">
            {pixUrl && (
              <div className="space-y-6">
                <div className="flex justify-center">
                  <div className="bg-white p-4 rounded-lg border-2 border-primary">
                    <img
                      src={`https://api.qrserver.com/v1/create-qr-code/?size=250x250&data=${encodeURIComponent(
                        pixUrl
                      )}`}
                      alt="QR Code PIX"
                      className="w-64 h-64"
                      data-testid="img-pix-qrcode"
                    />
                  </div>
                </div>

                <div className="text-center">
                  <p className="text-sm text-muted-foreground mb-4">
                    Abra o app do seu banco e escaneie este código
                  </p>
                  <Button
                    size="lg"
                    className="w-full rounded-full"
                    onClick={handleRedirectToMercadoPago}
                    data-testid="button-pix-redirect"
                  >
                    Abrir Página de Pagamento
                  </Button>
                </div>

                {pixData && (
                  <div className="border-t pt-6">
                    <p className="text-sm text-muted-foreground mb-3">
                      Ou copie a chave PIX:
                    </p>
                    <div className="flex gap-2">
                      <div className="flex-1 bg-muted p-3 rounded-lg font-mono text-sm break-all">
                        {pixData}
                      </div>
                      <Button
                        variant="outline"
                        size="icon"
                        onClick={handleCopyPix}
                        data-testid="button-copy-pix"
                      >
                        {copied ? (
                          <Check className="h-4 w-4" />
                        ) : (
                          <Copy className="h-4 w-4" />
                        )}
                      </Button>
                    </div>
                  </div>
                )}
              </div>
            )}
          </Card>

          <div className="mt-8 p-4 bg-accent/10 rounded-lg text-center">
            <p className="text-sm text-muted-foreground">
              Você será redirecionado automaticamente após confirmar o pagamento
            </p>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}

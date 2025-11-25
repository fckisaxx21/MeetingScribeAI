import { useState } from "react";
import { Link } from "wouter";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Trash2, Minus, Plus, ShoppingBag, Loader } from "lucide-react";
import { mockProducts } from "@/lib/mockData";
import type { CartItem } from "@shared/schema";
import { loadStripe } from "@stripe/stripe-js";
import { useToast } from "@/hooks/use-toast";

export default function CartPage() {
  const [cartItems, setCartItems] = useState<CartItem[]>([
    { product: mockProducts[0], quantity: 2 },
    { product: mockProducts[1], quantity: 1 },
  ]);
  const [isCheckingOut, setIsCheckingOut] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState<'pix' | 'card'>('pix');
  const { toast } = useToast();

  const updateQuantity = (productId: string, delta: number) => {
    setCartItems((items) =>
      items
        .map((item) =>
          item.product.id === productId
            ? { ...item, quantity: Math.max(0, item.quantity + delta) }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const removeItem = (productId: string) => {
    setCartItems((items) => items.filter((item) => item.product.id !== productId));
  };

  const subtotal = cartItems.reduce(
    (sum, item) => sum + parseFloat(item.product.price) * item.quantity,
    0
  );

  const handleCheckout = async () => {
    try {
      setIsCheckingOut(true);

      const user = JSON.parse(localStorage.getItem("user") || "{}");
      const buyerEmail = user.email || prompt("Digite seu email para receber a confirmação:");

      if (!buyerEmail) {
        throw new Error("Email é necessário para continuar");
      }

      const response = await fetch("/api/checkout-mercadopago", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          items: cartItems.map((item) => ({
            name: item.product.name,
            price: item.product.price,
            quantity: item.quantity,
          })),
          buyerEmail,
          paymentMethod,
        }),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || "Erro ao iniciar checkout");
      }

      const data = await response.json();
      console.log("Checkout response data:", data);
      
      if (data.error) {
        throw new Error(data.error);
      }

      if (!data.url) {
        console.error("No URL in response:", data);
        throw new Error("URL de checkout não recebida");
      }

      console.log("Redirecting to:", data.url);
      
      // Se for PIX, mostra página com QR code
      if (paymentMethod === 'pix') {
        const pixCode = data.pix ? encodeURIComponent(data.pix) : '';
        window.location.href = `/pix?url=${encodeURIComponent(data.url)}&pix=${pixCode}`;
      } else {
        // Se for card, vai direto pro Stripe
        window.location.href = data.url;
      }
    } catch (error: any) {
      console.error("Checkout error:", error);
      toast({
        title: "Erro",
        description: error.message || "Erro ao processar o pagamento",
        variant: "destructive",
      });
      setIsCheckingOut(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar cartItemCount={cartItems.reduce((sum, item) => sum + item.quantity, 0)} />
      <main className="flex-1 py-8 md:py-12">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <h1 className="text-3xl md:text-4xl font-heading font-bold mb-8">
            Carrinho de Compras
          </h1>

          {cartItems.length === 0 ? (
            <Card className="p-12 text-center">
              <ShoppingBag className="h-16 w-16 mx-auto mb-4 text-muted-foreground" />
              <h2 className="text-xl font-heading font-semibold mb-2">
                Seu carrinho está vazio
              </h2>
              <p className="text-muted-foreground mb-6">
                Adicione produtos para começar suas compras
              </p>
              <Link href="/catalogo">
                <Button>Ver Catálogo</Button>
              </Link>
            </Card>
          ) : (
            <div className="grid md:grid-cols-3 gap-8">
              <div className="md:col-span-2 space-y-4">
                {cartItems.map((item) => (
                  <Card key={item.product.id} className="p-4">
                    <div className="flex gap-4">
                      <img
                        src={item.product.image}
                        alt={item.product.name}
                        className="w-24 h-24 object-cover rounded-md bg-muted"
                        data-testid={`img-cart-${item.product.id}`}
                      />

                      <div className="flex-1">
                        <h3 className="font-heading font-semibold text-lg mb-1" data-testid={`text-cart-name-${item.product.id}`}>
                          {item.product.name}
                        </h3>
                        <p className="text-primary font-bold mb-3" data-testid={`text-cart-price-${item.product.id}`}>
                          R$ {item.product.price}
                        </p>

                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-2">
                            <Button
                              variant="outline"
                              size="icon"
                              className="h-8 w-8"
                              onClick={() => updateQuantity(item.product.id, -1)}
                              data-testid={`button-decrease-${item.product.id}`}
                            >
                              <Minus className="h-3 w-3" />
                            </Button>
                            <span className="font-semibold w-8 text-center" data-testid={`text-quantity-${item.product.id}`}>
                              {item.quantity}
                            </span>
                            <Button
                              variant="outline"
                              size="icon"
                              className="h-8 w-8"
                              onClick={() => updateQuantity(item.product.id, 1)}
                              data-testid={`button-increase-${item.product.id}`}
                            >
                              <Plus className="h-3 w-3" />
                            </Button>
                          </div>

                          <Button
                            variant="ghost"
                            size="icon"
                            onClick={() => removeItem(item.product.id)}
                            data-testid={`button-remove-${item.product.id}`}
                          >
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </div>
                      </div>
                    </div>
                  </Card>
                ))}
              </div>

              <div>
                <Card className="p-6 sticky top-20">
                  <h2 className="font-heading font-semibold text-xl mb-4">Resumo do Pedido</h2>

                  <div className="space-y-3 mb-6">
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Subtotal</span>
                      <span className="font-semibold" data-testid="text-subtotal">
                        R$ {subtotal.toFixed(2)}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Frete</span>
                      <span className="font-semibold text-primary">Grátis</span>
                    </div>
                    <div className="border-t pt-3 flex justify-between">
                      <span className="font-heading font-semibold text-lg">Total</span>
                      <span className="font-heading font-bold text-xl text-primary" data-testid="text-total">
                        R$ {subtotal.toFixed(2)}
                      </span>
                    </div>
                  </div>

                  <div className="mb-6 space-y-3">
                    <p className="text-sm font-semibold text-foreground">Método de Pagamento</p>
                    <div className="space-y-2">
                      <label className="flex items-center p-3 border rounded-lg cursor-pointer hover-elevate" data-testid="payment-pix-option">
                        <input
                          type="radio"
                          name="payment"
                          value="pix"
                          checked={paymentMethod === 'pix'}
                          onChange={() => setPaymentMethod('pix')}
                          className="mr-3"
                        />
                        <div className="flex-1">
                          <p className="font-semibold text-sm">PIX</p>
                          <p className="text-xs text-muted-foreground">Pagamento instantâneo</p>
                        </div>
                      </label>
                      <label className="flex items-center p-3 border rounded-lg cursor-pointer hover-elevate" data-testid="payment-card-option">
                        <input
                          type="radio"
                          name="payment"
                          value="card"
                          checked={paymentMethod === 'card'}
                          onChange={() => setPaymentMethod('card')}
                          className="mr-3"
                        />
                        <div className="flex-1">
                          <p className="font-semibold text-sm">Cartão de Crédito</p>
                          <p className="text-xs text-muted-foreground">Parcelado em até 12x</p>
                        </div>
                      </label>
                    </div>
                  </div>

                  <Button 
                    className="w-full rounded-full" 
                    size="lg" 
                    data-testid="button-checkout"
                    onClick={handleCheckout}
                    disabled={isCheckingOut}
                  >
                    {isCheckingOut ? (
                      <>
                        <Loader className="h-4 w-4 mr-2 animate-spin" />
                        Processando...
                      </>
                    ) : (
                      "Finalizar Compra"
                    )}
                  </Button>

                  <Link href="/catalogo">
                    <Button variant="outline" className="w-full mt-2" data-testid="button-continue-shopping">
                      Continuar Comprando
                    </Button>
                  </Link>
                </Card>
              </div>
            </div>
          )}
        </div>
      </main>
      <Footer />
    </div>
  );
}

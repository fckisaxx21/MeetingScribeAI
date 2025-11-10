import { useState } from "react";
import { useRoute, Link } from "wouter";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ProductGrid from "@/components/ProductGrid";
import { mockProducts } from "@/lib/mockData";
import { Button } from "@/components/ui/button";
import { ShoppingCart, Minus, Plus } from "lucide-react";
import type { Product } from "@shared/schema";

export default function ProductDetailPage() {
  const [, params] = useRoute("/produto/:id");
  const product = mockProducts.find((p) => p.id === params?.id);
  const [quantity, setQuantity] = useState(1);
  const [cartCount, setCartCount] = useState(0);

  if (!product) {
    return (
      <div className="min-h-screen flex flex-col">
        <Navbar />
        <main className="flex-1 flex items-center justify-center">
          <div className="text-center">
            <h1 className="text-2xl font-heading font-bold mb-4">Produto não encontrado</h1>
            <Link href="/catalogo">
              <a>
                <Button>Voltar ao Catálogo</Button>
              </a>
            </Link>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  const relatedProducts = mockProducts
    .filter((p) => p.category === product.category && p.id !== product.id)
    .slice(0, 4);

  const handleAddToCart = () => {
    setCartCount((prev) => prev + quantity);
    console.log(`${quantity}x ${product.name} adicionado ao carrinho`);
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar cartItemCount={cartCount} />
      <main className="flex-1">
        <div className="max-w-7xl mx-auto px-4 md:px-8 py-8 md:py-12">
          <div className="grid md:grid-cols-2 gap-8 md:gap-12 mb-12">
            <div className="aspect-square bg-muted rounded-lg overflow-hidden">
              <img
                src={product.image}
                alt={product.name}
                className="w-full h-full object-cover"
                data-testid="img-product-detail"
              />
            </div>

            <div className="flex flex-col">
              <h1 className="text-3xl md:text-4xl font-heading font-bold mb-4" data-testid="text-product-name">
                {product.name}
              </h1>

              <p className="text-3xl font-bold text-primary mb-6" data-testid="text-product-price">
                R$ {product.price}
              </p>

              <p className="text-muted-foreground mb-8" data-testid="text-product-description">
                {product.description}
              </p>

              <div className="space-y-4 mb-8">
                <div>
                  <label className="text-sm font-medium mb-2 block">Quantidade</label>
                  <div className="flex items-center gap-2">
                    <Button
                      variant="outline"
                      size="icon"
                      onClick={() => setQuantity(Math.max(1, quantity - 1))}
                      data-testid="button-decrease-quantity"
                    >
                      <Minus className="h-4 w-4" />
                    </Button>
                    <span className="text-xl font-semibold w-12 text-center" data-testid="text-quantity">
                      {quantity}
                    </span>
                    <Button
                      variant="outline"
                      size="icon"
                      onClick={() => setQuantity(quantity + 1)}
                      data-testid="button-increase-quantity"
                    >
                      <Plus className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </div>

              <Button
                size="lg"
                className="w-full rounded-full"
                onClick={handleAddToCart}
                data-testid="button-add-to-cart"
              >
                <ShoppingCart className="mr-2 h-5 w-5" />
                Adicionar ao Carrinho
              </Button>

              <div className="mt-8 pt-8 border-t space-y-3">
                <div className="flex items-start gap-3">
                  <div className="text-primary">✓</div>
                  <p className="text-sm text-muted-foreground">Entrega rápida e segura</p>
                </div>
                <div className="flex items-start gap-3">
                  <div className="text-primary">✓</div>
                  <p className="text-sm text-muted-foreground">Produto de alta qualidade</p>
                </div>
                <div className="flex items-start gap-3">
                  <div className="text-primary">✓</div>
                  <p className="text-sm text-muted-foreground">Design exclusivo</p>
                </div>
              </div>
            </div>
          </div>

          {relatedProducts.length > 0 && (
            <ProductGrid
              products={relatedProducts}
              title="Você Também Pode Gostar"
              onAddToCart={(p) => {
                setCartCount((prev) => prev + 1);
                console.log("Adicionado:", p.name);
              }}
            />
          )}
        </div>
      </main>
      <Footer />
    </div>
  );
}

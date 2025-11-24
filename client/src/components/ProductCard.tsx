import { Link } from "wouter";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ShoppingCart } from "lucide-react";
import type { Product } from "@shared/schema";

interface ProductCardProps {
  product: Product;
  onAddToCart?: (product: Product) => void;
}

export default function ProductCard({ product, onAddToCart }: ProductCardProps) {
  return (
    <Card className="overflow-hidden hover-elevate active-elevate-2 group">
      <Link href={`/produto/${product.id}`}>
        <a data-testid={`link-product-${product.id}`}>
          <div className="aspect-square overflow-hidden bg-white">
            <img
              src={product.image}
              alt={product.name}
              className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
              data-testid={`img-product-${product.id}`}
            />
          </div>
        </a>
      </Link>

      <div className="p-4">
        <Link href={`/produto/${product.id}`}>
          <a>
            <h3 className="font-heading font-semibold text-lg mb-2 hover:text-primary transition-colors" data-testid={`text-product-name-${product.id}`}>
              {product.name}
            </h3>
          </a>
        </Link>

        <div className="flex items-center justify-between gap-2">
          <p className="text-2xl font-bold text-primary" data-testid={`text-product-price-${product.id}`}>
            R$ {product.price}
          </p>

          <Button
            size="icon"
            onClick={() => {
              onAddToCart?.(product);
              console.log("Produto adicionado:", product.name);
            }}
            data-testid={`button-add-to-cart-${product.id}`}
          >
            <ShoppingCart className="h-4 w-4" />
          </Button>
        </div>
      </div>
    </Card>
  );
}

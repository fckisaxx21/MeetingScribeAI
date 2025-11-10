import { useState } from "react";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import CategoryGrid from "@/components/CategoryGrid";
import ProductGrid from "@/components/ProductGrid";
import ValueProps from "@/components/ValueProps";
import Footer from "@/components/Footer";
import { mockProducts } from "@/lib/mockData";
import type { Product } from "@shared/schema";

export default function HomePage() {
  const [cartCount, setCartCount] = useState(0);

  const handleAddToCart = (product: Product) => {
    setCartCount((prev) => prev + 1);
    console.log("Adicionado ao carrinho:", product.name);
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar cartItemCount={cartCount} />
      <main className="flex-1">
        <Hero />
        <CategoryGrid />
        <ProductGrid
          products={mockProducts.slice(0, 4)}
          title="Produtos em Destaque"
          onAddToCart={handleAddToCart}
        />
        <ValueProps />
      </main>
      <Footer />
    </div>
  );
}

import { useState, useMemo } from "react";
import { useLocation } from "wouter";
import Navbar from "@/components/Navbar";
import ProductGrid from "@/components/ProductGrid";
import Footer from "@/components/Footer";
import { mockProducts, categories } from "@/lib/mockData";
import { Button } from "@/components/ui/button";
import type { Product } from "@shared/schema";

export default function CatalogPage() {
  const [, navigate] = useLocation();
  const [cartCount, setCartCount] = useState(0);
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);

  const urlParams = new URLSearchParams(window.location.search);
  const categoryFromUrl = urlParams.get("categoria");

  useMemo(() => {
    if (categoryFromUrl && categoryFromUrl !== selectedCategory) {
      setSelectedCategory(categoryFromUrl);
    }
  }, [categoryFromUrl]);

  const filteredProducts = selectedCategory
    ? mockProducts.filter((p) => p.category === selectedCategory)
    : mockProducts;

  const handleAddToCart = (product: Product) => {
    setCartCount((prev) => prev + 1);
    console.log("Adicionado ao carrinho:", product.name);
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar cartItemCount={cartCount} />
      <main className="flex-1">
        <div className="bg-accent/40 py-8 md:py-12">
          <div className="max-w-7xl mx-auto px-4 md:px-8">
            <h1 className="text-3xl md:text-4xl font-heading font-bold mb-6">
              Catálogo de Produtos
            </h1>

            <div className="flex flex-wrap gap-2">
              <Button
                variant={!selectedCategory ? "default" : "outline"}
                onClick={() => {
                  setSelectedCategory(null);
                  navigate("/catalogo");
                }}
                data-testid="button-filter-all"
              >
                Todos
              </Button>
              {categories.map((cat) => (
                <Button
                  key={cat.id}
                  variant={selectedCategory === cat.id ? "default" : "outline"}
                  onClick={() => {
                    setSelectedCategory(cat.id);
                    navigate(`/catalogo?categoria=${cat.id}`);
                  }}
                  data-testid={`button-filter-${cat.id}`}
                >
                  {cat.name}
                </Button>
              ))}
            </div>
          </div>
        </div>

        <ProductGrid products={filteredProducts} onAddToCart={handleAddToCart} />
      </main>
      <Footer />
    </div>
  );
}

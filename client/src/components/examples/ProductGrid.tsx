import ProductGrid from "../ProductGrid";
import { mockProducts } from "@/lib/mockData";

export default function ProductGridExample() {
  return (
    <ProductGrid
      products={mockProducts.slice(0, 4)}
      title="Produtos em Destaque"
      onAddToCart={(p) => console.log("Added:", p.name)}
    />
  );
}

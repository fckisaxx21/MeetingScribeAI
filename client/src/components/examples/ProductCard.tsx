import ProductCard from "../ProductCard";
import { mockProducts } from "@/lib/mockData";

export default function ProductCardExample() {
  return (
    <div className="p-4 max-w-xs">
      <ProductCard product={mockProducts[0]} onAddToCart={(p) => console.log("Added:", p.name)} />
    </div>
  );
}

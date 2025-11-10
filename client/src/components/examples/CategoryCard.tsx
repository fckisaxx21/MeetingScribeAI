import CategoryCard from "../CategoryCard";
import { categories } from "@/lib/mockData";

export default function CategoryCardExample() {
  return (
    <div className="p-4">
      <CategoryCard {...categories[0]} />
    </div>
  );
}

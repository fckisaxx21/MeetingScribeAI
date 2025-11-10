import { Link } from "wouter";
import { Card } from "@/components/ui/card";

interface CategoryCardProps {
  id: string;
  name: string;
  image: string;
  description: string;
}

export default function CategoryCard({ id, name, image, description }: CategoryCardProps) {
  return (
    <Link href={`/catalogo?categoria=${id}`}>
      <a data-testid={`link-category-${id}`}>
        <Card className="overflow-hidden hover-elevate active-elevate-2 cursor-pointer group">
          <div className="aspect-square overflow-hidden">
            <img
              src={image}
              alt={name}
              className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
              data-testid={`img-category-${id}`}
            />
          </div>
          <div className="p-4">
            <h3 className="font-heading font-semibold text-lg mb-1" data-testid={`text-category-name-${id}`}>
              {name}
            </h3>
            <p className="text-sm text-muted-foreground" data-testid={`text-category-description-${id}`}>
              {description}
            </p>
          </div>
        </Card>
      </a>
    </Link>
  );
}

import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { heroImageSrc } from "@/lib/mockData";

export default function Hero() {
  return (
    <section className="relative h-[500px] md:h-[600px] overflow-hidden bg-gradient-to-br from-pink-100 via-pink-50 to-pink-100">
      <div
        className="absolute inset-0 bg-cover bg-center opacity-40"
        style={{ backgroundImage: `url(${heroImageSrc})` }}
      >
      </div>

      <div className="relative h-full max-w-7xl mx-auto px-4 md:px-8 flex items-center">
        <div className="max-w-2xl">
          <h1 className="text-4xl md:text-6xl font-heading font-bold text-primary mb-4 md:mb-6">
            Canecas que contam histórias
          </h1>
          <p className="text-lg md:text-xl text-foreground/80 mb-6 md:mb-8">
            Designs exclusivos para cada momento especial da sua vida
          </p>
          <div className="flex flex-wrap gap-4">
            <Link href="/catalogo">
              <Button size="lg" className="rounded-full px-8 text-base font-medium shadow-lg" data-testid="button-shop-now">
                Ver Catálogo
              </Button>
            </Link>
            <Link href="/sobre">
              <Button
                variant="outline"
                size="lg"
                className="rounded-full px-8 text-base font-medium"
                data-testid="button-learn-more"
              >
                Saiba Mais
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { heroImageSrc } from "@/lib/mockData";

export default function Hero() {
  return (
    <section className="relative h-[500px] md:h-[600px] overflow-hidden">
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url(${heroImageSrc})` }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-black/60 to-black/30" />
      </div>

      <div className="relative h-full max-w-7xl mx-auto px-4 md:px-8 flex items-center">
        <div className="max-w-2xl">
          <h1 className="text-4xl md:text-6xl font-heading font-bold text-white mb-4 md:mb-6">
            Canecas que contam histórias
          </h1>
          <p className="text-lg md:text-xl text-white/90 mb-6 md:mb-8">
            Designs exclusivos para cada momento especial da sua vida
          </p>
          <div className="flex flex-wrap gap-4">
            <Link href="/catalogo">
              <a data-testid="button-shop-now">
                <Button size="lg" className="rounded-full px-8 text-base font-medium shadow-lg">
                  Ver Catálogo
                </Button>
              </a>
            </Link>
            <Link href="/sobre">
              <a data-testid="button-learn-more">
                <Button
                  variant="outline"
                  size="lg"
                  className="rounded-full px-8 text-base font-medium bg-white/10 backdrop-blur-sm border-white/30 text-white hover:bg-white/20"
                >
                  Saiba Mais
                </Button>
              </a>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

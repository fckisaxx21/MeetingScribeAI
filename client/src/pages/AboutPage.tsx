import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Card } from "@/components/ui/card";
import { Heart, Sparkles, Users } from "lucide-react";

export default function AboutPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1">
        <div className="bg-gradient-to-b from-primary/5 to-transparent py-12 md:py-16">
          <div className="max-w-4xl mx-auto px-4 md:px-8 text-center">
            <h1 className="text-4xl md:text-5xl font-heading font-bold mb-6">
              Sobre a L'Essence Du Mug
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground">
              Transformando momentos ordinários em memórias extraordinárias
            </p>
          </div>
        </div>

        <div className="max-w-4xl mx-auto px-4 md:px-8 py-12 md:py-16">
          <div className="prose prose-lg max-w-none mb-12">
            <p className="text-lg text-muted-foreground leading-relaxed">
              A <span className="font-semibold text-primary">L'Essence Du Mug</span> nasceu da paixão por criar produtos
              que conectam pessoas e celebram momentos especiais. Cada caneca que produzimos é
              cuidadosamente projetada para transmitir emoções e criar laços.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6 mb-12">
            <Card className="p-6 text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 text-primary mb-4">
                <Heart className="h-8 w-8" />
              </div>
              <h3 className="font-heading font-semibold text-xl mb-2">Nossa Missão</h3>
              <p className="text-muted-foreground">
                Criar produtos que toquem o coração e celebrem a vida
              </p>
            </Card>

            <Card className="p-6 text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 text-primary mb-4">
                <Sparkles className="h-8 w-8" />
              </div>
              <h3 className="font-heading font-semibold text-xl mb-2">Nossos Valores</h3>
              <p className="text-muted-foreground">
                Qualidade, criatividade e dedicação em cada detalhe
              </p>
            </Card>

            <Card className="p-6 text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 text-primary mb-4">
                <Users className="h-8 w-8" />
              </div>
              <h3 className="font-heading font-semibold text-xl mb-2">Nossa Comunidade</h3>
              <p className="text-muted-foreground">
                Milhares de clientes satisfeitos em todo o Brasil
              </p>
            </Card>
          </div>

          <Card className="p-8 bg-accent/30">
            <h2 className="font-heading font-semibold text-2xl mb-4">Por Que Escolher a L'Essence Du Mug?</h2>
            <ul className="space-y-3">
              <li className="flex items-start gap-3">
                <div className="text-primary mt-1">✓</div>
                <span className="text-muted-foreground">
                  <strong className="text-foreground">Designs Exclusivos:</strong> Criados por nossa equipe de designers talentosos
                </span>
              </li>
              <li className="flex items-start gap-3">
                <div className="text-primary mt-1">✓</div>
                <span className="text-muted-foreground">
                  <strong className="text-foreground">Qualidade Premium:</strong> Materiais de alta durabilidade e acabamento impecável
                </span>
              </li>
              <li className="flex items-start gap-3">
                <div className="text-primary mt-1">✓</div>
                <span className="text-muted-foreground">
                  <strong className="text-foreground">Entrega Rápida:</strong> Enviamos para todo o Brasil com segurança
                </span>
              </li>
              <li className="flex items-start gap-3">
                <div className="text-primary mt-1">✓</div>
                <span className="text-muted-foreground">
                  <strong className="text-foreground">Atendimento Personalizado:</strong> Estamos aqui para ajudar você
                </span>
              </li>
            </ul>
          </Card>
        </div>
      </main>
      <Footer />
    </div>
  );
}

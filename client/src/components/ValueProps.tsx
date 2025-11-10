import { Truck, Shield, Heart } from "lucide-react";

export default function ValueProps() {
  const props = [
    {
      icon: Truck,
      title: "Entrega Rápida",
      description: "Receba em casa com segurança e agilidade",
    },
    {
      icon: Shield,
      title: "Qualidade Garantida",
      description: "Produtos de alta qualidade e durabilidade",
    },
    {
      icon: Heart,
      title: "Feito com Carinho",
      description: "Designs exclusivos para momentos especiais",
    },
  ];

  return (
    <section className="py-12 md:py-16 bg-accent/40">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12">
          {props.map((prop, index) => (
            <div key={index} className="text-center" data-testid={`value-prop-${index}`}>
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 text-primary mb-4">
                <prop.icon className="h-8 w-8" />
              </div>
              <h3 className="font-heading font-semibold text-xl mb-2">{prop.title}</h3>
              <p className="text-muted-foreground">{prop.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

import { Link } from "wouter";
import { Instagram, Facebook, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function Footer() {
  return (
    <footer className="bg-accent/30 border-t mt-auto">
      <div className="max-w-7xl mx-auto px-4 md:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <h3 className="font-heading font-bold text-xl text-primary mb-4">
              L'Essence Du Mug
            </h3>
            <p className="text-sm text-muted-foreground">
              Canecas personalizadas para tornar seus momentos ainda mais especiais.
            </p>
          </div>

          <div>
            <h4 className="font-heading font-semibold mb-4">Navegação</h4>
            <ul className="space-y-2">
              <li>
                <Link href="/">
                  <a className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                    Início
                  </a>
                </Link>
              </li>
              <li>
                <Link href="/catalogo">
                  <a className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                    Catálogo
                  </a>
                </Link>
              </li>
              <li>
                <Link href="/sobre">
                  <a className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                    Sobre
                  </a>
                </Link>
              </li>
              <li>
                <Link href="/contato">
                  <a className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                    Contato
                  </a>
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-heading font-semibold mb-4">Categorias</h4>
            <ul className="space-y-2">
              <li>
                <Link href="/catalogo?categoria=football">
                  <a className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                    Times de Futebol
                  </a>
                </Link>
              </li>
              <li>
                <Link href="/catalogo?categoria=relationships">
                  <a className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                    Relacionamentos
                  </a>
                </Link>
              </li>
              <li>
                <Link href="/catalogo?categoria=celebrations">
                  <a className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                    Comemorações
                  </a>
                </Link>
              </li>
              <li>
                <Link href="/catalogo?categoria=characters">
                  <a className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                    Personagens
                  </a>
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-heading font-semibold mb-4">Redes Sociais</h4>
            <div className="flex gap-2">
              <Button variant="ghost" size="icon" data-testid="button-instagram">
                <Instagram className="h-5 w-5" />
              </Button>
              <Button variant="ghost" size="icon" data-testid="button-facebook">
                <Facebook className="h-5 w-5" />
              </Button>
              <Button variant="ghost" size="icon" data-testid="button-email">
                <Mail className="h-5 w-5" />
              </Button>
            </div>
          </div>
        </div>

        <div className="border-t mt-8 pt-8 text-center text-sm text-muted-foreground">
          <p>&copy; {new Date().getFullYear()} L'Essence Du Mug. Todos os direitos reservados.</p>
        </div>
      </div>
    </footer>
  );
}

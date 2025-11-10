import type { Product } from "@shared/schema";

import heroImage from "@assets/generated_images/Hero_lifestyle_mug_scene_3c4436b1.png";
import footballCategory from "@assets/generated_images/Football_teams_category_2e4f191c.png";
import relationshipsCategory from "@assets/generated_images/Relationships_category_74ac20f7.png";
import charactersCategory from "@assets/generated_images/Characters_and_celebrations_category_597f2cd6.png";
import loveMug from "@assets/generated_images/Love_quote_mug_product_d58f202f.png";
import footballMug from "@assets/generated_images/Football_team_mug_product_05f6ad22.png";
import birthdayMug from "@assets/generated_images/Birthday_celebration_mug_product_5d5f1a80.png";
import characterMug from "@assets/generated_images/Character_mug_product_053b3660.png";

export const heroImageSrc = heroImage;

export const categories = [
  {
    id: "football",
    name: "Times de Futebol",
    image: footballCategory,
    description: "Canecas com seus times favoritos",
  },
  {
    id: "relationships",
    name: "Relacionamentos",
    image: relationshipsCategory,
    description: "Presentes românticos e especiais",
  },
  {
    id: "celebrations",
    name: "Comemorações",
    image: charactersCategory,
    description: "Para datas especiais e festas",
  },
  {
    id: "characters",
    name: "Personagens",
    image: charactersCategory,
    description: "Seus personagens favoritos",
  },
];

export const mockProducts: Product[] = [
  {
    id: "1",
    name: "Caneca Love Forever",
    description: "Caneca romântica perfeita para presentear quem você ama. Design exclusivo com coração e mensagem especial.",
    price: "49.90",
    category: "relationships",
    image: loveMug,
  },
  {
    id: "2",
    name: "Caneca Time do Coração",
    description: "Mostre seu amor pelo time com esta caneca exclusiva. Cores vibrantes e logo oficial.",
    price: "54.90",
    category: "football",
    image: footballMug,
  },
  {
    id: "3",
    name: "Caneca Aniversário Especial",
    description: "Comemore com estilo! Caneca festiva perfeita para celebrar momentos especiais.",
    price: "44.90",
    category: "celebrations",
    image: birthdayMug,
  },
  {
    id: "4",
    name: "Caneca Super Herói",
    description: "Para os fãs de super heróis! Design moderno e cores vibrantes.",
    price: "52.90",
    category: "characters",
    image: characterMug,
  },
  {
    id: "5",
    name: "Caneca Dia dos Namorados",
    description: "Surpreenda seu amor com esta caneca romântica exclusiva.",
    price: "49.90",
    category: "relationships",
    image: loveMug,
  },
  {
    id: "6",
    name: "Caneca Campeão",
    description: "Para os verdadeiros campeões! Caneca com design esportivo.",
    price: "54.90",
    category: "football",
    image: footballMug,
  },
  {
    id: "7",
    name: "Caneca Festa Infantil",
    description: "Alegre e colorida, perfeita para festas e celebrações infantis.",
    price: "44.90",
    category: "celebrations",
    image: birthdayMug,
  },
  {
    id: "8",
    name: "Caneca Aventura",
    description: "Para os aventureiros de plantão! Design inspirado em personagens clássicos.",
    price: "52.90",
    category: "characters",
    image: characterMug,
  },
];

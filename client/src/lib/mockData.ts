import type { Product } from "@shared/schema";

import stitchMug1 from "@assets/WhatsApp Image 2025-11-10 at 11.25.04 AM (2)_1762784761333.jpeg";
import footballMug1 from "@assets/WhatsApp Image 2025-11-10 at 11.25.04 AM (1)_1762784761334.jpeg";
import footballMug2 from "@assets/WhatsApp Image 2025-11-10 at 11.25.04 AM_1762784761335.jpeg";
import birthdayMug1 from "@assets/WhatsApp Image 2025-11-10 at 11.25.03 AM (3)_1762784761335.jpeg";
import birthdayMug2 from "@assets/WhatsApp Image 2025-11-10 at 11.25.03 AM (2)_1762784761336.jpeg";
import stitchMug2 from "@assets/WhatsApp Image 2025-11-10 at 11.25.03 AM (1)_1762784761336.jpeg";
import loveMug1 from "@assets/WhatsApp Image 2025-11-10 at 11.25.03 AM_1762784761336.jpeg";

export const heroImageSrc = stitchMug1;

export const categories = [
  {
    id: "characters",
    name: "Personagens",
    image: stitchMug1,
    description: "Seus personagens favoritos",
  },
  {
    id: "relationships",
    name: "Amor",
    image: loveMug1,
    description: "Presentes românticos e especiais",
  },
  {
    id: "celebrations",
    name: "Aniversários",
    image: birthdayMug1,
    description: "Para datas especiais e festas",
  },
  {
    id: "football",
    name: "Times de Futebol",
    image: footballMug1,
    description: "Canecas com seus times favoritos",
  },
];

export const mockProducts: Product[] = [
  {
    id: "1",
    name: "Caneca Stitch - We Love",
    description: "Caneca fofa do Stitch perfeita para os fãs! Design exclusivo e colorido com o personagem mais amado.",
    price: "45.90",
    category: "characters",
    image: stitchMug1,
    images: [stitchMug1, stitchMug2],
  },
  {
    id: "2",
    name: "Caneca Te Quero Pra Vida Toda",
    description: "Caneca romântica com Stitch e mensagem de amor. Presente perfeito para demonstrar carinho.",
    price: "45.90",
    category: "relationships",
    image: loveMug1,
    images: [loveMug1, stitchMug2, stitchMug1],
  },
  {
    id: "3",
    name: "Caneca Feliz Aniversário",
    description: "Celebre com estilo! Caneca delicada em tons de rosa com design festivo e cupcake.",
    price: "42.90",
    category: "celebrations",
    image: birthdayMug2,
    images: [birthdayMug2, birthdayMug1, stitchMug1],
  },
  {
    id: "4",
    name: "Caneca Flamengo - Quando Ganha",
    description: "Para torcedores apaixonados! Caneca divertida do Flamengo com design exclusivo.",
    price: "47.90",
    category: "football",
    image: footballMug1,
    images: [footballMug1, footballMug2, stitchMug1],
  },
  {
    id: "5",
    name: "Caneca Stitch Casal Rosa e Azul",
    description: "Conjunto romântico com Stitch e Angel. Perfeito para casais apaixonados!",
    price: "45.90",
    category: "relationships",
    image: stitchMug2,
    images: [stitchMug2, loveMug1, stitchMug1],
  },
  {
    id: "6",
    name: "Caneca Corinthians - Quando Perde",
    description: "Caneca engraçada do Corinthians. Presente divertido para os corintianos de coração!",
    price: "47.90",
    category: "football",
    image: footballMug2,
    images: [footballMug2, footballMug1, stitchMug1],
  },
  {
    id: "7",
    name: "Caneca Repetiu Repetiu",
    description: "Design fofo de aniversário com tons pastéis e detalhes delicados.",
    price: "42.90",
    category: "celebrations",
    image: birthdayMug1,
    images: [birthdayMug1, birthdayMug2, loveMug1],
  },
  {
    id: "8",
    name: "Caneca Stitch Wink",
    description: "Stitch piscando de forma super fofa! Design exclusivo e cores vibrantes.",
    price: "45.90",
    category: "characters",
    image: stitchMug1,
    images: [stitchMug1, stitchMug2, birthdayMug1],
  },
];

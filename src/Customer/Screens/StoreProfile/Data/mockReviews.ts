// Dados fictícios até existir o endpoint de avaliações
import type {
  StoreReview,
  StoreReviewsSummary,
} from "@/Customer/Types/storeProfile";

export const MOCK_REVIEWS_SUMMARY: StoreReviewsSummary = {
  rating: 4.9,
  total: 128,
  distribution: [
    { stars: 5, percent: 90 },
    { stars: 4, percent: 8 },
    { stars: 3, percent: 2 },
    { stars: 2, percent: 0 },
    { stars: 1, percent: 0 },
  ],
};

export const MOCK_REVIEWS: StoreReview[] = [
  {
    id: "1",
    name: "Mariana Souza",
    initials: "MS",
    time: "há 3 dias",
    rating: 5,
    text: "Atendimento muito atencioso e a entrega chegou antes do prazo. Recomendo!",
  },
  {
    id: "2",
    name: "Rafael Oliveira",
    initials: "RO",
    time: "há 1 semana",
    rating: 5,
    text: "Tudo chegou bem embalado e em perfeito estado. Qualidade excelente.",
  },
  {
    id: "3",
    name: "Camila Ferreira",
    initials: "CF",
    time: "há 2 semanas",
    rating: 4,
    text: "Gostei bastante da qualidade. A entrega demorou um pouco mais que o previsto.",
  },
  {
    id: "4",
    name: "Lucas Martins",
    initials: "LM",
    time: "há 3 semanas",
    rating: 5,
    text: "Comunicação rápida e embalagem caprichada. Com certeza vou comprar de novo.",
  },
  {
    id: "5",
    name: "Beatriz Almeida",
    initials: "BA",
    time: "há 1 mês",
    rating: 4,
    text: "Boa experiência no geral, atendimento cordial e pedido conforme o anunciado.",
  },
  {
    id: "6",
    name: "Fernanda Lima",
    initials: "FL",
    time: "há 2 meses",
    rating: 3,
    text: "A qualidade é boa, mas o pedido atrasou e precisei entrar em contato.",
  },
];

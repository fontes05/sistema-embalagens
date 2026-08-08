import {
  CalculatorAnswers,
  ProductRecommendation,
} from "@/types/calculator";

const products: ProductRecommendation[] = [
  {
    id: "caixa-hamburguer-g",
    name: "Caixa para Hambúrguer G",
    category: "Hambúrguer",
    description: "Caixa ideal para hambúrgueres artesanais e combos.",
    reason: "Indicada para hambúrgueres e operações com delivery.",
    tags: ["hamburgueria", "hamburguer", "delivery"],
  },
  {
    id: "papel-antigordura",
    name: "Papel Antigordura",
    category: "Proteção",
    description: "Ajuda a proteger a embalagem contra gordura e umidade.",
    reason: "Ideal para produtos quentes e com maior quantidade de gordura.",
    tags: ["hamburgueria", "hamburguer", "delivery", "balcao"],
  },
  {
    id: "sacola-kraft-m",
    name: "Sacola Kraft M",
    category: "Sacolas",
    description: "Sacola resistente para transportar pedidos e combos.",
    reason: "Recomendada para operações que trabalham com delivery.",
    tags: ["delivery", "hamburgueria", "pizzaria", "marmitaria"],
  },
  {
    id: "copo-500",
    name: "Copo 500 ml",
    category: "Copos",
    description: "Copo para bebidas frias, ideal para delivery.",
    reason: "Boa opção para bebidas e combos.",
    tags: ["bebidas", "delivery", "hamburgueria", "pizzaria"],
  },
  {
    id: "tampa-500",
    name: "Tampa para Copo 500 ml",
    category: "Tampas",
    description: "Tampa compatível com copos de 500 ml.",
    reason: "Recomendada para transporte seguro de bebidas.",
    tags: ["bebidas", "delivery"],
  },
  {
    id: "marmita-750",
    name: "Marmita 750 ml",
    category: "Marmitas",
    description: "Embalagem para refeições completas e porções maiores.",
    reason: "Indicada para marmitas e refeições individuais.",
    tags: ["marmitaria", "restaurante", "delivery"],
  },
];

export function getRecommendations(
  answers: CalculatorAnswers
): ProductRecommendation[] {
  const selected = [
    answers.segment,
    ...answers.products,
    answers.service,
  ];

  const scored = products.map((product) => {
    const score = product.tags.reduce((total, tag) => {
      return total + (selected.includes(tag) ? 1 : 0);
    }, 0);

    return {
      product,
      score,
    };
  });

  return scored
    .filter((item) => item.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, 5)
    .map((item) => item.product);
}
export interface CalculatorAnswers {
  segment: string;
  products: string[];
  volume: string;
  service: string;
}

export interface ProductRecommendation {
  id: string;
  name: string;
  category: string;
  description: string;
  reason: string;
  tags: string[];
}
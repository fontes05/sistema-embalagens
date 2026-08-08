"use client";

import { getRecommendations } from "@/lib/recommendations";
import { useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  Package,
  Check,
} from "lucide-react";

import RecommendationResults from "./RecommendationResults";

const steps = [
  "Segmento",
  "Produtos",
  "Volume",
  "Atendimento",
];

const segments = [
  { id: "hamburgueria", label: "Hamburgueria", icon: "🍔" },
  { id: "pizzaria", label: "Pizzaria", icon: "🍕" },
  { id: "acai", label: "Açaí", icon: "🥤" },
  { id: "marmitaria", label: "Marmitaria", icon: "🍱" },
  { id: "restaurante", label: "Restaurante", icon: "🍽️" },
  { id: "confeitaria", label: "Confeitaria", icon: "🍰" },
];

const products = [
  { id: "hamburguer", label: "Hambúrguer" },
  { id: "batata", label: "Batata" },
  { id: "pizza", label: "Pizza" },
  { id: "marmita", label: "Marmita" },
  { id: "bebidas", label: "Bebidas" },
  { id: "sobremesas", label: "Sobremesas" },
];

const volumes = [
  { id: "ate30", label: "Até 30 pedidos", description: "por dia" },
  { id: "30a60", label: "30 a 60 pedidos", description: "por dia" },
  { id: "60a100", label: "60 a 100 pedidos", description: "por dia" },
  { id: "mais100", label: "Mais de 100 pedidos", description: "por dia" },
];

const services = [
  {
    id: "delivery",
    label: "Delivery",
    description: "Pedidos entregues",
    icon: "🛵",
  },
  {
    id: "balcao",
    label: "Balcão",
    description: "Retirada no local",
    icon: "🏪",
  },
  {
    id: "ambos",
    label: "Delivery + Balcão",
    description: "Os dois formatos",
    icon: "📦",
  },
];

export default function Calculator() {
  const [step, setStep] = useState(0);

  const [answers, setAnswers] = useState({
    segment: "",
    products: [] as string[],
    volume: "",
    service: "",
  });

const [recommendations, setRecommendations] = useState<
  ReturnType<typeof getRecommendations>
>([]);

  function selectSegment(value: string) {
    setAnswers((current) => ({
      ...current,
      segment: value,
    }));
  }

  function toggleProduct(value: string) {
    setAnswers((current) => {
      const exists = current.products.includes(value);

      return {
        ...current,
        products: exists
          ? current.products.filter((item) => item !== value)
          : [...current.products, value],
      };
    });
  }

  function selectVolume(value: string) {
    setAnswers((current) => ({
      ...current,
      volume: value,
    }));
  }

  function selectService(value: string) {
    setAnswers((current) => ({
      ...current,
      service: value,
    }));
  }

  function canContinue() {
    if (step === 0) return !!answers.segment;
    if (step === 1) return answers.products.length > 0;
    if (step === 2) return !!answers.volume;
    if (step === 3) return !!answers.service;

    return false;
  }

function nextStep() {
  if (!canContinue()) return;

  if (step < steps.length - 1) {
    setStep((current) => current + 1);
  } else {
    const result = getRecommendations(answers);

    setRecommendations(result);
  }
}

  function previousStep() {
    if (step > 0) {
      setStep((current) => current - 1);
    }
  }

  if (recommendations.length > 0) {
  return (
    <main className="min-h-screen bg-slate-50">
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex h-20 max-w-5xl items-center px-6">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-slate-900">
              <Package className="h-5 w-5 text-white" />
            </div>

            <div>
              <p className="font-bold text-slate-900">
                Calculadora de Embalagens
              </p>

              <p className="text-xs text-slate-500">
                Sua recomendação personalizada
              </p>
            </div>
          </div>
        </div>
      </header>

      <div className="px-6 py-16">
        <RecommendationResults
          recommendations={recommendations}
          onRestart={() => {
            setRecommendations([]);
            setStep(0);
          }}
        />
      </div>
    </main>
  );
}

  return (
    <main className="min-h-screen bg-slate-50">
      {/* Header */}
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex h-20 max-w-5xl items-center px-6">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-slate-900">
              <Package className="h-5 w-5 text-white" />
            </div>

            <div>
              <p className="font-bold text-slate-900">
                Calculadora de Embalagens
              </p>

              <p className="text-xs text-slate-500">
                Encontre a embalagem ideal
              </p>
            </div>
          </div>
        </div>
      </header>

      {/* Content */}
      <div className="mx-auto max-w-3xl px-6 py-12">
        {/* Progress */}
        <div className="mb-12">
          <div className="mb-4 flex items-center justify-between">
            <span className="text-sm font-semibold text-slate-900">
              Passo {step + 1} de {steps.length}
            </span>

            <span className="text-sm text-slate-500">
              {steps[step]}
            </span>
          </div>

          <div className="h-2 overflow-hidden rounded-full bg-slate-200">
            <div
              className="h-full rounded-full bg-slate-900 transition-all duration-500"
              style={{
                width: `${((step + 1) / steps.length) * 100}%`,
              }}
            />
          </div>
        </div>

        {/* Step 1 */}
        {step === 0 && (
          <div>
            <div className="mb-8">
              <h1 className="text-3xl font-bold tracking-tight text-slate-900">
                Qual é o seu segmento?
              </h1>

              <p className="mt-2 text-slate-500">
                Isso nos ajuda a entender melhor sua operação.
              </p>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              {segments.map((item) => {
                const selected = answers.segment === item.id;

                return (
                  <button
                    key={item.id}
                    onClick={() => selectSegment(item.id)}
                    className={`relative flex items-center gap-4 rounded-2xl border p-5 text-left transition ${
                      selected
                        ? "border-slate-900 bg-white shadow-md"
                        : "border-slate-200 bg-white hover:border-slate-400"
                    }`}
                  >
                    <span className="text-3xl">{item.icon}</span>

                    <span className="font-semibold text-slate-900">
                      {item.label}
                    </span>

                    {selected && (
                      <span className="absolute right-4 top-4 flex h-6 w-6 items-center justify-center rounded-full bg-slate-900">
                        <Check className="h-3.5 w-3.5 text-white" />
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* Step 2 */}
        {step === 1 && (
          <div>
            <div className="mb-8">
              <h1 className="text-3xl font-bold tracking-tight text-slate-900">
                O que você vende?
              </h1>

              <p className="mt-2 text-slate-500">
                Selecione todos os produtos que fazem parte da sua operação.
              </p>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              {products.map((item) => {
                const selected = answers.products.includes(item.id);

                return (
                  <button
                    key={item.id}
                    onClick={() => toggleProduct(item.id)}
                    className={`flex items-center justify-between rounded-2xl border p-5 text-left transition ${
                      selected
                        ? "border-slate-900 bg-white shadow-md"
                        : "border-slate-200 bg-white hover:border-slate-400"
                    }`}
                  >
                    <span className="font-semibold text-slate-900">
                      {item.label}
                    </span>

                    <span
                      className={`flex h-6 w-6 items-center justify-center rounded-md border ${
                        selected
                          ? "border-slate-900 bg-slate-900"
                          : "border-slate-300"
                      }`}
                    >
                      {selected && (
                        <Check className="h-3.5 w-3.5 text-white" />
                      )}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* Step 3 */}
        {step === 2 && (
          <div>
            <div className="mb-8">
              <h1 className="text-3xl font-bold tracking-tight text-slate-900">
                Qual é o seu volume de pedidos?
              </h1>

              <p className="mt-2 text-slate-500">
                Considere uma média de pedidos por dia.
              </p>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              {volumes.map((item) => {
                const selected = answers.volume === item.id;

                return (
                  <button
                    key={item.id}
                    onClick={() => selectVolume(item.id)}
                    className={`rounded-2xl border p-6 text-left transition ${
                      selected
                        ? "border-slate-900 bg-white shadow-md"
                        : "border-slate-200 bg-white hover:border-slate-400"
                    }`}
                  >
                    <span className="block text-lg font-bold text-slate-900">
                      {item.label}
                    </span>

                    <span className="mt-1 block text-sm text-slate-500">
                      {item.description}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* Step 4 */}
        {step === 3 && (
          <div>
            <div className="mb-8">
              <h1 className="text-3xl font-bold tracking-tight text-slate-900">
                Como você atende seus clientes?
              </h1>

              <p className="mt-2 text-slate-500">
                Escolha a opção que melhor representa sua operação.
              </p>
            </div>

            <div className="space-y-4">
              {services.map((item) => {
                const selected = answers.service === item.id;

                return (
                  <button
                    key={item.id}
                    onClick={() => selectService(item.id)}
                    className={`flex w-full items-center gap-5 rounded-2xl border p-6 text-left transition ${
                      selected
                        ? "border-slate-900 bg-white shadow-md"
                        : "border-slate-200 bg-white hover:border-slate-400"
                    }`}
                  >
                    <span className="text-3xl">{item.icon}</span>

                    <div>
                      <span className="block font-bold text-slate-900">
                        {item.label}
                      </span>

                      <span className="mt-1 block text-sm text-slate-500">
                        {item.description}
                      </span>
                    </div>

                    {selected && (
                      <span className="ml-auto flex h-7 w-7 items-center justify-center rounded-full bg-slate-900">
                        <Check className="h-4 w-4 text-white" />
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* Navigation */}
        <div className="mt-12 flex items-center justify-between border-t border-slate-200 pt-6">
          <button
            onClick={previousStep}
            disabled={step === 0}
            className="inline-flex h-12 items-center gap-2 rounded-xl px-5 font-semibold text-slate-600 transition hover:bg-white disabled:cursor-not-allowed disabled:opacity-30"
          >
            <ArrowLeft className="h-4 w-4" />
            Voltar
          </button>

          <button
            onClick={nextStep}
            disabled={!canContinue()}
            className="inline-flex h-12 items-center gap-2 rounded-xl bg-slate-900 px-6 font-semibold text-white transition hover:bg-slate-800 disabled:cursor-not-allowed disabled:opacity-40"
          >
            {step === steps.length - 1 ? "Ver recomendações" : "Continuar"}

            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </div>
    </main>
  );
}
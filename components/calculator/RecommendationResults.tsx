import type { ProductRecommendation } from "@/types/calculator";
import { Check, Package, RotateCcw } from "lucide-react";

interface RecommendationResultsProps {
  recommendations: ProductRecommendation[];
  onRestart: () => void;
}

export default function RecommendationResults({
  recommendations,
  onRestart,
}: RecommendationResultsProps) {
  return (
    <div className="mx-auto max-w-5xl">
      {/* Header */}
      <div className="mb-10 text-center">
        <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-slate-900">
          <Check className="h-7 w-7 text-white" />
        </div>

        <h1 className="text-3xl font-bold tracking-tight text-slate-900">
          Encontramos as embalagens ideais
        </h1>

        <p className="mx-auto mt-3 max-w-2xl text-slate-500">
          Com base nas informações da sua operação, selecionamos algumas
          opções que podem fazer sentido para o seu negócio.
        </p>
      </div>

      {/* Recommendations */}
      <div className="grid gap-5 md:grid-cols-2">
        {recommendations.map((product) => (
          <div
            key={product.id}
            className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:border-slate-300 hover:shadow-md"
          >
            <div className="flex items-start gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-slate-100">
                <Package className="h-6 w-6 text-slate-700" />
              </div>

              <div className="min-w-0">
                <span className="text-xs font-semibold uppercase tracking-wide text-slate-400">
                  {product.category}
                </span>

                <h2 className="mt-1 text-lg font-bold text-slate-900">
                  {product.name}
                </h2>
              </div>
            </div>

            <p className="mt-5 text-sm leading-6 text-slate-600">
              {product.description}
            </p>

            <div className="mt-4 rounded-xl bg-slate-50 p-4">
              <p className="text-sm font-medium text-slate-700">
                Por que recomendamos?
              </p>

              <p className="mt-1 text-sm leading-5 text-slate-500">
                {product.reason}
              </p>
            </div>

            {/* Tags */}
            {product.tags?.length > 0 && (
              <div className="mt-4 flex flex-wrap gap-2">
                {product.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-500"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Restart */}
      <div className="mt-10 flex justify-center">
        <button
          type="button"
          onClick={onRestart}
          className="inline-flex h-12 items-center gap-2 rounded-xl border border-slate-200 bg-white px-6 font-semibold text-slate-700 transition hover:border-slate-300 hover:bg-slate-50"
        >
          <RotateCcw className="h-4 w-4" />
          Refazer cálculo
        </button>
      </div>
    </div>
  );
}
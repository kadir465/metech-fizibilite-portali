import React from 'react';
import {
  ArrowRight,
  Cog,
  GitCommitHorizontal,
} from 'lucide-react';
import type { Product } from '../../types/product';

interface ProductionProfileProps {
  product: Product;
}

export const ProductionProfile: React.FC<ProductionProfileProps> = ({ product }) => {
  const { production } = product;

  return (
    <div className="space-y-5">
      <div className="break-inside-avoid rounded-lg border border-slate-200/90 bg-white p-5 shadow-sm">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-slate-500">
            <Cog className="h-4 w-4 text-blue-700" aria-hidden="true" />
            <span>Temel Makine Parkuru ve Ekipmanlar</span>
          </div>
          <span className="font-mono tabular-nums rounded border border-slate-200 bg-slate-50 px-2 py-0.5 text-[11px] font-medium text-slate-600">
            {production.coreMachines.length} kalem
          </span>
        </div>
        <div className="mt-4 grid grid-cols-1 gap-3 md:grid-cols-2 lg:grid-cols-3">
          {production.coreMachines.map((machine, index) => (
            <div
              key={`${machine}-${index}`}
              className="flex items-start gap-3 rounded-md border border-slate-200/90 bg-slate-50/70 p-3.5"
            >
              <span className="font-mono tabular-nums flex h-6 w-6 shrink-0 items-center justify-center rounded bg-slate-900 text-[11px] font-semibold text-white">
                {String(index + 1).padStart(2, '0')}
              </span>
              <p className="text-sm font-medium leading-snug text-slate-800">{machine}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="break-inside-avoid rounded-lg border border-slate-200/90 bg-white p-5 shadow-sm">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-slate-500">
            <GitCommitHorizontal className="h-4 w-4 text-blue-700" aria-hidden="true" />
            <span>Üretim Akış Adımları</span>
          </div>
          <span className="font-mono tabular-nums rounded border border-slate-200 bg-slate-50 px-2 py-0.5 text-[11px] font-medium text-slate-600">
            {production.workflowSteps.length} aşama
          </span>
        </div>

        <ol className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-5">
          {production.workflowSteps.map((step, index) => {
            const showRightArrow =
              index !== production.workflowSteps.length - 1 && (index + 1) % 5 !== 0;

            return (
              <li
                key={`${step}-${index}`}
                className="relative flex flex-col rounded-md border border-slate-200/90 bg-slate-50 p-3.5"
              >
                <div className="flex items-center gap-2">
                  <span className="font-mono tabular-nums inline-flex h-6 items-center justify-center rounded border border-blue-200 bg-blue-50 px-2 text-xs font-bold text-blue-700">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <span className="text-[11px] font-medium uppercase tracking-wide text-slate-400">
                    Aşama
                  </span>
                </div>
                <p className="mt-2.5 text-sm font-medium leading-snug text-slate-800">
                  {step}
                </p>

                {showRightArrow && (
                  <span
                    aria-hidden="true"
                    className="absolute -right-[14px] top-1/2 z-10 hidden h-5 w-5 -translate-y-1/2 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-500 shadow-sm lg:flex"
                  >
                    <ArrowRight className="h-3 w-3" />
                  </span>
                )}
              </li>
            );
          })}
        </ol>
      </div>
    </div>
  );
};

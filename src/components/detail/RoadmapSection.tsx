import React from 'react';
import { AlertTriangle, Award, CalendarRange } from 'lucide-react';
import type { Product } from '../../types/product';

interface RoadmapSectionProps {
  product: Product;
}

export const RoadmapSection: React.FC<RoadmapSectionProps> = ({ product }) => {
  const { compliance } = product;

  return (
    <div className="space-y-5">
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        <div className="break-inside-avoid rounded-lg border border-slate-200/90 bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between gap-2 border-b border-slate-100 pb-3">
            <div className="flex items-center gap-2">
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md border border-blue-200 bg-blue-50 text-blue-700">
                <Award className="h-4 w-4" aria-hidden="true" />
              </span>
              <h3 className="text-sm font-semibold text-slate-900">
                Gerekli İzinler ve Kalite Standartları
              </h3>
            </div>
            <span className="font-mono tabular-nums rounded border border-slate-200 bg-slate-50 px-2 py-0.5 text-[11px] font-medium text-slate-600">
              {compliance.certifications.length} belge / standart
            </span>
          </div>
          <div className="mt-4 flex flex-wrap gap-2">
            {compliance.certifications.map((cert, index) => (
              <span
                key={`${cert}-${index}`}
                className="inline-flex items-center rounded-md border border-blue-200 bg-blue-50 px-3 py-1.5 text-sm font-medium text-blue-800"
              >
                {cert}
              </span>
            ))}
          </div>
        </div>

        <div className="break-inside-avoid rounded-lg border border-amber-200 bg-amber-50 p-5 shadow-sm">
          <div className="flex items-center justify-between gap-2 border-b border-amber-200/80 pb-3">
            <div className="flex items-center gap-2">
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md border border-amber-300 bg-amber-100 text-amber-800">
                <AlertTriangle className="h-4 w-4" aria-hidden="true" />
              </span>
              <h3 className="text-sm font-semibold text-amber-950">Temel Riskler</h3>
            </div>
            <span className="font-mono tabular-nums rounded border border-amber-300 bg-white/80 px-2 py-0.5 text-[11px] font-medium text-amber-800">
              {compliance.keyRisks.length} risk başlığı
            </span>
          </div>
          <ul className="mt-4 space-y-2.5">
            {compliance.keyRisks.map((risk, index) => (
              <li
                key={`${risk}-${index}`}
                className="flex items-start gap-2.5 text-sm leading-relaxed text-amber-950"
              >
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-amber-600" />
                <span>{risk}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="rounded-lg border border-slate-200/90 bg-white p-5 shadow-sm sm:p-6">
        <div className="flex items-center justify-between gap-2 border-b border-slate-100 pb-4">
          <div className="flex items-center gap-2">
            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md border border-slate-300 bg-slate-900 text-white">
              <CalendarRange className="h-4 w-4" aria-hidden="true" />
            </span>
            <div>
              <h3 className="text-sm font-semibold text-slate-900">
                Kurulum ve İlk Seri Sevkiyat Yol Haritası
              </h3>
              <p className="text-xs text-slate-500">
                Aşama aşama fabrika/hat kurulumundan ilk seri teslimata zaman çizelgesi
              </p>
            </div>
          </div>
          <span className="font-mono tabular-nums rounded border border-slate-200 bg-slate-50 px-2 py-0.5 text-[11px] font-medium text-slate-600">
            {compliance.roadmapSteps.length} faz
          </span>
        </div>

        <ol className="relative mt-6 space-y-5 before:absolute before:bottom-3 before:left-[15px] before:top-3 before:w-px before:bg-slate-200">
          {compliance.roadmapSteps.map((step, index) => (
            <li
              key={`${step.phase}-${index}`}
              className="break-inside-avoid relative pl-10"
            >
              <span className="font-mono tabular-nums absolute left-0 top-1 flex h-8 w-8 items-center justify-center rounded-full border-2 border-white bg-slate-900 text-xs font-bold text-white ring-1 ring-slate-300">
                {String(index + 1).padStart(2, '0')}
              </span>
              <div className="rounded-md border border-slate-200/90 bg-slate-50/70 p-4">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-mono tabular-nums inline-flex items-center rounded border border-blue-200 bg-blue-50 px-2 py-0.5 text-xs font-semibold text-blue-700">
                    {step.phase}
                  </span>
                  <h4 className="text-sm font-semibold text-slate-900">{step.title}</h4>
                </div>
                <p className="mt-2 text-sm leading-relaxed text-slate-700">
                  {step.details}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
};

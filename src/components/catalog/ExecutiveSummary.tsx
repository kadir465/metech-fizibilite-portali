import React from 'react';
import {
  Landmark,
  Layers,
  Package,
  RefreshCw,
  Repeat,
  TrendingUp,
} from 'lucide-react';
import type { ExecutiveMetrics } from '../../data/products';
import { formatCompactUsdRange, formatPercentRange } from '../../utils/formatters';

interface ExecutiveSummaryProps {
  metrics: ExecutiveMetrics;
}

export const ExecutiveSummary: React.FC<ExecutiveSummaryProps> = ({ metrics }) => {
  const hasFiltered = metrics.filteredCount > 0;
  const isSubset = metrics.filteredCount !== metrics.totalCount;

  const avgCapexLabel = hasFiltered
    ? formatCompactUsdRange({
        min: metrics.avgCapexMinUsd,
        max: metrics.avgCapexMaxUsd,
      })
    : '—';

  const avgMarginLabel = hasFiltered
    ? formatPercentRange({
        min: metrics.avgMarginMinPct,
        max: metrics.avgMarginMaxPct,
      })
    : '—';

  const cards = [
    {
      label: 'Toplam Ürün',
      value: String(metrics.totalCount),
      subtext: isSubset ? `${metrics.filteredCount} ürün gösteriliyor` : 'Stratejik envanter',
      Icon: Package,
      iconClass: 'bg-slate-100 text-slate-700 border-slate-200',
      valueClass: 'text-slate-900',
    },
    {
      label: 'Tek Kullanımlık Sarf',
      value: String(metrics.sarfCount),
      subtext: 'Sürekli yeniden sipariş',
      Icon: Repeat,
      iconClass: 'bg-emerald-50 text-emerald-700 border-emerald-200',
      valueClass: 'text-slate-900',
    },
    {
      label: 'Periyodik Yenileme',
      value: String(metrics.yedekCount),
      subtext: 'Ömürlü ve aşınan parça',
      Icon: RefreshCw,
      iconClass: 'bg-blue-50 text-blue-700 border-blue-200',
      valueClass: 'text-slate-900',
    },
    {
      label: 'Çoklu Adet Bant',
      value: String(metrics.bantCount),
      subtext: 'Platform başı çarpan',
      Icon: Layers,
      iconClass: 'bg-slate-100 text-slate-700 border-slate-300',
      valueClass: 'text-slate-900',
    },
    {
      label: 'Ort. CAPEX Bandı',
      value: avgCapexLabel,
      subtext: isSubset ? 'Filtrelenen ortalama' : 'Tüm portföy ortalaması',
      Icon: Landmark,
      iconClass: 'bg-amber-50 text-amber-700 border-amber-200',
      valueClass: 'text-amber-700',
    },
    {
      label: 'Ort. Brüt Marj',
      value: avgMarginLabel,
      subtext: isSubset ? 'Filtrelenen ortalama' : 'Tüm portföy ortalaması',
      Icon: TrendingUp,
      iconClass: 'bg-emerald-50 text-emerald-700 border-emerald-200',
      valueClass: 'text-emerald-700',
    },
  ];

  return (
    <section aria-label="Yatırımcı özet göstergeleri">
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
        {cards.map(({ label, value, subtext, Icon, iconClass, valueClass }) => (
          <div
            key={label}
            className="break-inside-avoid flex flex-col justify-between rounded-lg border border-slate-200/90 bg-white p-3.5 shadow-sm"
          >
            <div className="flex items-start justify-between gap-2">
              <span className="text-[11px] font-medium leading-snug text-slate-500">
                {label}
              </span>
              <span
                className={`flex h-7 w-7 shrink-0 items-center justify-center rounded border ${iconClass}`}
              >
                <Icon className="h-3.5 w-3.5" strokeWidth={1.8} aria-hidden="true" />
              </span>
            </div>
            <div className="mt-3">
              <p className={`font-mono tabular-nums text-base font-bold leading-tight tracking-tight xl:text-lg ${valueClass}`}>
                {value}
              </p>
              <p className="mt-1 truncate text-[11px] text-slate-500">{subtext}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

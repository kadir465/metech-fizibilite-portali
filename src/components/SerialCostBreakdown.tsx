import React from 'react';
import {
  Activity,
  Building2,
  Landmark,
  Layers,
  TrendingUp,
} from 'lucide-react';
import type {
  SerialCostItem,
  SerialCostPaymentType,
  SerialProductionCosts,
} from '../types/product';
import { formatCapacityRange, formatUsdRange } from '../utils/formatters';

interface SerialCostBreakdownProps {
  costs: SerialProductionCosts;
}

const PAYMENT_TYPE_BADGE_CLASSES: Record<SerialCostPaymentType, string> = {
  'Tek Seferlik': 'border-amber-200 bg-amber-50 text-amber-800',
  Aylık: 'border-blue-200 bg-blue-50 text-blue-800',
  'Dönen Sermaye': 'border-slate-300 bg-slate-100 text-slate-700',
  Tampon: 'border-slate-300 bg-slate-100 text-slate-700',
};

interface CostGroupConfig {
  key: string;
  heading: string;
  subtotalLabel: string;
  items: SerialCostItem[];
  subtotalUsd: { min: number; max: number };
  headerClass: string;
  subtotalRowClass: string;
}

export const SerialCostBreakdown: React.FC<SerialCostBreakdownProps> = ({
  costs,
}) => {
  const { summary } = costs;

  const groups: CostGroupConfig[] = [
    {
      key: 'capex',
      heading: '1. Kurulum ve Hat Yatırımı (Tek Seferlik CAPEX)',
      subtotalLabel: 'Alt Toplam — Kurulum Yatırımı (CAPEX)',
      items: costs.setupCapexItems,
      subtotalUsd: summary.totalSetupCapexUsd,
      headerClass: 'bg-amber-50/90 text-amber-950 border-amber-200/80',
      subtotalRowClass: 'bg-amber-50/50 text-amber-950',
    },
    {
      key: 'opex',
      heading: '2. Aylık Sabit ve Operasyonel Giderler (OPEX)',
      subtotalLabel: 'Aylık Alt Toplam — Sabit Fabrika OPEX',
      items: costs.monthlyOpexItems,
      subtotalUsd: summary.monthlyFixedOpexUsd,
      headerClass: 'bg-blue-50/90 text-blue-950 border-blue-200/80',
      subtotalRowClass: 'bg-blue-50/50 text-blue-950',
    },
    {
      key: 'working-capital',
      heading: '3. Nakit Akışı ve Risk Tamponu (6 Aylık Dönen Sermaye)',
      subtotalLabel: 'Alt Toplam — 6 Aylık Dönen Sermaye & Tampon',
      items: costs.workingCapitalItems,
      subtotalUsd: summary.workingCapitalAndBufferUsd,
      headerClass: 'bg-slate-100 text-slate-900 border-slate-200',
      subtotalRowClass: 'bg-slate-50 text-slate-900',
    },
  ];

  const kpiCards = [
    {
      label: 'Toplam Kurulum Maliyeti',
      sublabel: 'Tek Seferlik CAPEX',
      value: formatUsdRange(summary.totalSetupCapexUsd),
      Icon: Landmark,
      iconClass: 'border-amber-200 bg-amber-50 text-amber-700',
      valueClass: 'text-slate-900',
    },
    {
      label: 'Aylık Sabit Fabrika Gideri',
      sublabel: 'Sabit & Operasyonel OPEX',
      value: formatUsdRange(summary.monthlyFixedOpexUsd),
      Icon: Building2,
      iconClass: 'border-blue-200 bg-blue-50 text-blue-700',
      valueClass: 'text-slate-900',
    },
    {
      label: 'Aylık Başabaş Noktası',
      sublabel: 'Break-Even üretim adedi',
      value: formatCapacityRange(summary.estimatedBreakEvenMonthlyUnits),
      Icon: Activity,
      iconClass: 'border-slate-200 bg-slate-100 text-slate-700',
      valueClass: 'text-slate-900',
    },
    {
      label: 'Orta Ölçek Aylık Net FAVÖK',
      sublabel: 'Brüt Kâr − Sabit OPEX',
      value: formatUsdRange(summary.estimatedMonthlyEbitdaAtMidScaleUsd),
      Icon: TrendingUp,
      iconClass: 'border-emerald-200 bg-emerald-50 text-emerald-700',
      valueClass: 'text-emerald-700',
    },
  ];

  return (
    <div className="space-y-4">
      {/* Fabrika kümesi rozeti */}
      <div className="flex flex-wrap items-center justify-end gap-2">
        <span className="inline-flex shrink-0 items-center gap-1.5 rounded-md border border-indigo-200 bg-white px-2.5 py-1 text-xs font-semibold text-indigo-900 shadow-sm">
          <Layers className="h-3.5 w-3.5 shrink-0 text-indigo-700" aria-hidden="true" />
          <span>{costs.clusterName}</span>
        </span>
      </div>

      {/* Üst 4 mini KPI kartı */}
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {kpiCards.map(({ label, sublabel, value, Icon, iconClass, valueClass }) => (
          <div
            key={label}
            className="break-inside-avoid flex flex-col justify-between rounded-lg border border-slate-200/90 bg-white p-4 shadow-sm"
          >
            <div className="flex items-start justify-between gap-2">
              <span className="text-[11px] font-semibold leading-snug text-slate-500">
                {label}
              </span>
              <span
                className={`flex h-7 w-7 shrink-0 items-center justify-center rounded border ${iconClass}`}
              >
                <Icon className="h-3.5 w-3.5" strokeWidth={1.8} aria-hidden="true" />
              </span>
            </div>
            <div className="mt-3">
              <p
                className={`font-mono tabular-nums text-base font-bold leading-tight tracking-tight ${valueClass}`}
              >
                {value}
              </p>
              <p className="mt-1 text-[11px] text-slate-500">{sublabel}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Gruplu maliyet tablosu */}
      <div className="overflow-hidden rounded-lg border border-slate-200/90 bg-white shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[780px] border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-900 text-xs font-semibold uppercase tracking-wider text-white">
                <th scope="col" className="px-4 py-3.5">
                  Maliyet Kalemi
                </th>
                <th scope="col" className="px-4 py-3.5 text-center">
                  Ödeme Tipi
                </th>
                <th scope="col" className="px-4 py-3.5 text-right">
                  Tahmini Tutar Bandı ($)
                </th>
                <th scope="col" className="px-4 py-3.5">
                  Kapsam / Açıklama
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              {groups.map((group) => (
                <React.Fragment key={group.key}>
                  <tr className={`border-y ${group.headerClass}`}>
                    <th
                      scope="colgroup"
                      colSpan={4}
                      className="px-4 py-2.5 text-xs font-bold uppercase tracking-wide"
                    >
                      {group.heading}
                    </th>
                  </tr>

                  {group.items.map((costItem, index) => (
                    <tr
                      key={`${group.key}-${costItem.item}-${index}`}
                      className="transition-colors hover:bg-slate-50/80"
                    >
                      <td className="px-4 py-3 font-medium text-slate-900">
                        {costItem.item}
                      </td>
                      <td className="whitespace-nowrap px-4 py-3 text-center">
                        <span
                          className={`inline-flex items-center rounded border px-2 py-0.5 text-[11px] font-semibold leading-none ${PAYMENT_TYPE_BADGE_CLASSES[costItem.paymentType]}`}
                        >
                          {costItem.paymentType}
                        </span>
                      </td>
                      <td className="font-mono tabular-nums whitespace-nowrap px-4 py-3 text-right font-semibold text-slate-900">
                        {formatUsdRange({
                          min: costItem.minUsd,
                          max: costItem.maxUsd,
                        })}
                      </td>
                      <td className="px-4 py-3 text-xs leading-relaxed text-slate-600">
                        {costItem.details}
                      </td>
                    </tr>
                  ))}

                  <tr className={`font-semibold ${group.subtotalRowClass}`}>
                    <td colSpan={2} className="px-4 py-2.5 text-xs uppercase tracking-wide">
                      {group.subtotalLabel}
                    </td>
                    <td className="font-mono tabular-nums whitespace-nowrap px-4 py-2.5 text-right text-sm font-bold">
                      {formatUsdRange(group.subtotalUsd)}
                    </td>
                    <td className="px-4 py-2.5 text-xs font-normal text-slate-500">
                      Ön fizibilite alt toplam bandı ({costs.currency})
                    </td>
                  </tr>
                </React.Fragment>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Alt sinerji kutusu */}
      <div className="break-inside-avoid flex items-start gap-3 rounded-lg border border-indigo-200 bg-indigo-50/70 p-4 shadow-sm">
        <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-md border border-indigo-200 bg-white text-indigo-700">
          <Layers className="h-4 w-4" aria-hidden="true" />
        </span>
        <div className="space-y-1">
          <p className="text-xs font-semibold uppercase tracking-wide text-indigo-900">
            Ortak Makine Parkuru ve Sinerji Notu
          </p>
          <p className="text-sm leading-relaxed text-indigo-950/90">
            {costs.sharedParkSynergyNote}
          </p>
        </div>
      </div>
    </div>
  );
};

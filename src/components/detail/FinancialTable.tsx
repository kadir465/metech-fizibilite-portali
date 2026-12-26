import React from 'react';
import type { Product } from '../../types/product';
import { formatNumber, formatUsdRange } from '../../utils/formatters';

interface FinancialTableProps {
  product: Product;
}

export const FinancialTable: React.FC<FinancialTableProps> = ({ product }) => {
  return (
    <div className="space-y-3">
      <div className="overflow-hidden rounded-lg border border-slate-200/90 bg-white shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[760px] border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-900 text-xs font-semibold uppercase tracking-wider text-white">
                <th scope="col" className="px-4 py-3.5">
                  Ölçek Senaryosu
                </th>
                <th scope="col" className="px-4 py-3.5 text-right">
                  Aylık Adet
                </th>
                <th scope="col" className="px-4 py-3.5 text-right">
                  Birim Maliyet
                </th>
                <th scope="col" className="px-4 py-3.5 text-right">
                  Birim Satış Fiyatı Bandı
                </th>
                <th scope="col" className="px-4 py-3.5 text-right">
                  Aylık Ciro Bandı
                </th>
                <th scope="col" className="px-4 py-3.5 text-right">
                  Tahmini Aylık Brüt Kâr
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              {product.scenarios.map((scenario, index) => (
                <tr
                  key={`${scenario.tierName}-${index}`}
                  className="transition-colors hover:bg-slate-50/80"
                >
                  <td className="px-4 py-3.5 font-semibold text-slate-900">
                    {scenario.tierName}
                  </td>
                  <td className="font-mono tabular-nums whitespace-nowrap px-4 py-3.5 text-right text-slate-700">
                    {formatNumber(scenario.monthlyUnits)} {scenario.unitLabel}
                  </td>
                  <td className="font-mono tabular-nums whitespace-nowrap px-4 py-3.5 text-right text-slate-700">
                    {formatUsdRange(scenario.unitCostUsd)}
                  </td>
                  <td className="font-mono tabular-nums whitespace-nowrap px-4 py-3.5 text-right text-slate-800">
                    {formatUsdRange(scenario.unitPriceUsd)}
                  </td>
                  <td className="font-mono tabular-nums whitespace-nowrap px-4 py-3.5 text-right font-medium text-slate-900">
                    {formatUsdRange(scenario.monthlyRevenueUsd)}
                  </td>
                  <td className="font-mono tabular-nums whitespace-nowrap px-4 py-3.5 text-right font-semibold text-emerald-700">
                    {formatUsdRange(scenario.monthlyGrossProfitUsd)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {product.financialAssumptions && (
        <div className="rounded-md border border-slate-200 bg-slate-50 px-4 py-2.5 text-xs leading-relaxed text-slate-600">
          <span className="font-semibold text-slate-800">Varsayım &amp; Dayanak: </span>
          {product.financialAssumptions}
        </div>
      )}
    </div>
  );
};

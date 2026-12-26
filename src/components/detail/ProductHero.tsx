import React from 'react';
import {
  Activity,
  Check,
  Clock,
  Landmark,
  Plus,
  Printer,
  TrendingUp,
  Wallet,
} from 'lucide-react';
import type { Product } from '../../types/product';
import { useCompare } from '../../context/CompareContext';
import {
  formatCapacityRange,
  formatPaybackRange,
  formatPercentRange,
  formatProductCode,
  formatUsdRange,
} from '../../utils/formatters';
import { ProductGallery } from './ProductGallery';
import {
  CategoryBadge,
  InvestmentScaleBadge,
  RevenueModelBadge,
} from '../common/ScaleBadge';
import { getProductTheme } from '../../utils/theme';

interface ProductHeroProps {
  product: Product;
}

export const ProductHero: React.FC<ProductHeroProps> = ({ product }) => {
  const { isSelected, toggleCompare, canAddMore, maxItems } = useCompare();
  const selected = isSelected(product.id);
  const disableAdd = !selected && !canAddMore;
  const theme = getProductTheme(product);

  const handlePrint = () => {
    window.print();
  };

  const kpiCards = [
    {
      label: 'Tahmini CAPEX',
      value: formatUsdRange(product.kpis.capexUsd),
      sublabel: 'Sabit makine ve kurulum yatırımı',
      Icon: Landmark,
      valueClass: 'text-slate-900',
      iconBg: 'bg-slate-100 text-slate-700',
    },
    {
      label: 'İşletme Sermayesi (İlk 6 Ay)',
      value: formatUsdRange(product.kpis.workingCapital6MoUsd),
      sublabel: 'Hammadde, işçilik ve operasyon nakdi',
      Icon: Wallet,
      valueClass: 'text-slate-900',
      iconBg: 'bg-slate-100 text-slate-700',
    },
    {
      label: 'Hedef Brüt Kâr Marjı',
      value: formatPercentRange(product.kpis.grossMarginPct),
      sublabel: 'Seri üretim hedef aralığı',
      Icon: TrendingUp,
      valueClass: 'text-emerald-700',
      iconBg: 'bg-emerald-50 text-emerald-700',
    },
    {
      label: 'Aylık Seri Üretim Kapasitesi',
      value: formatCapacityRange(product.kpis.monthlyCapacity),
      sublabel: 'Planlanan bant kapasite aralığı',
      Icon: Activity,
      valueClass: 'text-blue-700',
      iconBg: 'bg-blue-50 text-blue-700',
    },
    {
      label: 'Seri Üretim Sonrası Geri Dönüş',
      value: formatPaybackRange(product.kpis.paybackMonths),
      sublabel: product.approvalLeadTime
        ? `+ ${product.approvalLeadTime}`
        : 'Ön fizibilite amortisman bandı',
      sublabelClass: product.approvalLeadTime
        ? 'mt-1 text-[11px] font-medium leading-snug text-amber-800/90'
        : 'mt-1 text-[11px] leading-snug text-slate-500',
      Icon: Clock,
      valueClass: 'text-slate-900',
      iconBg: 'bg-amber-50 text-amber-700',
    },
  ];

  return (
    <div className="space-y-5">
      <div
        className={`rounded-lg border border-slate-200/90 border-t-4 ${theme.topBorder} bg-white p-5 shadow-sm sm:p-6`}
      >
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-5">
            <ProductGallery product={product} />
          </div>

          <div className="flex flex-col justify-between gap-5 lg:col-span-7">
            <div className="space-y-3">
              <div className="flex flex-wrap items-center gap-2">
                <span className="font-mono tabular-nums inline-flex items-center rounded border border-slate-300 bg-slate-900 px-2.5 py-1 text-xs font-semibold tracking-wide text-white">
                  {formatProductCode(product.id)}
                </span>
                <CategoryBadge
                  category={product.category}
                  label={product.categoryLabel}
                  size="md"
                />
                <RevenueModelBadge
                  model={product.revenueModel}
                  category={product.category}
                  label={product.revenueModelLabel}
                  size="md"
                />
                <InvestmentScaleBadge
                  scale={product.investmentScale}
                  label={product.investmentScaleLabel}
                  size="md"
                />
              </div>

              <h1 className="text-2xl font-bold leading-tight tracking-tight text-slate-900 sm:text-3xl">
                {product.name}
              </h1>

              <p className="text-sm leading-relaxed text-slate-600 sm:text-[15px]">
                {product.shortSummary}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 border-t border-slate-100 pt-4 print:hidden">
              <button
                type="button"
                onClick={() => toggleCompare(product.id)}
                disabled={disableAdd}
                title={
                  disableAdd
                    ? `En fazla ${maxItems} ürün karşılaştırılabilir.`
                    : selected
                      ? 'Ürünü karşılaştırma listesinden çıkar'
                      : 'Ürünü karşılaştırma listesine ekle'
                }
                className={`inline-flex items-center gap-2 rounded-md border px-4 py-2 text-sm font-medium transition-colors ${
                  selected
                    ? 'border-blue-700 bg-blue-700 text-white hover:bg-blue-800'
                    : disableAdd
                      ? 'cursor-not-allowed border-slate-200 bg-slate-100 text-slate-400'
                      : 'border-slate-300 bg-white text-slate-800 hover:border-blue-300 hover:bg-blue-50 hover:text-blue-700'
                }`}
              >
                {selected ? (
                  <>
                    <Check className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>Karşılaştırmadan Çıkar</span>
                  </>
                ) : (
                  <>
                    <Plus className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>Karşılaştırmaya Ekle</span>
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={handlePrint}
                className="inline-flex items-center gap-2 rounded-md border border-slate-300 bg-slate-50 px-4 py-2 text-sm font-medium text-slate-800 transition-colors hover:bg-slate-100"
              >
                <Printer className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>PDF / Yazdır</span>
              </button>

              {disableAdd && (
                <span className="text-xs text-amber-700">
                  Karşılaştırma limiti dolu ({maxItems}/{maxItems})
                </span>
              )}
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-5">
        {kpiCards.map(
          ({ label, value, sublabel, sublabelClass, Icon, valueClass, iconBg }) => (
            <div
              key={label}
              className="break-inside-avoid flex flex-col justify-between rounded-lg border border-slate-200/90 bg-white p-4 shadow-sm"
            >
              <div className="flex items-start justify-between gap-2">
                <span className="text-xs font-medium leading-snug text-slate-500">
                  {label}
                </span>
                <span
                  className={`flex h-7 w-7 shrink-0 items-center justify-center rounded ${iconBg}`}
                >
                  <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
              </div>
              <div className="mt-3">
                <p
                  className={`font-mono tabular-nums text-sm font-bold leading-snug tracking-tight xl:text-[15px] ${valueClass}`}
                >
                  {value}
                </p>
                <p
                  className={
                    sublabelClass ?? 'mt-1 text-[11px] leading-snug text-slate-500'
                  }
                >
                  {sublabel}
                </p>
              </div>
            </div>
          )
        )}
      </div>
    </div>
  );
};

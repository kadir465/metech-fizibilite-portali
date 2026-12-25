import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Check, Scale } from 'lucide-react';
import type { Product } from '../../types/product';
import { useCompare } from '../../context/CompareContext';
import {
  formatCompactUsdRange,
  formatPaybackRange,
  formatPercentRange,
  formatProductCode,
} from '../../utils/formatters';
import { getProductTheme } from '../../utils/theme';
import { ProductImage } from '../common/ProductImage';
import { InvestmentScaleBadge, RevenueModelBadge } from '../common/ScaleBadge';

interface ProductCardProps {
  product: Product;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const { isSelected, toggleCompare, canAddMore, maxItems } = useCompare();

  const selected = isSelected(product.id);
  const limitReached = !selected && !canAddMore;
  const theme = getProductTheme(product);

  const targetSummary = [...product.market.trBuyers, ...product.market.globalTargets]
    .slice(0, 4)
    .join(' · ');

  const handleCompareClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    e.stopPropagation();
    if (limitReached) {
      return;
    }
    toggleCompare(product.id);
  };

  return (
    <Link
      to={`/urun/${product.slug}`}
      className={`group break-inside-avoid flex h-full flex-col overflow-hidden rounded-lg border border-t-4 ${theme.topBorder} bg-white shadow-sm transition-all hover:shadow-md ${
        selected
          ? 'border-blue-600 ring-2 ring-blue-600/25'
          : 'border-slate-200/90 hover:border-slate-300'
      }`}
    >
      {/* Katman 1: Dosya Üst Bandı */}
      <div
        className={`flex flex-wrap items-center justify-between gap-2 px-4 py-2.5 ${theme.headerBg}`}
      >
        <div className="flex flex-wrap items-center gap-1.5">
          <span className="font-mono tabular-nums rounded border border-slate-300 bg-slate-900 px-1.5 py-0.5 text-[11px] font-semibold leading-none text-white">
            {formatProductCode(product.id)}
          </span>
          <RevenueModelBadge
            model={product.revenueModel}
            category={product.category}
            size="sm"
          />
          <InvestmentScaleBadge
            scale={product.investmentScale}
            label={product.investmentScaleLabel}
            size="sm"
          />
        </div>

        <button
          type="button"
          onClick={handleCompareClick}
          disabled={limitReached}
          aria-pressed={selected}
          title={
            limitReached
              ? `En fazla ${maxItems} ürün karşılaştırılabilir`
              : selected
                ? 'Karşılaştırmadan çıkar'
                : 'Karşılaştırmaya ekle'
          }
          className={`print:hidden inline-flex shrink-0 items-center gap-1 rounded-md border px-2 py-1 text-[11px] font-semibold transition-colors ${
            selected
              ? 'border-blue-700 bg-blue-700 text-white hover:bg-blue-800'
              : limitReached
                ? 'cursor-not-allowed border-slate-200 bg-white text-slate-400'
                : 'border-slate-300 bg-white text-slate-700 hover:border-blue-600 hover:text-blue-700'
          }`}
        >
          {selected ? (
            <Check className="h-3 w-3 shrink-0" strokeWidth={2.4} aria-hidden="true" />
          ) : (
            <Scale className="h-3 w-3 shrink-0" strokeWidth={1.8} aria-hidden="true" />
          )}
          <span>{selected ? 'Seçildi' : 'Karşılaştır'}</span>
        </button>
      </div>

      {/* Katman 2: Temiz Görsel */}
      <ProductImage
        id={product.id}
        name={product.name}
        imagePath={product.imagePath}
        aspectClassName="aspect-[3/2]"
        fit="cover"
        className="border-x-0 border-y border-slate-200/80"
      />

      {/* Katman 3: Başlık Gövdesi */}
      <div className="flex flex-1 flex-col justify-between gap-2 px-5 py-4">
        <h3 className="text-[17px] font-semibold leading-snug text-slate-900 transition-colors group-hover:text-blue-700">
          {product.name}
        </h3>
        {targetSummary && (
          <p className="truncate text-xs text-slate-500" title={targetSummary}>
            Hedef: {targetSummary}
          </p>
        )}
      </div>

      {/* Katman 4: KPI Alt Bandı */}
      <div className="flex flex-col gap-3 border-t border-slate-200/70 bg-slate-50 px-4 py-3.5 sm:flex-row sm:items-center sm:justify-between sm:gap-4 sm:px-5">
        <div className="grid min-w-0 flex-1 grid-cols-3 gap-2.5 sm:gap-3">
          <div className="min-w-0">
            <span className="block truncate text-[10px] font-semibold uppercase tracking-wider text-slate-500">
              Tahmini CAPEX
            </span>
            <span className="font-mono tabular-nums mt-0.5 block truncate text-[11px] font-semibold text-slate-900 sm:text-xs">
              {formatCompactUsdRange(product.kpis.capexUsd)}
            </span>
          </div>

          <div className="min-w-0">
            <span className="block truncate text-[10px] font-semibold uppercase tracking-wider text-slate-500">
              Brüt Marj
            </span>
            <span className="font-mono tabular-nums mt-0.5 block truncate text-[11px] font-semibold text-emerald-700 sm:text-xs">
              {formatPercentRange(product.kpis.grossMarginPct)}
            </span>
          </div>

          <div className="min-w-0">
            <span className="block truncate text-[10px] font-semibold uppercase tracking-wider text-slate-500">
              Geri Dönüş
            </span>
            <span className="font-mono tabular-nums mt-0.5 block truncate text-[11px] font-semibold text-slate-900 sm:text-xs">
              {formatPaybackRange(product.kpis.paybackMonths)}
            </span>
          </div>
        </div>

        <span className="inline-flex shrink-0 items-center gap-1 self-end text-xs font-semibold text-blue-700 transition-transform group-hover:translate-x-0.5 sm:self-auto">
          <span>İncele</span>
          <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
        </span>
      </div>
    </Link>
  );
};

import React from 'react';
import { ArrowUpDown, RotateCcw, Search, SlidersHorizontal, X } from 'lucide-react';
import type { ProductCategory, RevenueModel } from '../../types/product';
import type { CapexBudgetFilter, ProductSortKey } from '../../data/products';

export interface FilterBarProps {
  query: string;
  onQueryChange: (v: string) => void;
  revenueModel: RevenueModel | 'all';
  onRevenueModelChange: (v: RevenueModel | 'all') => void;
  category: ProductCategory | 'all';
  onCategoryChange: (v: ProductCategory | 'all') => void;
  budget: CapexBudgetFilter;
  onBudgetChange: (v: CapexBudgetFilter) => void;
  sortBy: ProductSortKey;
  onSortByChange: (v: ProductSortKey) => void;
  onReset: () => void;
  hasActiveFilters: boolean;
  resultCount: number;
  totalCount: number;
}

const SELECT_CLASS_NAME =
  'h-9 w-full rounded-md border border-slate-300 bg-white px-2.5 text-xs font-medium text-slate-800 transition-colors focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/15 sm:text-sm';

export const FilterBar: React.FC<FilterBarProps> = ({
  query,
  onQueryChange,
  revenueModel,
  onRevenueModelChange,
  category,
  onCategoryChange,
  budget,
  onBudgetChange,
  sortBy,
  onSortByChange,
  onReset,
  hasActiveFilters,
  resultCount,
  totalCount,
}) => {
  return (
    <section
      aria-label="Ürün filtreleme ve sıralama"
      className="rounded-lg border border-slate-200/90 bg-white p-4 shadow-sm print:hidden"
    >
      <div className="flex flex-col gap-3">
        <div className="flex flex-col gap-3 lg:flex-row lg:items-center">
          <div className="relative flex-1">
            <Search
              className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
              aria-hidden="true"
            />
            <input
              type="text"
              value={query}
              onChange={(e) => onQueryChange(e.target.value)}
              placeholder="Ürün adı, teknik tanım veya hedef firma ara (ör. ASELSAN, Baykar, ARCA)"
              aria-label="Ürün ara"
              className="h-10 w-full rounded-md border border-slate-300 bg-slate-50/50 pl-9 pr-9 text-sm text-slate-900 placeholder:text-slate-400 transition-colors focus:border-blue-600 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-600/15"
            />
            {query.length > 0 && (
              <button
                type="button"
                onClick={() => onQueryChange('')}
                aria-label="Arama metnini temizle"
                className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded p-1 text-slate-400 transition-colors hover:bg-slate-100 hover:text-slate-700"
              >
                <X className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            )}
          </div>

          <div className="flex shrink-0 items-center justify-between gap-3 border-t border-slate-100 pt-2.5 lg:border-t-0 lg:pt-0">
            <span className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-600">
              <SlidersHorizontal className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
              <span>
                <span className="font-mono tabular-nums">
                  <strong className="font-semibold text-slate-900">{resultCount}</strong> / {totalCount}
                </span>{' '}
                ürün
              </span>
            </span>

            {hasActiveFilters && (
              <button
                type="button"
                onClick={onReset}
                className="inline-flex h-8 items-center gap-1.5 rounded-md border border-slate-300 bg-white px-2.5 text-xs font-medium text-slate-700 transition-colors hover:border-slate-400 hover:bg-slate-50 hover:text-slate-900"
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Filtreleri Temizle</span>
              </button>
            )}
          </div>
        </div>

        <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-4">
          <div className="flex flex-col gap-1">
            <label htmlFor="filter-revenue-model" className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">
              Gelir Modeli
            </label>
            <select
              id="filter-revenue-model"
              value={revenueModel}
              onChange={(e) => onRevenueModelChange(e.target.value as RevenueModel | 'all')}
              className={SELECT_CLASS_NAME}
            >
              <option value="all">Tümü</option>
              <option value="tek-kullanimlik-sarf">Tek Kullanımlık Sarf</option>
              <option value="periyodik-yenileme">Periyodik Yenileme</option>
              <option value="coklu-adet-bant">Çoklu Adet Bant</option>
            </select>
          </div>

          <div className="flex flex-col gap-1">
            <label htmlFor="filter-category" className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">
              Kategori
            </label>
            <select
              id="filter-category"
              value={category}
              onChange={(e) => onCategoryChange(e.target.value as ProductCategory | 'all')}
              className={SELECT_CLASS_NAME}
            >
              <option value="all">Tümü</option>
              <option value="muhimmat-sarf">Mühimmat Sarf</option>
              <option value="taktik-iha-sarf">Taktik İHA Sarf</option>
              <option value="yedek-parca-asinma">Yedek Parça</option>
              <option value="bant-tedariki-bilesen">Bant Tedariki</option>
            </select>
          </div>

          <div className="flex flex-col gap-1">
            <label htmlFor="filter-budget" className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">
              CAPEX Bütçesi
            </label>
            <select
              id="filter-budget"
              value={budget}
              onChange={(e) => onBudgetChange(e.target.value as CapexBudgetFilter)}
              className={SELECT_CLASS_NAME}
            >
              <option value="all">Tümü</option>
              <option value="under-500k">500K USD Altı</option>
              <option value="500k-1.5m">500K – 1.5M USD</option>
              <option value="over-1.5m">1.5M USD Üstü</option>
            </select>
          </div>

          <div className="flex flex-col gap-1">
            <label
              htmlFor="filter-sort"
              className="inline-flex items-center gap-1 text-[11px] font-semibold uppercase tracking-wider text-slate-500"
            >
              <ArrowUpDown className="h-3 w-3" aria-hidden="true" />
              <span>Sıralama</span>
            </label>
            <select
              id="filter-sort"
              value={sortBy}
              onChange={(e) => onSortByChange(e.target.value as ProductSortKey)}
              className={SELECT_CLASS_NAME}
            >
              <option value="default">Varsayılan Sıra</option>
              <option value="capex-asc">En Düşük CAPEX</option>
              <option value="margin-desc">En Yüksek Brüt Marj</option>
              <option value="payback-asc">En Hızlı Geri Dönüş</option>
            </select>
          </div>
        </div>
      </div>
    </section>
  );
};

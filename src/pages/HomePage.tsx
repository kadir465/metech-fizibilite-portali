import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  RotateCcw,
  Scale,
  SearchX,
  X,
} from 'lucide-react';
import type { ProductCategory, RevenueModel } from '../types/product';
import {
  filterAndSortProducts,
  getProductById,
  products,
  type CapexBudgetFilter,
  type ProductSortKey,
} from '../data/products';
import { useCompare } from '../context/CompareContext';
import { formatProductCode } from '../utils/formatters';
import { TransparencyBanner } from '../components/layout/TransparencyBanner';
import { FilterBar } from '../components/catalog/FilterBar';
import { ProductCard } from '../components/catalog/ProductCard';

export const HomePage: React.FC = () => {
  const [query, setQuery] = useState('');
  const [revenueModel, setRevenueModel] = useState<RevenueModel | 'all'>('all');
  const [category, setCategory] = useState<ProductCategory | 'all'>('all');
  const [budget, setBudget] = useState<CapexBudgetFilter>('all');
  const [sortBy, setSortBy] = useState<ProductSortKey>('default');

  const { selectedIds, removeCompare, clearCompare, maxItems } = useCompare();

  const filteredProducts = useMemo(
    () =>
      filterAndSortProducts(products, {
        query,
        revenueModel,
        category,
        budget,
        sortBy,
      }),
    [query, revenueModel, category, budget, sortBy]
  );

  const hasActiveFilters =
    query.trim().length > 0 ||
    revenueModel !== 'all' ||
    category !== 'all' ||
    budget !== 'all' ||
    sortBy !== 'default';

  const handleReset = () => {
    setQuery('');
    setRevenueModel('all');
    setCategory('all');
    setBudget('all');
    setSortBy('default');
  };

  const canCompareNow = selectedIds.length >= 2;

  return (
    <div
      className={`mx-auto max-w-7xl space-y-5 px-4 py-6 sm:px-6 lg:px-8 ${
        selectedIds.length > 0 ? 'pb-28 sm:pb-24' : 'pb-12'
      }`}
    >
      <TransparencyBanner />

      <div className="border-b border-slate-200/90 pb-4">
        <p className="text-xs font-semibold uppercase tracking-wider text-blue-700">
          Yatırımcı Kontrol Paneli
        </p>
        <h1 className="mt-1 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
          Stratejik Üretim ve Ürün Kataloğu
        </h1>
        <p className="mt-1.5 max-w-3xl text-sm leading-relaxed text-slate-600">
          Savunma sanayii, taktik insansız sistemler ve endüstriyel robotik için sürekli nakit
          akışı ve tekrarlayan sipariş potansiyeli yüksek{' '}
          <span className="font-mono tabular-nums font-semibold text-slate-800">
            {products.length}
          </span>{' '}
          kritik alt bileşenin sermaye, kârlılık ve pazar fizibilite özeti.
        </p>
      </div>

      <FilterBar
        query={query}
        onQueryChange={setQuery}
        revenueModel={revenueModel}
        onRevenueModelChange={setRevenueModel}
        category={category}
        onCategoryChange={setCategory}
        budget={budget}
        onBudgetChange={setBudget}
        sortBy={sortBy}
        onSortByChange={setSortBy}
        onReset={handleReset}
        hasActiveFilters={hasActiveFilters}
        resultCount={filteredProducts.length}
        totalCount={products.length}
      />

      {filteredProducts.length > 0 ? (
        <section aria-label="Ürün listesi">
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            {filteredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </section>
      ) : (
        <section
          aria-label="Sonuç bulunamadı"
          className="flex flex-col items-center justify-center rounded-lg border border-slate-200/90 bg-white px-6 py-14 text-center shadow-sm"
        >
          <div className="flex h-12 w-12 items-center justify-center rounded-md border border-slate-200 bg-slate-50 text-slate-500">
            <SearchX className="h-6 w-6" strokeWidth={1.6} aria-hidden="true" />
          </div>
          <h2 className="mt-4 text-base font-semibold text-slate-900">
            Seçilen kriterlere uygun ürün bulunamadı
          </h2>
          <p className="mt-1.5 max-w-md text-sm text-slate-600">
            Arama terimini sadeleştirebilir veya gelir modeli, kategori ve bütçe filtrelerini
            sıfırlayarak tüm kataloğu tekrar görüntüleyebilirsiniz.
          </p>
          <button
            type="button"
            onClick={handleReset}
            className="mt-5 inline-flex items-center gap-1.5 rounded-md bg-slate-900 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-slate-800"
          >
            <RotateCcw className="h-4 w-4" aria-hidden="true" />
            <span>Filtreleri Temizle</span>
          </button>
        </section>
      )}

      {selectedIds.length > 0 && (
        <div
          role="region"
          aria-label="Karşılaştırma seçim çubuğu"
          className="print:hidden fixed inset-x-0 bottom-0 z-30 border-t border-slate-700 bg-slate-900 text-white shadow-lg"
        >
          <div className="mx-auto flex max-w-7xl flex-col gap-3 px-4 py-3 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-200 sm:text-sm">
                <Scale className="h-4 w-4 text-blue-400" aria-hidden="true" />
                <span>Karşılaştırma Listesi</span>
                <span className="font-mono tabular-nums text-blue-300">
                  ({selectedIds.length}/{maxItems})
                </span>
              </span>

              <div className="flex flex-wrap items-center gap-1.5">
                {selectedIds.map((id) => {
                  const item = getProductById(id);
                  return (
                    <span
                      key={id}
                      className="inline-flex items-center gap-1 rounded border border-slate-700 bg-slate-800 px-2 py-0.5 text-xs font-medium text-slate-100"
                      title={item?.name}
                    >
                      <span className="font-mono tabular-nums font-semibold text-blue-300">
                        {formatProductCode(id)}
                      </span>
                      <button
                        type="button"
                        onClick={() => removeCompare(id)}
                        aria-label={`${formatProductCode(id)} ürününü karşılaştırmadan çıkar`}
                        className="rounded p-0.5 text-slate-400 transition-colors hover:bg-slate-700 hover:text-white"
                      >
                        <X className="h-3 w-3" aria-hidden="true" />
                      </button>
                    </span>
                  );
                })}
              </div>
            </div>

            <div className="flex items-center justify-end gap-2">
              <button
                type="button"
                onClick={clearCompare}
                className="rounded-md border border-slate-700 px-3 py-1.5 text-xs font-medium text-slate-300 transition-colors hover:border-slate-500 hover:text-white"
              >
                Temizle
              </button>

              <Link
                to="/karsilastir"
                className={`inline-flex items-center gap-1.5 rounded-md px-3.5 py-1.5 text-xs font-semibold transition-colors sm:text-sm ${
                  canCompareNow
                    ? 'bg-blue-600 text-white hover:bg-blue-500'
                    : 'border border-slate-600 bg-slate-800 text-slate-200 hover:bg-slate-700'
                }`}
              >
                <span>
                  {canCompareNow ? 'Karşılaştır' : 'Karşılaştırmaya Git (min. 2)'}
                </span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

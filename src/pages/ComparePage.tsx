import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  AlertTriangle,
  ArrowLeft,
  CheckCircle2,
  Plus,
  Printer,
  Scale,
  Trash2,
  X,
} from 'lucide-react';
import type { FinancialScenario, Product } from '../types/product';
import { getProductById, products } from '../data/products';
import { useCompare } from '../context/CompareContext';
import {
  formatAreaRange,
  formatCapacityRange,
  formatCompactUsdRange,
  formatNumber,
  formatPaybackRange,
  formatPercentRange,
  formatProductCode,
  formatUsdRange,
} from '../utils/formatters';
import { ProductImage } from '../components/common/ProductImage';
import {
  CategoryBadge,
  InvestmentScaleBadge,
  RevenueModelBadge,
} from '../components/common/ScaleBadge';
import { TransparencyBanner } from '../components/layout/TransparencyBanner';

function renderScenarioSummary(scenario: FinancialScenario | undefined): React.ReactNode {
  if (!scenario) {
    return <span className="text-slate-400">—</span>;
  }

  return (
    <div className="space-y-1">
      <div className="flex flex-wrap items-baseline justify-between gap-1">
        <span className="text-[11px] font-semibold uppercase tracking-wide text-slate-500">
          {scenario.tierName}
        </span>
        <span className="font-mono tabular-nums text-[11px] text-slate-500">
          {formatNumber(scenario.monthlyUnits)} {scenario.unitLabel}/ay
        </span>
      </div>
      <div className="text-xs text-slate-700">
        <span className="text-slate-500">Ciro: </span>
        <span className="font-mono tabular-nums font-medium text-slate-900">
          {formatUsdRange(scenario.monthlyRevenueUsd)}
        </span>
      </div>
      <div className="text-xs">
        <span className="text-slate-500">Brüt Kâr: </span>
        <span className="font-mono tabular-nums font-semibold text-emerald-700">
          {formatUsdRange(scenario.monthlyGrossProfitUsd)}
        </span>
      </div>
    </div>
  );
}

export const ComparePage: React.FC = () => {
  const { selectedIds, toggleCompare, removeCompare, clearCompare, canAddMore, maxItems } =
    useCompare();
  const [quickQuery, setQuickQuery] = useState('');

  const selectedProducts = useMemo<Product[]>(
    () =>
      selectedIds
        .map((id) => getProductById(id))
        .filter((item): item is Product => Boolean(item)),
    [selectedIds]
  );

  const unselectedProducts = useMemo(
    () => products.filter((item) => !selectedIds.includes(item.id)),
    [selectedIds]
  );

  const filteredQuickProducts = useMemo(() => {
    const trimmed = quickQuery.trim().toLocaleLowerCase('tr-TR');
    if (!trimmed) {
      return unselectedProducts;
    }
    return unselectedProducts.filter(
      (item) =>
        item.name.toLocaleLowerCase('tr-TR').includes(trimmed) ||
        item.id.includes(trimmed) ||
        item.categoryLabel.toLocaleLowerCase('tr-TR').includes(trimmed) ||
        item.revenueModelLabel.toLocaleLowerCase('tr-TR').includes(trimmed)
    );
  }, [quickQuery, unselectedProducts]);

  const handleDropdownAdd = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const nextId = e.target.value;
    if (!nextId || !canAddMore) {
      return;
    }
    toggleCompare(nextId);
  };

  const handlePrint = () => {
    window.print();
  };

  const stickyLabelClass =
    'sticky left-0 z-10 w-44 min-w-[176px] border-r border-slate-200 bg-slate-50 px-4 py-3 text-left align-top text-xs font-semibold text-slate-700 sm:w-52 sm:min-w-[208px]';
  const cellClass =
    'min-w-[240px] max-w-[320px] border-r border-slate-200 px-4 py-3 align-top text-xs leading-relaxed text-slate-800 last:border-r-0';

  return (
    <div className="mx-auto max-w-7xl space-y-5 px-4 py-6 pb-12 sm:px-6 lg:px-8">
      <div className="flex flex-col gap-4 border-b border-slate-200 pb-4 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <Link
            to="/"
            className="print:hidden inline-flex items-center gap-1.5 text-xs font-medium text-slate-600 transition-colors hover:text-blue-700"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Ürün Kataloğuna Dön</span>
          </Link>
          <h1 className="mt-2 flex items-center gap-2.5 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
            <Scale className="h-6 w-6 text-blue-700" aria-hidden="true" />
            <span>Ürün Karşılaştırma Matrisi</span>
          </h1>
          <p className="mt-1 text-sm text-slate-600">
            Seçili ürünlerin sermaye gereksinimi, kârlılık potansiyeli, makine parkuru, hedef
            müşterileri ve temel riskleri yan yana karşılaştırılır (
            <span className="font-mono tabular-nums font-semibold text-slate-800">
              {selectedProducts.length}/{maxItems}
            </span>
            ).
          </p>
        </div>

        <div className="print:hidden flex flex-wrap items-center gap-2">
          <div className="relative flex items-center">
            <Plus
              className="pointer-events-none absolute left-2.5 h-3.5 w-3.5 text-slate-500"
              aria-hidden="true"
            />
            <select
              value=""
              onChange={handleDropdownAdd}
              disabled={!canAddMore || unselectedProducts.length === 0}
              aria-label="Karşılaştırmaya ürün ekle"
              className="h-9 rounded-md border border-slate-300 bg-white pl-8 pr-3 text-xs font-medium text-slate-800 transition-colors focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/15 disabled:cursor-not-allowed disabled:bg-slate-100 disabled:text-slate-400"
            >
              <option value="">
                {canAddMore ? 'Ürün Ekle...' : `Limit Dolu (${maxItems}/${maxItems})`}
              </option>
              {unselectedProducts.map((item) => (
                <option key={item.id} value={item.id}>
                  {formatProductCode(item.id)} — {item.name}
                </option>
              ))}
            </select>
          </div>

          <button
            type="button"
            onClick={clearCompare}
            disabled={selectedProducts.length === 0}
            className="inline-flex h-9 items-center gap-1.5 rounded-md border border-slate-300 bg-white px-3 text-xs font-medium text-slate-700 transition-colors hover:border-slate-400 hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-50"
          >
            <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Temizle</span>
          </button>

          <button
            type="button"
            onClick={handlePrint}
            disabled={selectedProducts.length === 0}
            className="inline-flex h-9 items-center gap-1.5 rounded-md bg-slate-900 px-3.5 text-xs font-semibold text-white transition-colors hover:bg-slate-800 disabled:cursor-not-allowed disabled:opacity-50"
          >
            <Printer className="h-3.5 w-3.5" aria-hidden="true" />
            <span>PDF / Yazdır</span>
          </button>
        </div>
      </div>

      <TransparencyBanner />

      {selectedProducts.length < 2 && (
        <section
          aria-label="Hızlı ürün seçim paneli"
          className="print:hidden rounded-lg border border-slate-200/90 bg-white p-5 shadow-sm"
        >
          <div className="flex flex-col gap-3 border-b border-slate-100 pb-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 className="text-base font-semibold text-slate-900">
                {selectedProducts.length === 0
                  ? 'Karşılaştırma için en az 2 ürün seçin'
                  : 'Yan yana kıyaslama için en az 1 ürün daha ekleyin'}
              </h2>
              <p className="mt-1 text-xs text-slate-600 sm:text-sm">
                Aşağıdaki listeden veya üstteki &ldquo;Ürün Ekle&rdquo; menüsünden en fazla{' '}
                {maxItems} stratejik ürün seçerek karşılaştırma tablosunu oluşturabilirsiniz.
              </p>
            </div>

            <input
              type="text"
              value={quickQuery}
              onChange={(e) => setQuickQuery(e.target.value)}
              placeholder="Listede filtrele..."
              aria-label="Seçim listesinde ara"
              className="h-9 w-full rounded-md border border-slate-300 bg-slate-50/60 px-3 text-xs text-slate-900 placeholder:text-slate-400 focus:border-blue-600 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-600/15 sm:w-56"
            />
          </div>

          {selectedProducts.length === 1 && (
            <div className="mt-4 flex flex-wrap items-center justify-between gap-2 rounded-md border border-blue-200 bg-blue-50 px-3.5 py-2.5">
              <div className="flex items-center gap-2 text-xs text-blue-900 sm:text-sm">
                <CheckCircle2 className="h-4 w-4 shrink-0 text-blue-700" aria-hidden="true" />
                <span>
                  Seçili ürün:{' '}
                  <strong className="font-mono tabular-nums font-semibold">
                    {formatProductCode(selectedProducts[0].id)}
                  </strong>{' '}
                  {selectedProducts[0].name}
                </span>
              </div>
              <button
                type="button"
                onClick={() => removeCompare(selectedProducts[0].id)}
                className="inline-flex items-center gap-1 rounded border border-blue-200 bg-white px-2 py-1 text-xs font-medium text-blue-800 transition-colors hover:bg-blue-100"
              >
                <X className="h-3 w-3" aria-hidden="true" />
                <span>Kaldır</span>
              </button>
            </div>
          )}

          <div className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
            {filteredQuickProducts.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => toggleCompare(item.id)}
                disabled={!canAddMore}
                className="group flex items-start justify-between gap-3 rounded-md border border-slate-200 bg-slate-50/50 p-3 text-left transition-colors hover:border-blue-600 hover:bg-white disabled:cursor-not-allowed disabled:opacity-50"
              >
                <div className="min-w-0">
                  <div className="flex items-center gap-1.5">
                    <span className="font-mono tabular-nums rounded bg-slate-900 px-1.5 py-0.5 text-[10px] font-semibold text-white">
                      {formatProductCode(item.id)}
                    </span>
                    <span className="truncate text-[11px] font-medium text-slate-500">
                      {item.revenueModelLabel}
                    </span>
                  </div>
                  <p className="mt-1.5 line-clamp-2 text-xs font-semibold leading-snug text-slate-900 group-hover:text-blue-700">
                    {item.name}
                  </p>
                  <p className="font-mono tabular-nums mt-1 text-[11px] text-slate-600">
                    CAPEX: {formatCompactUsdRange(item.kpis.capexUsd)} &middot; Marj:{' '}
                    <span className="font-semibold text-emerald-700">
                      {formatPercentRange(item.kpis.grossMarginPct)}
                    </span>
                  </p>
                </div>
                <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded border border-slate-300 bg-white text-slate-600 transition-colors group-hover:border-blue-600 group-hover:bg-blue-700 group-hover:text-white">
                  <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
              </button>
            ))}
          </div>
        </section>
      )}

      {selectedProducts.length >= 2 && (
        <section
          aria-label="Yan yana karşılaştırma tablosu"
          className="overflow-hidden rounded-lg border border-slate-200/90 bg-white shadow-sm"
        >
          <div className="overflow-x-auto">
            <table className="w-full border-collapse text-left">
              <thead>
                <tr className="border-b border-slate-200 bg-slate-50">
                  <th scope="col" className={`${stickyLabelClass} py-4 text-slate-900`}>
                    <span className="block text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                      Karşılaştırma Kriteri
                    </span>
                    <span className="font-mono tabular-nums mt-1 block text-xs font-medium text-slate-600">
                      {selectedProducts.length} ürün seçili
                    </span>
                  </th>

                  {selectedProducts.map((product) => (
                    <th
                      key={product.id}
                      scope="col"
                      className="min-w-[240px] max-w-[320px] border-r border-slate-200 bg-white p-3.5 align-top last:border-r-0"
                    >
                      <div className="flex flex-col gap-2.5">
                        <div className="flex items-start justify-between gap-2">
                          <span className="font-mono tabular-nums inline-flex rounded bg-slate-900 px-1.5 py-0.5 text-[11px] font-semibold text-white">
                            {formatProductCode(product.id)}
                          </span>
                          <button
                            type="button"
                            onClick={() => removeCompare(product.id)}
                            aria-label={`${product.name} ürününü karşılaştırmadan kaldır`}
                            className="print:hidden inline-flex items-center gap-1 rounded border border-slate-200 bg-slate-50 px-2 py-0.5 text-[11px] font-medium text-slate-600 transition-colors hover:border-slate-300 hover:bg-slate-100 hover:text-slate-900"
                          >
                            <X className="h-3 w-3" aria-hidden="true" />
                            <span>Kaldır</span>
                          </button>
                        </div>

                        <Link to={`/urun/${product.slug}`} className="group block space-y-2">
                          <ProductImage
                            id={product.id}
                            name={product.name}
                            imagePath={product.imagePath}
                            aspectClassName="aspect-[3/2]"
                            className="rounded"
                          />
                          <h2 className="text-sm font-semibold leading-snug text-slate-900 transition-colors group-hover:text-blue-700">
                            {product.name}
                          </h2>
                        </Link>
                      </div>
                    </th>
                  ))}
                </tr>
              </thead>

              <tbody className="divide-y divide-slate-200">
                <tr className="break-inside-avoid">
                  <th scope="row" className={stickyLabelClass}>
                    Kategori / Gelir Modeli / Yatırım Ölçeği
                  </th>
                  {selectedProducts.map((product) => (
                    <td key={product.id} className={cellClass}>
                      <div className="flex flex-col items-start gap-1.5">
                        <CategoryBadge
                          category={product.category}
                          label={product.categoryLabel}
                          size="sm"
                        />
                        <RevenueModelBadge
                          model={product.revenueModel}
                          category={product.category}
                          label={product.revenueModelLabel}
                          size="sm"
                        />
                        <InvestmentScaleBadge
                          scale={product.investmentScale}
                          label={product.investmentScaleLabel}
                          size="sm"
                        />
                      </div>
                    </td>
                  ))}
                </tr>

                <tr className="break-inside-avoid">
                  <th scope="row" className={stickyLabelClass}>
                    Tahmini CAPEX
                  </th>
                  {selectedProducts.map((product) => (
                    <td key={product.id} className={cellClass}>
                      <span className="font-mono tabular-nums text-sm font-bold text-slate-900">
                        {formatUsdRange(product.kpis.capexUsd)}
                      </span>
                    </td>
                  ))}
                </tr>

                <tr className="break-inside-avoid">
                  <th scope="row" className={stickyLabelClass}>
                    6 Aylık İşletme Sermayesi
                  </th>
                  {selectedProducts.map((product) => (
                    <td key={product.id} className={cellClass}>
                      <span className="font-mono tabular-nums font-semibold text-slate-900">
                        {formatUsdRange(product.kpis.workingCapital6MoUsd)}
                      </span>
                    </td>
                  ))}
                </tr>

                <tr className="break-inside-avoid">
                  <th scope="row" className={stickyLabelClass}>
                    Hedef Brüt Kâr Marjı
                  </th>
                  {selectedProducts.map((product) => (
                    <td key={product.id} className={cellClass}>
                      <span className="font-mono tabular-nums inline-flex rounded border border-emerald-200 bg-emerald-50 px-2 py-0.5 text-sm font-bold text-emerald-700">
                        {formatPercentRange(product.kpis.grossMarginPct)}
                      </span>
                    </td>
                  ))}
                </tr>

                <tr className="break-inside-avoid">
                  <th scope="row" className={stickyLabelClass}>
                    Aylık Kapasite
                  </th>
                  {selectedProducts.map((product) => (
                    <td key={product.id} className={cellClass}>
                      <span className="font-mono tabular-nums font-semibold text-slate-900">
                        {formatCapacityRange(product.kpis.monthlyCapacity)}
                      </span>
                    </td>
                  ))}
                </tr>

                <tr className="break-inside-avoid">
                  <th scope="row" className={stickyLabelClass}>
                    Tahmini Geri Dönüş Süresi
                  </th>
                  {selectedProducts.map((product) => (
                    <td key={product.id} className={cellClass}>
                      <span className="font-mono tabular-nums font-semibold text-slate-900">
                        {formatPaybackRange(product.kpis.paybackMonths)}
                      </span>
                    </td>
                  ))}
                </tr>

                <tr className="break-inside-avoid">
                  <th scope="row" className={stickyLabelClass}>
                    Minimum Tesis Alanı
                  </th>
                  {selectedProducts.map((product) => (
                    <td key={product.id} className={cellClass}>
                      <span className="font-mono tabular-nums font-semibold text-slate-900">
                        {formatAreaRange(product.production.minFacilityAreaM2)}
                      </span>
                    </td>
                  ))}
                </tr>

                <tr className="break-inside-avoid">
                  <th scope="row" className={stickyLabelClass}>
                    Pilot Seri Ciro &amp; Brüt Kâr
                  </th>
                  {selectedProducts.map((product) => (
                    <td key={product.id} className={cellClass}>
                      {renderScenarioSummary(product.scenarios[0])}
                    </td>
                  ))}
                </tr>

                <tr className="break-inside-avoid">
                  <th scope="row" className={stickyLabelClass}>
                    Tam Kapasite Ciro &amp; Brüt Kâr
                  </th>
                  {selectedProducts.map((product) => (
                    <td key={product.id} className={cellClass}>
                      {renderScenarioSummary(
                        product.scenarios[product.scenarios.length - 1]
                      )}
                    </td>
                  ))}
                </tr>

                <tr className="break-inside-avoid">
                  <th scope="row" className={stickyLabelClass}>
                    Temel Makine Parkuru
                  </th>
                  {selectedProducts.map((product) => {
                    const visibleMachines = product.production.coreMachines.slice(0, 5);
                    const remainingCount =
                      product.production.coreMachines.length - visibleMachines.length;

                    return (
                      <td key={product.id} className={cellClass}>
                        <ul className="space-y-1">
                          {visibleMachines.map((machine, idx) => (
                            <li key={idx} className="flex items-start gap-1.5">
                              <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-slate-400" />
                              <span>{machine}</span>
                            </li>
                          ))}
                        </ul>
                        {remainingCount > 0 && (
                          <p className="font-mono tabular-nums mt-2 text-[11px] font-semibold text-blue-700">
                            +{remainingCount} ek makine / hat (toplam{' '}
                            {product.production.coreMachines.length})
                          </p>
                        )}
                      </td>
                    );
                  })}
                </tr>

                <tr className="break-inside-avoid">
                  <th scope="row" className={stickyLabelClass}>
                    Türkiye Potansiyel Alıcıları
                  </th>
                  {selectedProducts.map((product) => (
                    <td key={product.id} className={cellClass}>
                      <div className="flex flex-wrap gap-1">
                        {product.market.trBuyers.map((buyer) => (
                          <span
                            key={buyer}
                            className="rounded border border-slate-200 bg-slate-50 px-2 py-0.5 text-[11px] font-medium text-slate-700"
                          >
                            {buyer}
                          </span>
                        ))}
                      </div>
                    </td>
                  ))}
                </tr>

                <tr className="break-inside-avoid">
                  <th scope="row" className={stickyLabelClass}>
                    Global Hedefler
                  </th>
                  {selectedProducts.map((product) => (
                    <td key={product.id} className={cellClass}>
                      <ul className="space-y-1">
                        {product.market.globalTargets.map((target, idx) => (
                          <li key={idx} className="flex items-start gap-1.5">
                            <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-blue-600" />
                            <span>{target}</span>
                          </li>
                        ))}
                      </ul>
                    </td>
                  ))}
                </tr>

                <tr className="break-inside-avoid">
                  <th scope="row" className={stickyLabelClass}>
                    Gerekli Sertifikasyonlar
                  </th>
                  {selectedProducts.map((product) => (
                    <td key={product.id} className={cellClass}>
                      <div className="flex flex-wrap gap-1">
                        {product.compliance.certifications.map((cert) => (
                          <span
                            key={cert}
                            className="rounded border border-blue-200 bg-blue-50 px-2 py-0.5 text-[11px] font-medium text-blue-800"
                          >
                            {cert}
                          </span>
                        ))}
                      </div>
                    </td>
                  ))}
                </tr>

                <tr className="break-inside-avoid">
                  <th scope="row" className={stickyLabelClass}>
                    Temel Riskler
                  </th>
                  {selectedProducts.map((product) => (
                    <td key={product.id} className={cellClass}>
                      <ul className="space-y-1.5">
                        {product.compliance.keyRisks.map((risk, idx) => (
                          <li
                            key={idx}
                            className="flex items-start gap-1.5 rounded border border-amber-200 bg-amber-50/70 px-2 py-1 text-[11px] leading-snug text-amber-900"
                          >
                            <AlertTriangle
                              className="mt-0.5 h-3 w-3 shrink-0 text-amber-700"
                              aria-hidden="true"
                            />
                            <span>{risk}</span>
                          </li>
                        ))}
                      </ul>
                    </td>
                  ))}
                </tr>
              </tbody>
            </table>
          </div>
        </section>
      )}
    </div>
  );
};

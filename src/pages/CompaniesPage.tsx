import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Globe2,
  Info,
  KeyRound,
  MapPin,
  RotateCcw,
  Search,
  SearchX,
  Shield,
  SlidersHorizontal,
  X,
} from 'lucide-react';
import type { CompanyRegion, EntryDifficultyLevel } from '../types/company';
import {
  ALL_COMPANIES,
  COMPANIES_DATA_DATE,
  COMPANIES_DISCLAIMER,
  filterCompanies,
  getRegionCounts,
} from '../data/companies';
import { formatProductCode, getMetricHeadline } from '../utils/formatters';
import { getCompanyTheme } from '../utils/theme';

const DIFFICULTY_BADGE_CLASSES: Record<EntryDifficultyLevel, string> = {
  dusuk: 'border-emerald-200 bg-emerald-50 text-emerald-700',
  'dusuk-orta': 'border-emerald-200 bg-emerald-50 text-emerald-700',
  orta: 'border-blue-200 bg-blue-50 text-blue-700',
  'orta-yuksek': 'border-amber-200 bg-amber-50 text-amber-700',
  yuksek: 'border-amber-300 bg-amber-100 text-amber-800',
};

export const CompaniesPage: React.FC = () => {
  const [region, setRegion] = useState<CompanyRegion | 'all'>('all');
  const [difficulty, setDifficulty] = useState<EntryDifficultyLevel | 'all'>('all');
  const [query, setQuery] = useState('');

  const regionCounts = useMemo(() => getRegionCounts(ALL_COMPANIES), []);

  const filteredCompanies = useMemo(
    () =>
      filterCompanies(ALL_COMPANIES, {
        region,
        difficulty,
        query,
      }),
    [region, difficulty, query]
  );

  const hasActiveFilters =
    region !== 'all' || difficulty !== 'all' || query.trim().length > 0;

  const handleReset = () => {
    setRegion('all');
    setDifficulty('all');
    setQuery('');
  };

  const regionTabs: Array<{
    key: CompanyRegion | 'all';
    label: string;
    count: number;
  }> = [
    { key: 'all', label: 'Tümü', count: regionCounts.total },
    { key: 'turkiye', label: 'Türkiye', count: regionCounts.turkiye },
    { key: 'avrupa', label: 'Avrupa & NATO', count: regionCounts.avrupaNato },
  ];

  const showEuUpcomingCard =
    region === 'avrupa' && regionCounts.avrupaNato === 0;

  return (
    <div className="mx-auto max-w-7xl space-y-5 px-4 py-6 pb-12 sm:px-6 lg:px-8">
      <div
        role="note"
        className="break-inside-avoid flex items-start gap-3 rounded-md border border-amber-200 bg-amber-50 px-4 py-3 text-xs leading-relaxed text-amber-900 sm:text-sm"
      >
        <Info
          className="mt-0.5 h-4 w-4 shrink-0 text-amber-700"
          strokeWidth={2}
          aria-hidden="true"
        />
        <div className="space-y-1">
          <p>
            <span className="font-semibold text-amber-950">
              Sektör Tahmin Bandı &amp; 2025/2026 Kamuya Açık Veriler
            </span>
            {' — '}
            <span className="font-mono tabular-nums font-medium text-amber-800">
              Veri tarihi: {COMPANIES_DATA_DATE}
            </span>
          </p>
          <p className="text-xs leading-relaxed text-amber-900/90">
            {COMPANIES_DISCLAIMER}
          </p>
        </div>
      </div>

      <div className="flex flex-col gap-2 border-b border-slate-200 pb-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-blue-700">
            Hedef Müşteri &amp; Tedarikçi Analizi
          </p>
          <h1 className="mt-1 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
            Şirketler Bazlı Fizibilite — Hedef Ana Yükleniciler
          </h1>
          <p className="mt-1.5 max-w-3xl text-sm leading-relaxed text-slate-600">
            Ana yüklenicilerin kendi ürettiği platformlar, dışarıdan tedarik ettiği kritik
            alt bileşenler, kapı açıcı giriş ürünleri ve onaylı tedarikçi olma yol haritaları.
          </p>
        </div>

        <Link
          to="/"
          className="print:hidden inline-flex shrink-0 items-center gap-1.5 self-start rounded-md border border-slate-300 bg-white px-3 py-2 text-xs font-semibold text-slate-700 transition-colors hover:border-blue-600 hover:text-blue-700 sm:self-auto"
        >
          <Shield className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Ürün Kataloğu</span>
        </Link>
      </div>

      <section
        aria-label="Şirket filtreleme"
        className="print:hidden rounded-lg border border-slate-200/90 bg-white p-4 shadow-sm"
      >
        <div className="flex flex-col gap-3">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div
              className="flex flex-wrap items-center gap-1.5"
              role="tablist"
              aria-label="Bölge filtresi"
            >
              {regionTabs.map((tab) => {
                const isActive = region === tab.key;
                return (
                  <button
                    key={tab.key}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setRegion(tab.key)}
                    className={`inline-flex items-center gap-1.5 rounded-md border px-3 py-1.5 text-xs font-semibold transition-colors ${
                      isActive
                        ? 'border-slate-900 bg-slate-900 text-white'
                        : 'border-slate-200 bg-slate-50 text-slate-700 hover:border-slate-300 hover:bg-slate-100'
                    }`}
                  >
                    <span>{tab.label}</span>
                    <span
                      className={`font-mono tabular-nums rounded px-1.5 py-0.5 text-[10px] leading-none ${
                        isActive
                          ? 'bg-slate-700 text-slate-100'
                          : 'bg-white text-slate-600'
                      }`}
                    >
                      {tab.count}
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="flex shrink-0 items-center justify-between gap-3">
              <span className="font-mono tabular-nums inline-flex items-center gap-1.5 text-xs font-medium text-slate-600">
                <SlidersHorizontal
                  className="h-3.5 w-3.5 text-slate-400"
                  aria-hidden="true"
                />
                <span>
                  <strong className="font-semibold text-slate-900">
                    {filteredCompanies.length}
                  </strong>{' '}
                  / {ALL_COMPANIES.length} şirket
                </span>
              </span>

              {hasActiveFilters && (
                <button
                  type="button"
                  onClick={handleReset}
                  className="inline-flex h-8 items-center gap-1.5 rounded-md border border-slate-300 bg-white px-2.5 text-xs font-medium text-slate-700 transition-colors hover:border-slate-400 hover:bg-slate-50 hover:text-slate-900"
                >
                  <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Filtreleri Temizle</span>
                </button>
              )}
            </div>
          </div>

          <div className="grid grid-cols-1 gap-2.5 md:grid-cols-3">
            <div className="relative md:col-span-2">
              <Search
                className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
                aria-hidden="true"
              />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Şirket adı, şehir, faaliyet alanı, ana ürün, dış alım parçası veya sertifika ara"
                aria-label="Şirket ara"
                className="h-9 w-full rounded-md border border-slate-300 bg-slate-50/50 pl-9 pr-9 text-sm text-slate-900 placeholder:text-slate-400 transition-colors focus:border-blue-600 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-600/15"
              />
              {query.length > 0 && (
                <button
                  type="button"
                  onClick={() => setQuery('')}
                  aria-label="Arama metnini temizle"
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded p-1 text-slate-400 transition-colors hover:bg-slate-100 hover:text-slate-700"
                >
                  <X className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              )}
            </div>

            <div>
              <label htmlFor="company-difficulty" className="sr-only">
                Giriş Zorluğu
              </label>
              <select
                id="company-difficulty"
                value={difficulty}
                onChange={(e) =>
                  setDifficulty(e.target.value as EntryDifficultyLevel | 'all')
                }
                className="h-9 w-full rounded-md border border-slate-300 bg-white px-2.5 text-xs font-medium text-slate-800 transition-colors focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/15 sm:text-sm"
              >
                <option value="all">Giriş Zorluğu: Tümü</option>
                <option value="dusuk">Düşük</option>
                <option value="dusuk-orta">Düşük-Orta</option>
                <option value="orta">Orta</option>
                <option value="orta-yuksek">Orta-Yüksek</option>
                <option value="yuksek">Yüksek</option>
              </select>
            </div>
          </div>
        </div>
      </section>

      {filteredCompanies.length > 0 ? (
        <section aria-label="Şirket listesi">
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            {filteredCompanies.map((company) => {
              const theme = getCompanyTheme(company.region);
              const allProcurementNames = company.outsourcedProcurement
                .map((item) => item.name)
                .join(' · ');
              const procurementPreview = company.outsourcedProcurement
                .slice(0, 3)
                .map((item) => item.name)
                .join(' · ');
              const revenueHeadline = getMetricHeadline(
                company.salesMetrics.annualRevenueBand
              );
              const backlogHeadline = getMetricHeadline(
                company.salesMetrics.orderBacklog
              );
              const difficultyHeadline = getMetricHeadline(
                company.entryDifficulty
              );

              return (
                <Link
                  key={company.id}
                  to={`/sirket/${company.slug}`}
                  className={`group break-inside-avoid flex h-full flex-col overflow-hidden rounded-lg border border-slate-200/90 border-t-4 ${theme.topBorder} bg-white shadow-sm transition-all hover:border-slate-300 hover:shadow-md`}
                >
                  {/* Katman 1: Dosya Üst Bandı */}
                  <div
                    className={`flex flex-wrap items-center justify-between gap-2 border-b border-slate-200/80 px-4 py-2.5 ${theme.headerBg}`}
                  >
                    <div className="flex flex-wrap items-center gap-1.5">
                      <span className="font-mono tabular-nums rounded border border-slate-300 bg-slate-900 px-1.5 py-0.5 text-[11px] font-semibold leading-none text-white">
                        {company.id.toUpperCase()}
                      </span>
                      <span className="rounded border border-slate-300 bg-white px-2 py-0.5 text-[11px] font-semibold leading-none text-slate-800">
                        {company.shortName}
                      </span>
                      <span
                        className={`inline-flex items-center gap-1.5 rounded border px-2 py-0.5 text-[11px] font-medium leading-none ${theme.regionBadge}`}
                      >
                        <span
                          className={`h-1.5 w-1.5 shrink-0 rounded-full ${theme.dot}`}
                          aria-hidden="true"
                        />
                        <span>{company.regionLabel}</span>
                      </span>
                    </div>

                    <span
                      title={company.entryDifficulty}
                      className={`inline-flex shrink-0 items-center whitespace-nowrap rounded border px-2 py-0.5 text-[11px] font-semibold leading-none ${DIFFICULTY_BADGE_CLASSES[company.entryDifficultyLevel]}`}
                    >
                      {difficultyHeadline}
                    </span>
                  </div>

                  {/* Katman 2/3: Başlık Gövdesi */}
                  <div className="flex flex-1 flex-col gap-2 px-5 py-4">
                    <h3 className="text-[17px] font-semibold leading-snug text-slate-900 transition-colors group-hover:text-blue-700">
                      {company.name}
                    </h3>

                    <div className="flex min-w-0 flex-wrap items-center gap-x-1.5 gap-y-0.5 text-xs text-slate-500">
                      <MapPin
                        className={`h-3.5 w-3.5 shrink-0 ${theme.pin}`}
                        aria-hidden="true"
                      />
                      <span className="max-w-full truncate">
                        {company.country} / {company.city}
                      </span>
                      <span className="hidden shrink-0 text-slate-300 sm:inline" aria-hidden="true">
                        ·
                      </span>
                      <span
                        className={`min-w-0 truncate font-medium ${theme.accentText}`}
                        title={company.sectorFocus}
                      >
                        {company.sectorFocus}
                      </span>
                    </div>

                    {procurementPreview && (
                      <p
                        className="truncate text-xs text-slate-500"
                        title={allProcurementNames}
                      >
                        Dış alım: {procurementPreview}
                      </p>
                    )}

                    {company.doorOpenerProductIds.length > 0 && (
                      <div className="mt-0.5 flex flex-wrap items-center gap-1.5">
                        <span className="inline-flex items-center gap-1 text-[10px] font-semibold uppercase tracking-wide text-amber-800">
                          <KeyRound
                            className="h-3 w-3 shrink-0 text-amber-700"
                            aria-hidden="true"
                          />
                          <span>Kapı Açıcı:</span>
                        </span>
                        {company.doorOpenerProductIds.map((productId) => (
                          <span
                            key={productId}
                            className="font-mono tabular-nums rounded border border-amber-200 bg-amber-50 px-1.5 py-0.5 text-[11px] font-semibold leading-none text-amber-900"
                          >
                            {formatProductCode(productId)}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>

                  {/* Katman 4: KPI Alt Bandı */}
                  <div className="flex flex-col gap-3 border-t border-slate-200/70 bg-slate-50 px-4 py-3.5 sm:flex-row sm:items-center sm:justify-between sm:gap-4 sm:px-5">
                    <div className="grid min-w-0 flex-1 grid-cols-3 gap-2.5 sm:gap-4">
                      <div className="min-w-0">
                        <span className="block truncate text-[10px] font-medium uppercase tracking-wide text-slate-500">
                          Yıllık Ciro
                        </span>
                        <span
                          title={company.salesMetrics.annualRevenueBand}
                          className="font-mono tabular-nums mt-0.5 block truncate text-xs font-semibold text-slate-900 sm:text-[13px]"
                        >
                          {revenueHeadline}
                        </span>
                      </div>

                      <div className="min-w-0">
                        <span className="block truncate text-[10px] font-medium uppercase tracking-wide text-slate-500">
                          Sipariş Birikimi
                        </span>
                        <span
                          title={company.salesMetrics.orderBacklog}
                          className="font-mono tabular-nums mt-0.5 block truncate text-xs font-semibold text-slate-900 sm:text-[13px]"
                        >
                          {backlogHeadline}
                        </span>
                      </div>

                      <div className="min-w-0">
                        <span className="block truncate text-[10px] font-medium uppercase tracking-wide text-slate-500">
                          Dış Alım
                        </span>
                        <span className="font-mono tabular-nums mt-0.5 block truncate text-xs font-semibold text-emerald-700 sm:text-[13px]">
                          {company.outsourcedProcurement.length} kalem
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
            })}
          </div>
        </section>
      ) : showEuUpcomingCard ? (
        <section
          aria-label="Avrupa ve NATO veri paketi bilgisi"
          className="flex flex-col items-center justify-center rounded-lg border border-blue-200 bg-blue-50/60 px-6 py-14 text-center"
        >
          <div className="flex h-12 w-12 items-center justify-center rounded-md border border-blue-200 bg-white text-blue-700">
            <Globe2 className="h-6 w-6" strokeWidth={1.6} aria-hidden="true" />
          </div>
          <h2 className="mt-4 text-base font-semibold text-slate-900">
            Avrupa &amp; NATO şirket paketi hazırlık aşamasında
          </h2>
          <p className="mt-1.5 max-w-lg text-sm text-slate-700">
            Avrupa &amp; NATO şirket paketi (8 şirket) bir sonraki veri paketinde otomatik
            eklenecektir.
          </p>
          <button
            type="button"
            onClick={handleReset}
            className="mt-5 inline-flex items-center gap-1.5 rounded-md bg-slate-900 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-slate-800"
          >
            <RotateCcw className="h-4 w-4" aria-hidden="true" />
            <span>Tüm Filtreleri Sıfırla</span>
          </button>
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
            Seçilen kriterlere uygun şirket bulunamadı
          </h2>
          <p className="mt-1.5 max-w-md text-sm text-slate-600">
            Arama terimini sadeleştirebilir veya bölge ve giriş zorluğu filtrelerini
            temizleyerek tüm şirket listesini görüntüleyebilirsiniz.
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
    </div>
  );
};

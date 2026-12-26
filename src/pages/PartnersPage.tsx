import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Globe,
  Handshake,
  MapPin,
  RotateCcw,
  Search,
  SearchX,
  Shield,
  SlidersHorizontal,
  X,
} from 'lucide-react';
import type { PartnerOpportunity } from '../types/partner';
import {
  ALL_PARTNERS,
  filterPartners,
  getPartnerRegionCounts,
  PARTNER_REGION_LABELS,
  PARTNER_SECTOR_LABELS,
  PARTNERS_DATA_DATE,
  PARTNERS_DISCLAIMER,
  type PartnerRegionFilter,
  type PartnerSectorFilter,
} from '../data/partners/index';
import { formatProductCode } from '../utils/formatters';
import { getPartnerTheme } from '../utils/theme';

export const PartnersPage: React.FC = () => {
  const [region, setRegion] = useState<PartnerRegionFilter>('all');
  const [sector, setSector] = useState<PartnerSectorFilter>('all');
  const [query, setQuery] = useState('');

  const regionCounts = useMemo(() => getPartnerRegionCounts(ALL_PARTNERS), []);

  const filteredPartners = useMemo(
    () =>
      filterPartners(ALL_PARTNERS, {
        region,
        sector,
        query,
      }),
    [region, sector, query]
  );

  const internationalPartners = useMemo(
    () => filteredPartners.filter((p) => p.region === 'yurt-disi'),
    [filteredPartners]
  );

  const domesticPartners = useMemo(
    () => filteredPartners.filter((p) => p.region === 'yurt-ici'),
    [filteredPartners]
  );

  const renderPartnerCard = (partner: PartnerOpportunity) => {
    const theme = getPartnerTheme(partner.sector);
    const isDomestic = partner.region === 'yurt-ici';
    const dotColor = isDomestic ? 'bg-red-600' : 'bg-blue-700';
    const pinColor = isDomestic ? 'text-red-600' : 'text-blue-700';

    return (
      <Link
        key={partner.id}
        to={`/bayilik/${partner.slug}`}
        className={`group break-inside-avoid flex h-full flex-col overflow-hidden rounded-lg border border-slate-200/90 border-t-4 ${theme.topBorder} bg-white shadow-sm transition-all hover:border-slate-300 hover:shadow-md`}
      >
        {/* Katman 1: Dosya Üst Bandı */}
        <div
          className={`flex flex-wrap items-center justify-between gap-2 border-b border-slate-200/80 px-4 py-2.5 ${theme.headerBg}`}
        >
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="font-mono tabular-nums rounded border border-slate-300 bg-slate-900 px-1.5 py-0.5 text-[11px] font-semibold leading-none text-white">
              {partner.id.toUpperCase()}
            </span>
            <span className="rounded border border-slate-300 bg-white px-2 py-0.5 text-[11px] font-semibold leading-none text-slate-800">
              {partner.shortName}
            </span>
            <span className="inline-flex items-center gap-1.5 rounded border border-slate-300 bg-white px-2 py-0.5 text-[11px] font-medium leading-none text-slate-700">
              <span
                className={`h-1.5 w-1.5 shrink-0 rounded-full ${dotColor}`}
                aria-hidden="true"
              />
              <span>{PARTNER_REGION_LABELS[partner.region]}</span>
            </span>
          </div>

          <span
            className={`inline-flex shrink-0 items-center whitespace-nowrap rounded border px-2 py-0.5 text-[11px] font-semibold leading-none ${theme.badge}`}
          >
            {PARTNER_SECTOR_LABELS[partner.sector]}
          </span>
        </div>

        {/* Katman 2: Başlık Gövdesi */}
        <div className="flex flex-1 flex-col gap-2 px-5 py-4">
          <h3 className="text-[17px] font-semibold leading-snug text-slate-900 transition-colors group-hover:text-blue-700">
            {partner.name}
          </h3>

          <div className="flex min-w-0 flex-wrap items-center gap-x-1.5 gap-y-0.5 text-xs text-slate-500">
            <MapPin
              className={`h-3.5 w-3.5 shrink-0 ${pinColor}`}
              aria-hidden="true"
            />
            <span className="max-w-full truncate">
              {partner.country} / {partner.city}
            </span>
            <span className="hidden shrink-0 text-slate-300 sm:inline" aria-hidden="true">
              ·
            </span>
            <span
              className={`min-w-0 truncate font-medium ${theme.accentText}`}
              title={partner.cooperationType}
            >
              {partner.cooperationType}
            </span>
          </div>

          <p className="line-clamp-2 text-xs leading-relaxed text-slate-600">
            {partner.whatTheyDo}
          </p>

          <div className="mt-0.5 flex flex-wrap items-center gap-1.5">
            {partner.ourRoleAndTasks.workScopeFlags.manufacturesParts && (
              <span className="inline-flex items-center rounded border border-amber-200 bg-amber-50 px-2 py-0.5 text-[11px] font-semibold leading-none text-amber-800">
                Parça Üretimi
              </span>
            )}
            {partner.ourRoleAndTasks.workScopeFlags.doesAssemblyIntegration && (
              <span className="inline-flex items-center rounded border border-blue-200 bg-blue-50 px-2 py-0.5 text-[11px] font-semibold leading-none text-blue-800">
                Birleştirme / Kurulum
              </span>
            )}
            {partner.ourRoleAndTasks.workScopeFlags.doesResaleDistribution && (
              <span className="inline-flex items-center rounded border border-emerald-200 bg-emerald-50 px-2 py-0.5 text-[11px] font-semibold leading-none text-emerald-800">
                Al-Sat / Bayilik
              </span>
            )}
          </div>

          {partner.relatedProductIds &&
            partner.relatedProductIds.length > 0 && (
              <div className="mt-0.5 flex flex-wrap items-center gap-1.5">
                <span className="text-[10px] font-semibold uppercase tracking-wide text-slate-500">
                  İlgili Ürün:
                </span>
                {partner.relatedProductIds.map((productId) => (
                  <span
                    key={productId}
                    className="font-mono tabular-nums rounded border border-slate-200 bg-slate-50 px-1.5 py-0.5 text-[11px] font-semibold leading-none text-slate-700"
                  >
                    {formatProductCode(productId)}
                  </span>
                ))}
              </div>
            )}
        </div>

        {/* Katman 3: Alt Bilgi Bandı */}
        <div className="flex flex-col gap-3 border-t border-slate-200/70 bg-slate-50 px-4 py-3.5 sm:flex-row sm:items-center sm:justify-between sm:gap-4 sm:px-5">
          <div className="grid min-w-0 flex-1 grid-cols-3 gap-2.5 sm:gap-4">
            <div className="min-w-0">
              <span className="block truncate text-[10px] font-medium uppercase tracking-wide text-slate-500">
                Beklenti
              </span>
              <span className="font-mono tabular-nums mt-0.5 block truncate text-xs font-semibold text-slate-900">
                {partner.expectations.length} madde
              </span>
            </div>

            <div className="min-w-0">
              <span className="block truncate text-[10px] font-medium uppercase tracking-wide text-slate-500">
                Kriter
              </span>
              <span className="font-mono tabular-nums mt-0.5 block truncate text-xs font-semibold text-slate-900">
                {partner.qualificationCriteria.length} koşul
              </span>
            </div>

            <div className="min-w-0">
              <span className="block truncate text-[10px] font-medium uppercase tracking-wide text-slate-500">
                Başvuru
              </span>
              <span className="font-mono tabular-nums mt-0.5 block truncate text-xs font-semibold text-emerald-700">
                {partner.applicationSteps.length} adım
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

  const hasActiveFilters =
    region !== 'all' || sector !== 'all' || query.trim().length > 0;

  const handleReset = () => {
    setRegion('all');
    setSector('all');
    setQuery('');
  };

  const regionTabs: Array<{
    key: PartnerRegionFilter;
    label: string;
    count: number;
  }> = [
    { key: 'all', label: 'Tümü', count: regionCounts.total },
    { key: 'yurt-disi', label: 'Yurt Dışı', count: regionCounts.yurtDisi },
    { key: 'yurt-ici', label: 'Yurt İçi', count: regionCounts.yurtIci },
  ];

  return (
    <div className="mx-auto max-w-7xl space-y-5 px-4 py-6 pb-12 sm:px-6 lg:px-8">
      <div className="flex flex-col gap-2 border-b border-slate-200/90 pb-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-blue-700">
            İş Geliştirme &amp; Distribütörlük Ağı
          </p>
          <h1 className="mt-1 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
            Bayilik &amp; Partnerlik Fırsatları
          </h1>
          <p className="mt-1.5 max-w-3xl text-sm leading-relaxed text-slate-600">
            Robotik, savunma ve otomasyon ekosisteminde distribütörlük, sistem
            entegratörlüğü ve çözüm ortaklığı arayan firmaların yeterlilik koşulları,
            kısıtları ve adım adım başvuru süreçleri.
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
        aria-label="Partner filtreleme"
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
                    {filteredPartners.length}
                  </strong>{' '}
                  / {ALL_PARTNERS.length} firma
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
                placeholder="Firma adı, ülke, şehir, iş birliği tipi veya kriter ara"
                aria-label="Firma ara"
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
              <label htmlFor="partner-sector" className="sr-only">
                Sektör
              </label>
              <select
                id="partner-sector"
                value={sector}
                onChange={(e) => setSector(e.target.value as PartnerSectorFilter)}
                className="h-9 w-full rounded-md border border-slate-300 bg-white px-2.5 text-xs font-medium text-slate-800 transition-colors focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/15 sm:text-sm"
              >
                <option value="all">Sektör: Tümü</option>
                <option value="robotik">Robotik</option>
                <option value="savunma">Savunma</option>
                <option value="otomasyon-karma">Otomasyon / Karma</option>
              </select>
            </div>
          </div>
        </div>
      </section>

      {ALL_PARTNERS.length === 0 ? (
        <section
          aria-label="Bayilik veri paketi hazırlanıyor"
          className="flex flex-col items-center justify-center rounded-lg border border-slate-200/90 bg-white px-6 py-16 text-center shadow-sm"
        >
          <div className="flex h-12 w-12 items-center justify-center rounded-md border border-blue-200 bg-blue-50 text-blue-700">
            <Handshake className="h-6 w-6" strokeWidth={1.7} aria-hidden="true" />
          </div>
          <h2 className="mt-4 text-base font-semibold text-slate-900">
            Bayilik &amp; Partnerlik veri paketi bekleniyor
          </h2>
          <p className="mt-1.5 max-w-lg text-sm leading-relaxed text-slate-600">
            <span className="font-mono text-xs text-slate-800">
              src/data/partners.json
            </span>{' '}
            dosyasına 22 firmalık veri seti yüklendiğinde tüm fırsat kartları, filtreler
            ve detay sayfaları burada otomatik olarak listelenecektir.
          </p>
        </section>
      ) : filteredPartners.length > 0 ? (
        <div className="space-y-8">
          {internationalPartners.length > 0 && (
            <section aria-label="Yurt dışı bayilik ve partnerlikler" className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-blue-200 bg-white px-4 py-3 rounded-lg border-l-4 border-l-blue-700 shadow-sm">
                <div className="flex items-center gap-2.5">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md border border-blue-200 bg-blue-50 text-blue-700">
                    <Globe className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div>
                    <h2 className="text-base font-bold tracking-tight text-slate-900">
                      Yurt Dışı Bayilik &amp; Partnerlikler ({internationalPartners.length})
                    </h2>
                    <p className="text-xs text-slate-500">
                      Küresel robotik, otomasyon ve savunma ekosistemindeki distribütörlük ve iş ortaklıkları
                    </p>
                  </div>
                </div>
                <span className="font-mono tabular-nums inline-flex items-center gap-1.5 rounded-full border border-blue-200 bg-blue-50 px-2.5 py-1 text-xs font-semibold text-blue-800">
                  <span className="h-1.5 w-1.5 rounded-full bg-blue-700" aria-hidden="true" />
                  <span>{internationalPartners.length} firma</span>
                </span>
              </div>
              <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
                {internationalPartners.map(renderPartnerCard)}
              </div>
            </section>
          )}

          {domesticPartners.length > 0 && (
            <section aria-label="Yurt içi bayilik ve savunma iş ekosistemi" className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-red-200 bg-white px-4 py-3 rounded-lg border-l-4 border-l-red-600 shadow-sm">
                <div className="flex items-center gap-2.5">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md border border-red-200 bg-red-50 text-red-700">
                    <MapPin className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div>
                    <h2 className="text-base font-bold tracking-tight text-slate-900">
                      Yurt İçi Bayilik &amp; Savunma İş Ekosistemi ({domesticPartners.length})
                    </h2>
                    <p className="text-xs text-slate-500">
                      Türkiye savunma sanayii ana yüklenicileri ve yerli robotik/otomasyon ekosistemi
                    </p>
                  </div>
                </div>
                <span className="font-mono tabular-nums inline-flex items-center gap-1.5 rounded-full border border-red-200 bg-red-50 px-2.5 py-1 text-xs font-semibold text-red-800">
                  <span className="h-1.5 w-1.5 rounded-full bg-red-600" aria-hidden="true" />
                  <span>{domesticPartners.length} firma</span>
                </span>
              </div>
              <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
                {domesticPartners.map(renderPartnerCard)}
              </div>
            </section>
          )}
        </div>
      ) : (
        <section
          aria-label="Sonuç bulunamadı"
          className="flex flex-col items-center justify-center rounded-lg border border-slate-200/90 bg-white px-6 py-14 text-center shadow-sm"
        >
          <div className="flex h-12 w-12 items-center justify-center rounded-md border border-slate-200 bg-slate-50 text-slate-500">
            <SearchX className="h-6 w-6" strokeWidth={1.6} aria-hidden="true" />
          </div>
          <h2 className="mt-4 text-base font-semibold text-slate-900">
            Seçilen kriterlere uygun firma bulunamadı
          </h2>
          <p className="mt-1.5 max-w-md text-sm text-slate-600">
            Arama terimini sadeleştirebilir veya bölge ve sektör filtrelerini
            temizleyerek tüm listeyi görüntüleyebilirsiniz.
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

      <p className="border-t border-slate-200/80 pt-4 text-xs leading-relaxed text-slate-500">
        Veri tarihi: <span className="font-mono tabular-nums font-medium text-slate-700">{PARTNERS_DATA_DATE}</span> — {PARTNERS_DISCLAIMER}
      </p>
    </div>
  );
};

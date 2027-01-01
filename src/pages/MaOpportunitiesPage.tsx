import React, { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  ArrowUpRight,
  BookmarkCheck,
  Building2,
  Compass,
  ExternalLink,
  Globe,
  Globe2,
  Landmark,
  MapPin,
  Network,
  RotateCcw,
  Scale,
  Search,
  SearchX,
  Shield,
  ShieldAlert,
  ShieldCheck,
  SlidersHorizontal,
  X,
} from 'lucide-react';
import type { MaRegion, MaTarget } from '../types/ma';
import {
  filterMaTargets,
  getMaCounts,
  MA_BENCHMARKS,
  MA_LEGAL_CHECKLIST,
  MA_META,
  MA_OFF_MARKET,
  MA_PRIORITY_LABELS,
  MA_REGION_LABELS,
  MA_SECTOR_LABELS,
  MA_TARGETS,
  type MaPriorityFilter,
  type MaRegionFilter,
  type MaSectorFilter,
} from '../data/ma/index';
import { getMaPriorityTheme } from '../utils/theme';
import {
  isActiveTrackedStatus,
  MA_STATUS_META,
  readMaTrackerStore,
  type MaTrackerStore,
} from '../utils/maTracker';

const REGION_DOT_CLASSES: Record<MaRegion, string> = {
  turkiye: 'bg-red-600',
  avrupa: 'bg-blue-700',
  'kuzey-amerika': 'bg-indigo-700',
};

const REGION_PIN_CLASSES: Record<MaRegion, string> = {
  turkiye: 'text-red-600',
  avrupa: 'text-blue-700',
  'kuzey-amerika': 'text-indigo-700',
};

export const MaOpportunitiesPage: React.FC = () => {
  const [region, setRegion] = useState<MaRegionFilter>('all');
  const [sector, setSector] = useState<MaSectorFilter>('all');
  const [priority, setPriority] = useState<MaPriorityFilter>('all');
  const [query, setQuery] = useState('');
  const [onlyActiveTracked, setOnlyActiveTracked] = useState(false);
  const [trackerStore, setTrackerStore] = useState<MaTrackerStore>(() =>
    readMaTrackerStore()
  );

  useEffect(() => {
    const syncStore = () => setTrackerStore(readMaTrackerStore());
    syncStore();
    window.addEventListener('focus', syncStore);
    window.addEventListener('storage', syncStore);
    return () => {
      window.removeEventListener('focus', syncStore);
      window.removeEventListener('storage', syncStore);
    };
  }, []);

  const activeTrackedCount = useMemo(
    () =>
      MA_TARGETS.filter((target) => {
        const status = trackerStore[target.id]?.status ?? 'incelenmedi';
        return isActiveTrackedStatus(status);
      }).length,
    [trackerStore]
  );

  const filteredTargets = useMemo(() => {
    const base = filterMaTargets(MA_TARGETS, {
      region,
      sector,
      priority,
      query,
    });
    if (!onlyActiveTracked) return base;
    return base.filter((target) => {
      const status = trackerStore[target.id]?.status ?? 'incelenmedi';
      return isActiveTrackedStatus(status);
    });
  }, [region, sector, priority, query, onlyActiveTracked, trackerStore]);

  const turkeyTargets = useMemo(
    () => filteredTargets.filter((target) => target.region === 'turkiye'),
    [filteredTargets]
  );

  const europeTargets = useMemo(
    () => filteredTargets.filter((target) => target.region === 'avrupa'),
    [filteredTargets]
  );

  const northAmericaTargets = useMemo(
    () => filteredTargets.filter((target) => target.region === 'kuzey-amerika'),
    [filteredTargets]
  );

  const counts = useMemo(() => getMaCounts(MA_TARGETS), []);

  const hasActiveFilters =
    region !== 'all' ||
    sector !== 'all' ||
    priority !== 'all' ||
    onlyActiveTracked ||
    query.trim().length > 0;

  const handleReset = () => {
    setRegion('all');
    setSector('all');
    setPriority('all');
    setOnlyActiveTracked(false);
    setQuery('');
  };

  const regionTabs: Array<{
    key: MaRegionFilter;
    label: string;
    count: number;
  }> = [
    { key: 'all', label: 'Tümü', count: counts.total },
    { key: 'turkiye', label: 'Türkiye', count: counts.turkiye },
    { key: 'avrupa', label: 'Avrupa & BK', count: counts.avrupa },
    { key: 'kuzey-amerika', label: 'Kuzey Amerika', count: counts.kuzeyAmerika },
  ];

  const renderTargetCard = (target: MaTarget) => {
    const theme = getMaPriorityTheme(target.priorityTier);
    const dotClass = REGION_DOT_CLASSES[target.region];
    const pinClass = REGION_PIN_CLASSES[target.region];
    const visibleCerts = target.certifications.slice(0, 4);
    const extraCertCount = target.certifications.length - visibleCerts.length;
    const trackStatus = trackerStore[target.id]?.status ?? 'incelenmedi';
    const statusMeta = MA_STATUS_META[trackStatus];

    return (
      <Link
        key={target.id}
        to={`/satin-alma/${target.slug}`}
        className={`group break-inside-avoid flex h-full flex-col overflow-hidden rounded-lg border border-slate-200/90 border-t-4 ${theme.topBorder} bg-white shadow-sm transition-all hover:border-slate-300 hover:shadow-md`}
      >
        {/* Katman 1: Dosya Üst Bandı */}
        <div
          className={`flex flex-wrap items-center justify-between gap-2 border-b border-slate-200/80 px-4 py-2.5 ${theme.headerBg}`}
        >
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="font-mono tabular-nums rounded border border-slate-300 bg-slate-900 px-1.5 py-0.5 text-[11px] font-semibold leading-none text-white">
              {target.id.toUpperCase()}
            </span>
            <span className="inline-flex items-center gap-1.5 rounded border border-slate-300 bg-white px-2 py-0.5 text-[11px] font-medium leading-none text-slate-700">
              <span
                className={`h-1.5 w-1.5 shrink-0 rounded-full ${dotClass}`}
                aria-hidden="true"
              />
              <span>{MA_REGION_LABELS[target.region]}</span>
            </span>
            <span
              className={`inline-flex items-center rounded border px-2 py-0.5 text-[11px] font-semibold leading-none ${theme.badge}`}
            >
              {MA_PRIORITY_LABELS[target.priorityTier]}
            </span>
            {trackStatus !== 'incelenmedi' && (
              <span
                className={`inline-flex items-center gap-1 rounded border px-2 py-0.5 text-[11px] font-semibold leading-none ${statusMeta.badge}`}
              >
                <span
                  className={`h-1.5 w-1.5 shrink-0 rounded-full ${statusMeta.dot}`}
                  aria-hidden="true"
                />
                <span>{statusMeta.label}</span>
              </span>
            )}
          </div>

          <span className="inline-flex shrink-0 items-center whitespace-nowrap rounded border border-slate-200 bg-white px-2 py-0.5 text-[11px] font-medium leading-none text-slate-700">
            {MA_SECTOR_LABELS[target.sector]}
          </span>
        </div>

        {/* Katman 2: Gövde */}
        <div className="flex flex-1 flex-col gap-2.5 px-5 py-4">
          <h3 className="text-[17px] font-semibold leading-snug text-slate-900 transition-colors group-hover:text-blue-700">
            {target.title}
          </h3>

          <div className="flex min-w-0 flex-wrap items-center gap-x-1.5 gap-y-0.5 text-xs text-slate-500">
            <MapPin
              className={`h-3.5 w-3.5 shrink-0 ${pinClass}`}
              aria-hidden="true"
            />
            <span className="truncate">
              {target.country} / {target.city}
            </span>
            <span className="hidden text-slate-300 sm:inline" aria-hidden="true">
              ·
            </span>
            <span className="font-mono tabular-nums text-[11px] text-slate-500">
              {target.contactAndAccess.platform}
            </span>
          </div>

          <p className="line-clamp-2 text-xs leading-relaxed text-slate-600">
            {target.summary}
          </p>

          {target.certifications.length > 0 && (
            <div className="mt-0.5 flex flex-wrap items-center gap-1.5">
              {visibleCerts.map((cert, index) => (
                <span
                  key={`${cert}-${index}`}
                  className={`inline-flex items-center gap-1 rounded border px-2 py-0.5 text-[11px] font-medium leading-none ${
                    target.hasVerifiedDefenseOrAeroCert
                      ? 'border-emerald-200 bg-emerald-50 text-emerald-800'
                      : 'border-slate-200 bg-slate-50 text-slate-700'
                  }`}
                >
                  {target.hasVerifiedDefenseOrAeroCert && index === 0 && (
                    <ShieldCheck className="h-3 w-3 shrink-0" aria-hidden="true" />
                  )}
                  <span className="max-w-[200px] truncate">{cert}</span>
                </span>
              ))}
              {extraCertCount > 0 && (
                <span className="font-mono tabular-nums rounded border border-slate-200 bg-slate-100 px-1.5 py-0.5 text-[10px] font-semibold leading-none text-slate-600">
                  +{extraCertCount}
                </span>
              )}
            </div>
          )}
        </div>

        {/* Katman 3: Alt Metrik Şeridi */}
        <div className="flex flex-col gap-3 border-t border-slate-200/70 bg-slate-50 px-4 py-3.5 sm:flex-row sm:items-center sm:justify-between sm:gap-4 sm:px-5">
          <div className="grid min-w-0 flex-1 grid-cols-3 gap-2.5 sm:gap-4">
            <div className="min-w-0">
              <span className="block truncate text-[10px] font-medium uppercase tracking-wide text-slate-500">
                İşlem Tipi
              </span>
              <span
                title={target.dealType}
                className="font-mono tabular-nums mt-0.5 block truncate text-xs font-semibold text-slate-900"
              >
                {target.dealType}
              </span>
            </div>

            <div className="min-w-0">
              <span className="block truncate text-[10px] font-medium uppercase tracking-wide text-slate-500">
                İstenen Bedel
              </span>
              <span
                title={target.askingPrice}
                className="font-mono tabular-nums mt-0.5 block truncate text-xs font-semibold text-emerald-700"
              >
                {target.askingPrice}
              </span>
            </div>

            <div className="min-w-0">
              <span className="block truncate text-[10px] font-medium uppercase tracking-wide text-slate-500">
                Yıllık Ciro
              </span>
              <span
                title={target.annualRevenue}
                className="font-mono tabular-nums mt-0.5 block truncate text-xs font-semibold text-slate-900"
              >
                {target.annualRevenue}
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

  return (
    <div className="mx-auto max-w-7xl space-y-5 px-4 py-6 pb-12 sm:px-6 lg:px-8">
      {/* Başlık */}
      <div className="flex flex-col gap-2 border-b border-slate-200/90 pb-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-blue-700">
            Şirket Satın Alma &amp; Hisse Devri ($70M Altı)
          </p>
          <h1 className="mt-1 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
            Satın Alma (M&amp;A) Fırsatları
          </h1>
          <p className="mt-1.5 max-w-3xl text-sm leading-relaxed text-slate-600">
            Aktif üretim veya mühendislik geçmişine sahip, işlem değeri{' '}
            <span className="font-mono tabular-nums font-semibold text-slate-800">
              $70M
            </span>{' '}
            tavanı altındaki şirket devir ilanları, hukuki kontrol listesi ve ilan dışı
            (off-market) erişim kanalları.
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

      {/* Filtre Çubuğu */}
      <section
        aria-label="M&A hedef filtreleme"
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

            <div className="flex flex-wrap shrink-0 items-center justify-between gap-2">
              <button
                type="button"
                onClick={() => setOnlyActiveTracked((prev) => !prev)}
                aria-pressed={onlyActiveTracked}
                className={`inline-flex h-8 items-center gap-1.5 rounded-md border px-2.5 text-xs font-semibold transition-colors ${
                  onlyActiveTracked
                    ? 'border-emerald-700 bg-emerald-700 text-white'
                    : 'border-slate-200 bg-slate-50 text-slate-700 hover:border-emerald-300 hover:bg-emerald-50 hover:text-emerald-800'
                }`}
              >
                <BookmarkCheck className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span>Aktif Takip / Kısa Liste</span>
                <span
                  className={`font-mono tabular-nums rounded px-1.5 py-0.5 text-[10px] leading-none ${
                    onlyActiveTracked
                      ? 'bg-emerald-600 text-white'
                      : 'bg-white text-slate-600'
                  }`}
                >
                  {activeTrackedCount}
                </span>
              </button>

              <span className="font-mono tabular-nums inline-flex items-center gap-1.5 text-xs font-medium text-slate-600">
                <SlidersHorizontal
                  className="h-3.5 w-3.5 text-slate-400"
                  aria-hidden="true"
                />
                <span>
                  <strong className="font-semibold text-slate-900">
                    {filteredTargets.length}
                  </strong>{' '}
                  / {MA_TARGETS.length} hedef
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

          <div className="grid grid-cols-1 gap-2.5 md:grid-cols-4">
            <div className="relative md:col-span-2">
              <Search
                className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
                aria-hidden="true"
              />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Başlık, ülke, şehir, sertifika, platform veya referans kodu ara"
                aria-label="M&A hedefi ara"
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
              <label htmlFor="ma-sector" className="sr-only">
                Sektör
              </label>
              <select
                id="ma-sector"
                value={sector}
                onChange={(e) => setSector(e.target.value as MaSectorFilter)}
                className="h-9 w-full rounded-md border border-slate-300 bg-white px-2.5 text-xs font-medium text-slate-800 transition-colors focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/15 sm:text-sm"
              >
                <option value="all">Sektör: Tümü</option>
                <option value="savunma-havacilik">Savunma &amp; Havacılık</option>
                <option value="robotik-otomasyon">Robotik &amp; Otomasyon</option>
                <option value="karma">Karma</option>
              </select>
            </div>

            <div>
              <label htmlFor="ma-priority" className="sr-only">
                Öncelik
              </label>
              <select
                id="ma-priority"
                value={priority}
                onChange={(e) => setPriority(e.target.value as MaPriorityFilter)}
                className="h-9 w-full rounded-md border border-slate-300 bg-white px-2.5 text-xs font-medium text-slate-800 transition-colors focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/15 sm:text-sm"
              >
                <option value="all">Öncelik: Tümü</option>
                <option value="A">A Öncelik</option>
                <option value="B">B Öncelik</option>
                <option value="C">C Öncelik</option>
              </select>
            </div>
          </div>
        </div>
      </section>

      {/* Hedef Kartları */}
      {filteredTargets.length > 0 ? (
        <div className="space-y-8">
          {turkeyTargets.length > 0 && (
            <section
              aria-label="Türkiye merkezli satın alma fırsatları"
              className="space-y-4"
            >
              <div className="flex flex-wrap items-center justify-between gap-2 rounded-lg border-b border-red-200 border-l-4 border-l-red-600 bg-white px-4 py-3 shadow-sm">
                <div className="flex items-center gap-2.5">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md border border-red-200 bg-red-50 text-red-700">
                    <MapPin className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div>
                    <h2 className="text-base font-bold tracking-tight text-slate-900">
                      Türkiye Merkezli Fırsatlar ({turkeyTargets.length})
                    </h2>
                    <p className="text-xs text-slate-500">
                      Yerli savunma, havacılık ve hassas imalat şirket devir ilanları
                    </p>
                  </div>
                </div>
                <span className="font-mono tabular-nums inline-flex items-center gap-1.5 rounded-full border border-red-200 bg-red-50 px-2.5 py-1 text-xs font-semibold text-red-800">
                  <span className="h-1.5 w-1.5 rounded-full bg-red-600" aria-hidden="true" />
                  <span>{turkeyTargets.length} hedef</span>
                </span>
              </div>
              <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
                {turkeyTargets.map(renderTargetCard)}
              </div>
            </section>
          )}

          {europeTargets.length > 0 && (
            <section
              aria-label="Avrupa ve Birleşik Krallık satın alma fırsatları"
              className="space-y-4"
            >
              <div className="flex flex-wrap items-center justify-between gap-2 rounded-lg border-b border-blue-200 border-l-4 border-l-blue-700 bg-white px-4 py-3 shadow-sm">
                <div className="flex items-center gap-2.5">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md border border-blue-200 bg-blue-50 text-blue-700">
                    <Globe className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div>
                    <h2 className="text-base font-bold tracking-tight text-slate-900">
                      Avrupa &amp; Birleşik Krallık Fırsatları ({europeTargets.length})
                    </h2>
                    <p className="text-xs text-slate-500">
                      AB ve Birleşik Krallık havacılık, CNC, savunma ve otomasyon devir hedefleri
                    </p>
                  </div>
                </div>
                <span className="font-mono tabular-nums inline-flex items-center gap-1.5 rounded-full border border-blue-200 bg-blue-50 px-2.5 py-1 text-xs font-semibold text-blue-800">
                  <span className="h-1.5 w-1.5 rounded-full bg-blue-700" aria-hidden="true" />
                  <span>{europeTargets.length} hedef</span>
                </span>
              </div>
              <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
                {europeTargets.map(renderTargetCard)}
              </div>
            </section>
          )}

          {northAmericaTargets.length > 0 && (
            <section
              aria-label="Kuzey Amerika satın alma fırsatları"
              className="space-y-4"
            >
              <div className="flex flex-wrap items-center justify-between gap-2 rounded-lg border-b border-indigo-200 border-l-4 border-l-indigo-700 bg-white px-4 py-3 shadow-sm">
                <div className="flex items-center gap-2.5">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md border border-indigo-200 bg-indigo-50 text-indigo-700">
                    <Globe2 className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div>
                    <h2 className="text-base font-bold tracking-tight text-slate-900">
                      Kuzey Amerika Fırsatları ({northAmericaTargets.length})
                    </h2>
                    <p className="text-xs text-slate-500">
                      ABD ve Kanada savunma, havacılık ve robotik tedarik zinciri hedefleri
                    </p>
                  </div>
                </div>
                <span className="font-mono tabular-nums inline-flex items-center gap-1.5 rounded-full border border-indigo-200 bg-indigo-50 px-2.5 py-1 text-xs font-semibold text-indigo-800">
                  <span className="h-1.5 w-1.5 rounded-full bg-indigo-700" aria-hidden="true" />
                  <span>{northAmericaTargets.length} hedef</span>
                </span>
              </div>
              <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
                {northAmericaTargets.map(renderTargetCard)}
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
            Seçilen kriterlere uygun satın alma hedefi bulunamadı
          </h2>
          <p className="mt-1.5 max-w-md text-sm text-slate-600">
            Arama terimini sadeleştirebilir veya bölge, sektör ve öncelik filtrelerini
            sıfırlayarak tüm listeyi görüntüleyebilirsiniz.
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

      {/* Bölüm: Pay Devrinde Sertifika & Hukuk Kontrol Listesi */}
      <section aria-label="Pay devrinde sertifika ve hukuk kontrol listesi" className="space-y-4 pt-4">
        <div className="flex items-start gap-3 border-b border-slate-200 pb-3">
          <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded bg-slate-900 text-white">
            <Scale className="h-4 w-4" aria-hidden="true" />
          </span>
          <div>
            <h2 className="text-lg font-bold tracking-tight text-slate-900">
              Pay Devrinde Sertifika &amp; Hukuk Kontrol Listesi ({MA_LEGAL_CHECKLIST.length} Madde)
            </h2>
            <p className="mt-0.5 text-xs text-slate-500 sm:text-sm">
              Savunma ve havacılık belgelerinin devir sırasında iptal olmaması için kapanış öncesi kritik doğrulama adımları.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
          {MA_LEGAL_CHECKLIST.map((item) => {
            const isCritical = item.severity === 'kritik';
            return (
              <div
                key={item.code}
                className={`break-inside-avoid rounded-lg border border-slate-200/90 border-l-4 ${
                  isCritical ? 'border-l-red-600' : 'border-l-indigo-700'
                } bg-white p-4 shadow-sm sm:p-5`}
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-mono tabular-nums rounded border border-slate-200 bg-slate-100 px-2 py-0.5 text-[11px] font-semibold text-slate-700">
                    {item.code}
                  </span>
                  <span
                    className={`inline-flex items-center gap-1 rounded border px-2 py-0.5 text-[11px] font-semibold leading-none ${
                      isCritical
                        ? 'border-red-200 bg-red-50 text-red-800'
                        : 'border-indigo-200 bg-indigo-50 text-indigo-800'
                    }`}
                  >
                    {isCritical ? (
                      <ShieldAlert className="h-3 w-3 shrink-0" aria-hidden="true" />
                    ) : (
                      <ShieldCheck className="h-3 w-3 shrink-0" aria-hidden="true" />
                    )}
                    <span>{isCritical ? 'Kritik' : 'Yüksek'}</span>
                  </span>
                </div>
                <h3 className="mt-2.5 text-sm font-semibold text-slate-900">
                  {item.title}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-600 sm:text-[13px]">
                  {item.details}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Bölüm: Off-Market Aracı Kurumlar, Kümelenmeler & 4 Adımlı Gizli Yaklaşım */}
      <section aria-label="Off-market aracı kurumlar ve gizli yaklaşım" className="space-y-5 pt-4">
        <div className="flex items-start gap-3 border-b border-slate-200 pb-3">
          <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded bg-slate-900 text-white">
            <Network className="h-4 w-4" aria-hidden="true" />
          </span>
          <div>
            <h2 className="text-lg font-bold tracking-tight text-slate-900">
              Off-Market (İlan Dışı) Aracı Kurumlar, Kümelenmeler &amp; 4 Adımlı Gizli Yaklaşım
            </h2>
            <p className="mt-0.5 text-xs text-slate-500 sm:text-sm">
              Açık ilana çıkmayan belgeli savunma ve havacılık KOBİ&apos;lerine erişim kanalları ve 2026 piyasa emsalleri.
            </p>
          </div>
        </div>

        <div className="rounded-lg border border-slate-200/90 border-l-4 border-l-slate-900 bg-white p-4 text-xs leading-relaxed text-slate-700 shadow-sm sm:p-5 sm:text-sm">
          {MA_OFF_MARKET.whyOffMarketMatters}
        </div>

        {/* Danışmanlar Tablosu */}
        <div className="overflow-hidden rounded-lg border border-slate-200/90 bg-white shadow-sm">
          <div className="flex items-center justify-between gap-2 border-b border-slate-200 bg-slate-50 px-4 py-3">
            <div className="flex items-center gap-2">
              <Building2 className="h-4 w-4 text-slate-700" aria-hidden="true" />
              <h3 className="text-sm font-semibold text-slate-900">
                Doğrulanmış M&amp;A Danışmanları ve Hukuk Büroları
              </h3>
            </div>
            <span className="font-mono tabular-nums rounded border border-slate-200 bg-white px-2 py-0.5 text-[11px] font-medium text-slate-600">
              {MA_OFF_MARKET.advisors.length} kurum
            </span>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[680px] border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-slate-200 bg-slate-900 text-xs font-semibold uppercase tracking-wider text-white">
                  <th scope="col" className="px-4 py-3">
                    Kurum
                  </th>
                  <th scope="col" className="px-4 py-3">
                    Bölge
                  </th>
                  <th scope="col" className="px-4 py-3">
                    Odak / Uzmanlık
                  </th>
                  <th scope="col" className="px-4 py-3 text-right">
                    Erişim
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {MA_OFF_MARKET.advisors.map((advisor) => (
                  <tr
                    key={advisor.name}
                    className="transition-colors hover:bg-slate-50/80"
                  >
                    <td className="whitespace-nowrap px-4 py-3 font-semibold text-slate-900">
                      {advisor.name}
                    </td>
                    <td className="whitespace-nowrap px-4 py-3 text-xs font-medium text-slate-600">
                      {advisor.region}
                    </td>
                    <td className="px-4 py-3 text-xs leading-relaxed text-slate-700">
                      {advisor.focus}
                    </td>
                    <td className="whitespace-nowrap px-4 py-3 text-right">
                      <a
                        href={advisor.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 rounded border border-blue-200 bg-blue-50/80 px-2.5 py-1 text-xs font-semibold text-blue-700 transition-colors hover:border-blue-600 hover:bg-blue-100"
                      >
                        <span>Web Sitesi</span>
                        <ArrowUpRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      </a>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Kümelenmeler & Resmî Platformlar */}
        <div className="space-y-3">
          <div className="flex items-center gap-2">
            <Landmark className="h-4 w-4 text-slate-700" aria-hidden="true" />
            <h3 className="text-sm font-semibold text-slate-900">
              Sanayi Kümelenmeleri ve Resmî Devir Platformları
            </h3>
          </div>
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {MA_OFF_MARKET.clusters.map((cluster) => (
              <div
                key={cluster.name}
                className="flex flex-col justify-between rounded-lg border border-slate-200/90 bg-white p-4 shadow-sm"
              >
                <div>
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <h4 className="text-sm font-semibold text-slate-900">
                      {cluster.name}
                    </h4>
                    <span className="rounded border border-slate-200 bg-slate-50 px-2 py-0.5 text-[11px] font-medium text-slate-600">
                      {cluster.region}
                    </span>
                  </div>
                  <p className="mt-2 text-xs leading-relaxed text-slate-600">
                    {cluster.details}
                  </p>
                </div>
                <div className="mt-3 flex justify-end border-t border-slate-100 pt-2.5">
                  <a
                    href={cluster.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-xs font-semibold text-blue-700 transition-colors hover:text-blue-800"
                  >
                    <span>Platforma Git</span>
                    <ExternalLink className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* 4 Adımlı Gizli Yaklaşım */}
        <div className="space-y-3">
          <div className="flex items-center gap-2">
            <Compass className="h-4 w-4 text-slate-700" aria-hidden="true" />
            <h3 className="text-sm font-semibold text-slate-900">
              4 Adımlı Gizli Yaklaşım Akışı
            </h3>
          </div>
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">
            {MA_OFF_MARKET.approachSteps.map((step) => (
              <div
                key={step.step}
                className="flex flex-col rounded-lg border border-slate-200/90 bg-white p-4 shadow-sm"
              >
                <span className="font-mono tabular-nums inline-flex h-7 w-7 items-center justify-center rounded bg-slate-900 text-xs font-bold text-white">
                  {step.step}
                </span>
                <h4 className="mt-3 text-sm font-semibold leading-snug text-slate-900">
                  {step.title}
                </h4>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* 2026 Piyasa & Türkiye Emsal İşlemleri */}
        <div className="rounded-lg border border-slate-200/90 bg-white p-4 shadow-sm sm:p-5">
          <div className="mb-3 flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-2.5">
            <h3 className="text-sm font-semibold text-slate-900">
              2026 Piyasa &amp; Türkiye Emsal İşlemleri
            </h3>
            <span className="font-mono tabular-nums rounded border border-slate-200 bg-slate-50 px-2 py-0.5 text-[11px] font-medium text-slate-600">
              {MA_BENCHMARKS.length} işlem
            </span>
          </div>
          <div className="divide-y divide-slate-100">
            {MA_BENCHMARKS.map((item, index) => (
              <div
                key={`${item.buyer}-${item.target}-${index}`}
                className="flex flex-col gap-1.5 py-2.5 first:pt-0 last:pb-0 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4"
              >
                <div className="min-w-0 text-xs leading-relaxed text-slate-700">
                  <span className="font-mono tabular-nums mr-2 rounded border border-slate-200 bg-slate-50 px-1.5 py-0.5 text-[10px] font-semibold text-slate-600">
                    {item.date}
                  </span>
                  <span className="font-semibold text-slate-900">{item.buyer}</span>
                  <span className="mx-1.5 text-slate-400">→</span>
                  <span className="font-medium text-slate-800">{item.target}</span>
                  <span className="ml-2 text-slate-500">— {item.note}</span>
                </div>
                <span className="font-mono tabular-nums shrink-0 text-xs font-semibold text-emerald-700">
                  {item.dealValue}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <p className="border-t border-slate-200/80 pt-4 text-xs leading-relaxed text-slate-500">
        Veri tarihi:{' '}
        <span className="font-mono tabular-nums font-medium text-slate-700">
          {MA_META.dataDate}
        </span>{' '}
        — {MA_META.disclaimer}
      </p>
    </div>
  );
};

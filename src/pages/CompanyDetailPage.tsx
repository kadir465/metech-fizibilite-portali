import React, { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Briefcase,
  CalendarRange,
  ChevronRight,
  Factory,
  Gauge,
  Globe2,
  Info,
  KeyRound,
  MapPin,
  PackageCheck,
  Printer,
  ShieldCheck,
  TrendingUp,
} from 'lucide-react';
import type { EntryDifficultyLevel } from '../types/company';
import {
  COMPANIES_DATA_DATE,
  getAdjacentCompanies,
  getCompanyBySlug,
  getCompanyDisclaimer,
} from '../data/companies';
import { getProductById } from '../data/products';
import { formatProductCode, getMetricHeadline } from '../utils/formatters';
import { getCompanyTheme, getProductTheme } from '../utils/theme';

const SUB_NAV_ITEMS = [
  { id: 'ozet', label: 'Özet' },
  { id: 'ana-urunler', label: 'Ana Ürünler' },
  { id: 'dis-alim', label: 'Dış Alım Fırsatları' },
  { id: 'yol-haritasi', label: 'Sertifika & Yol Haritası' },
] as const;

type SectionId = (typeof SUB_NAV_ITEMS)[number]['id'];

interface SectionHeaderProps {
  number: string;
  title: string;
  description?: string;
}

const SectionHeader: React.FC<SectionHeaderProps> = ({
  number,
  title,
  description,
}) => (
  <div className="mb-4 flex items-start gap-3 border-b border-slate-200 pb-3">
    <span className="font-mono tabular-nums mt-0.5 inline-flex h-7 w-7 shrink-0 items-center justify-center rounded bg-slate-900 text-xs font-bold text-white">
      {number}
    </span>
    <div>
      <h2 className="text-lg font-bold tracking-tight text-slate-900">{title}</h2>
      {description && (
        <p className="mt-0.5 text-xs text-slate-500 sm:text-sm">{description}</p>
      )}
    </div>
  </div>
);

const DIFFICULTY_BADGE_CLASSES: Record<EntryDifficultyLevel, string> = {
  dusuk: 'border-emerald-200 bg-emerald-50 text-emerald-800',
  'dusuk-orta': 'border-emerald-200 bg-emerald-50 text-emerald-800',
  orta: 'border-blue-200 bg-blue-50 text-blue-800',
  'orta-yuksek': 'border-amber-200 bg-amber-50 text-amber-800',
  yuksek: 'border-amber-300 bg-amber-100 text-amber-900',
};

export const CompanyDetailPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const company = slug ? getCompanyBySlug(slug) : undefined;
  const { prev, next } = slug ? getAdjacentCompanies(slug) : { prev: null, next: null };
  const [activeSection, setActiveSection] = useState<SectionId>('ozet');

  useEffect(() => {
    setActiveSection('ozet');
  }, [slug]);

  useEffect(() => {
    if (!company || typeof IntersectionObserver === 'undefined') {
      return;
    }

    const elements = SUB_NAV_ITEMS.map((item) => document.getElementById(item.id)).filter(
      (el): el is HTMLElement => el !== null
    );

    if (elements.length === 0) {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible.length > 0) {
          setActiveSection(visible[0].target.id as SectionId);
        }
      },
      {
        rootMargin: '-140px 0px -55% 0px',
        threshold: [0, 0.25, 0.5],
      }
    );

    for (const el of elements) {
      observer.observe(el);
    }

    return () => observer.disconnect();
  }, [company]);

  if (!company) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="rounded-lg border border-slate-200/90 bg-white p-8 text-center shadow-sm">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full border border-amber-200 bg-amber-50 text-amber-700">
            <AlertCircle className="h-6 w-6" aria-hidden="true" />
          </div>
          <h1 className="mt-4 text-xl font-bold text-slate-900">Şirket Bulunamadı</h1>
          <p className="mt-2 text-sm text-slate-600">
            Aradığınız şirket tedarikçi fizibilite profili katalogda mevcut değil veya
            bağlantı adresi değişmiş olabilir.
          </p>
          <Link
            to="/sirketler"
            className="mt-6 inline-flex items-center gap-2 rounded-md bg-slate-900 px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-slate-800"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Şirketler Listesine Dön</span>
          </Link>
        </div>
      </div>
    );
  }

  const theme = getCompanyTheme(company.region);

  const difficultyBadgeClass =
    DIFFICULTY_BADGE_CLASSES[company.entryDifficultyLevel] ??
    'border-slate-200 bg-slate-100 text-slate-700';

  const revenueHeadline = getMetricHeadline(company.salesMetrics.annualRevenueBand);
  const backlogHeadline = getMetricHeadline(company.salesMetrics.orderBacklog);

  const kpiCards = [
    {
      label: 'Yıllık Ciro Bandı',
      headline: revenueHeadline,
      detail:
        revenueHeadline !== company.salesMetrics.annualRevenueBand
          ? company.salesMetrics.annualRevenueBand
          : null,
      Icon: TrendingUp,
      iconBg: 'bg-emerald-50 text-emerald-700',
    },
    {
      label: 'Sipariş Birikimi',
      headline: backlogHeadline,
      detail:
        backlogHeadline !== company.salesMetrics.orderBacklog
          ? company.salesMetrics.orderBacklog
          : null,
      Icon: Briefcase,
      iconBg: 'bg-blue-50 text-blue-700',
    },
    {
      label: 'İhracat / Ölçek Özeti',
      headline: null,
      detail: company.salesMetrics.exportShare,
      Icon: Globe2,
      iconBg: 'bg-slate-100 text-slate-700',
    },
  ];

  return (
    <div>
      {/* Yapışık alt navigasyon */}
      <div className="border-b border-slate-200/90 bg-white/95 shadow-sm backdrop-blur-sm md:sticky md:top-16 md:z-30 print:hidden">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
          <nav
            aria-label="Şirket fizibilite bölümleri"
            className="flex min-w-0 flex-1 items-center gap-1 overflow-x-auto py-2"
          >
            {SUB_NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={() => setActiveSection(item.id)}
                  className={`whitespace-nowrap rounded-md px-2.5 py-1.5 text-xs font-medium transition-colors sm:px-3 ${
                    isActive
                      ? 'bg-slate-900 text-white'
                      : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>

          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex shrink-0 items-center gap-1.5 rounded-md border border-slate-300 bg-white px-3 py-1.5 text-xs font-medium text-slate-800 transition-colors hover:bg-slate-50"
          >
            <Printer className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span className="hidden sm:inline">PDF / Yazdır</span>
            <span className="sm:hidden">Yazdır</span>
          </button>
        </div>
      </div>

      <div className="mx-auto max-w-7xl space-y-8 px-4 py-6 sm:px-6 sm:py-8 lg:px-8">
      {/* Şeffaflık bandı */}
      <div className="flex flex-col gap-2 rounded-lg border border-amber-200 bg-amber-50 px-4 py-3 text-amber-900 sm:flex-row sm:items-start sm:justify-between">
        <div className="flex items-start gap-2.5">
          <Info className="mt-0.5 h-4 w-4 shrink-0 text-amber-700" aria-hidden="true" />
          <div className="text-xs leading-relaxed sm:text-[13px]">
            <span className="font-semibold">
              Sektör Tahmin Bandı &amp; 2025/2026 Kamuya Açık Veriler —{' '}
            </span>
            <span>{getCompanyDisclaimer(company.region)}</span>
          </div>
        </div>
        <span className="font-mono tabular-nums shrink-0 self-start rounded border border-amber-300 bg-white/80 px-2 py-0.5 text-[11px] font-medium text-amber-800">
          Veri: {COMPANIES_DATA_DATE}
        </span>
      </div>

      {/* Breadcrumb */}
      <nav
        aria-label="Sayfa konumu"
        className="flex flex-wrap items-center justify-between gap-3 print:hidden"
      >
        <div className="flex flex-wrap items-center gap-1.5 text-sm text-slate-500">
          <Link
            to="/sirketler"
            className="inline-flex items-center gap-1.5 font-medium text-slate-700 transition-colors hover:text-blue-700"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Şirketler</span>
          </Link>
          <ChevronRight className="h-4 w-4 text-slate-400" aria-hidden="true" />
          <span className="font-mono tabular-nums font-medium text-slate-600">
            {company.id.toUpperCase()}
          </span>
          <ChevronRight className="h-4 w-4 text-slate-400" aria-hidden="true" />
          <span className="font-medium text-slate-900">{company.shortName}</span>
        </div>

        <span className="text-xs font-medium uppercase tracking-wider text-slate-500">
          Tedarikçi Fizibilite Profili
        </span>
      </nav>

      {/* Hero Özeti + 3 KPI */}
      <section id="ozet" className="scroll-mt-32 break-inside-avoid space-y-5">
        <div
          className={`overflow-hidden rounded-lg border border-slate-200/90 border-t-4 ${theme.topBorder} bg-white shadow-sm`}
        >
          {/* Dosya Üst Bandı */}
          <div
            className={`flex flex-wrap items-center justify-between gap-2 border-b border-slate-200/80 px-5 py-2.5 sm:px-6 ${theme.headerBg}`}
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
              <span className="inline-flex items-center gap-1 rounded border border-slate-200 bg-white px-2 py-0.5 text-[11px] font-medium leading-none text-slate-700">
                <MapPin
                  className={`h-3 w-3 shrink-0 ${theme.pin}`}
                  aria-hidden="true"
                />
                <span>
                  {company.country} / {company.city}
                </span>
              </span>
            </div>

            <span
              className={`inline-flex items-center gap-1 rounded border px-2 py-0.5 text-[11px] font-semibold leading-none ${difficultyBadgeClass}`}
            >
              <Gauge className="h-3 w-3 shrink-0" aria-hidden="true" />
              <span>{company.entryDifficulty}</span>
            </span>
          </div>

          <div className="p-5 sm:p-6">
            <h1 className="text-2xl font-bold leading-tight tracking-tight text-slate-900 sm:text-3xl">
              {company.name}
            </h1>

            <p className={`mt-2 text-sm font-medium ${theme.accentText}`}>
              {company.sectorFocus}
            </p>

            <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-[15px]">
              {company.summary}
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          {kpiCards.map(({ label, headline, detail, Icon, iconBg }) => (
            <div
              key={label}
              className="break-inside-avoid flex flex-col justify-between rounded-lg border border-slate-200/90 bg-white p-5 shadow-sm"
            >
              <div className="flex items-start justify-between gap-2">
                <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                  {label}
                </span>
                <span
                  className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-md ${iconBg}`}
                >
                  <Icon className="h-4 w-4" aria-hidden="true" />
                </span>
              </div>
              <div className="mt-3 space-y-1">
                {headline && (
                  <p className="font-mono tabular-nums text-lg font-bold leading-tight text-slate-900">
                    {headline}
                  </p>
                )}
                {detail && (
                  <p
                    className={
                      headline
                        ? 'text-xs leading-snug text-slate-500'
                        : 'text-sm font-medium leading-snug text-slate-800'
                    }
                  >
                    {detail}
                  </p>
                )}
              </div>
            </div>
          ))}
        </div>

        <div className="break-inside-avoid rounded-lg border border-slate-200/90 border-l-4 border-l-slate-900 bg-white p-4 shadow-sm sm:p-5">
          <div className="flex items-center gap-2">
            <Factory className="h-4 w-4 shrink-0 text-slate-700" aria-hidden="true" />
            <h2 className="text-sm font-semibold text-slate-900">
              Ürün Satışları ve Stratejik Talep Notu
            </h2>
          </div>
          <p className="mt-2 text-sm leading-relaxed text-slate-700">
            {company.salesMetrics.productSalesNotes}
          </p>
        </div>
      </section>

      <div className="space-y-10">
        {/* Blok 1 — Kendi Ürettiği Ana Ürünler */}
        <section id="ana-urunler" className="scroll-mt-32 break-inside-avoid">
          <SectionHeader
            number="01"
            title="Kendi Ürettiği Ana Ürünler & Satış Fiyat Bandı"
            description="Şirketin ana yüklenici olarak sattığı platformlar ve tahmini satış fiyat aralıkları."
          />

          <div className="overflow-hidden rounded-lg border border-slate-200/90 bg-white shadow-sm">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[540px] border-collapse text-left text-sm">
                <thead>
                  <tr className="border-b border-slate-200 bg-slate-900 text-xs font-semibold uppercase tracking-wider text-white">
                    <th scope="col" className="px-4 py-3.5">
                      Ürün / Platform
                    </th>
                    <th scope="col" className="px-4 py-3.5 text-right">
                      Satış Fiyat Bandı
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200">
                  {company.inHouseProducts.map((item, index) => (
                    <tr
                      key={`${item.name}-${index}`}
                      className="transition-colors hover:bg-slate-50/80"
                    >
                      <td className="px-4 py-3.5 font-medium text-slate-900">
                        {item.name}
                      </td>
                      <td className="font-mono tabular-nums whitespace-nowrap px-4 py-3.5 text-right font-semibold text-slate-800">
                        {item.priceBand}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {/* Blok 2 — Dışarıdan Tedarik Ettiği Parçalar */}
        <section id="dis-alim" className="scroll-mt-32 break-inside-avoid">
          <SectionHeader
            number="02"
            title="Dışarıdan Tedarik Ettiği Parçalar & Alım Fiyat Bandı (Bizim Fırsat Alanımız)"
            description="Portal kataloğuyla eşleşen alt bileşenler, tahmini alım bantları ve kapı açıcı giriş kalemleri."
          />

          <div className="rounded-xl border-2 border-emerald-500 bg-emerald-50/40 p-3 shadow-sm ring-4 ring-emerald-500/10 sm:p-4">
            <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="inline-flex items-center gap-1.5 rounded-md border border-emerald-600 bg-emerald-600 px-2.5 py-1 text-xs font-semibold uppercase tracking-wide text-white">
                  <Factory className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  <span>Bizim Potansiyel Üretebileceğimiz Ürünler</span>
                </span>
                <span className="text-xs text-emerald-900">
                  Bu şirketin dışarıdan satın aldığı ve portföyümüzde üretilebilecek kalemler.
                </span>
              </div>
              <span className="font-mono tabular-nums rounded border border-emerald-300 bg-white px-2 py-0.5 text-[11px] font-semibold text-emerald-800">
                {company.outsourcedProcurement.length} kalem
              </span>
            </div>

            <div className="overflow-hidden rounded-lg border border-emerald-200 bg-white">
              <div className="overflow-x-auto">
              <table className="w-full min-w-[760px] border-collapse text-left text-sm">
                <thead>
                  <tr className="border-b border-slate-200 bg-slate-900 text-xs font-semibold uppercase tracking-wider text-white">
                    <th scope="col" className="px-4 py-3.5">
                      Tedarik Edilen Parça
                    </th>
                    <th scope="col" className="px-4 py-3.5 text-center">
                      Eşleşen Ürün Kodu
                    </th>
                    <th scope="col" className="px-4 py-3.5 text-right">
                      Alım Fiyat Bandı
                    </th>
                    <th scope="col" className="px-4 py-3.5 text-right">
                      Fizibilite Bağlantısı
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200">
                  {company.outsourcedProcurement.map((item, index) => {
                    const isDoorOpener = company.doorOpenerProductIds.includes(
                      item.matchedProductId
                    );
                    const matchedProduct = getProductById(item.matchedProductId);
                    const productTheme = matchedProduct
                      ? getProductTheme(matchedProduct)
                      : null;

                    return (
                      <tr
                        key={`${item.matchedProductId}-${index}`}
                        className="transition-colors hover:bg-slate-50/80"
                      >
                        <td className="px-4 py-3.5">
                          <div className="flex flex-wrap items-center gap-2">
                            <span className="font-medium text-slate-900">
                              {item.name}
                            </span>
                            {isDoorOpener && (
                              <span className="inline-flex shrink-0 items-center gap-1 rounded border border-amber-300 bg-amber-50 px-2 py-0.5 text-[11px] font-semibold text-amber-800">
                                <KeyRound className="h-3 w-3 shrink-0" aria-hidden="true" />
                                <span>Kapı Açıcı</span>
                              </span>
                            )}
                          </div>
                        </td>
                        <td className="px-4 py-3.5 text-center">
                          <span className="font-mono tabular-nums inline-flex items-center gap-1.5 rounded border border-slate-200 bg-slate-100 px-2 py-0.5 text-xs font-semibold text-slate-700">
                            {productTheme && (
                              <span
                                className={`h-1.5 w-1.5 shrink-0 rounded-full ${productTheme.topBorder.replace('border-t-', 'bg-')}`}
                                aria-hidden="true"
                              />
                            )}
                            <span>{formatProductCode(item.matchedProductId)}</span>
                          </span>
                        </td>
                        <td className="font-mono tabular-nums whitespace-nowrap px-4 py-3.5 text-right font-semibold text-emerald-700">
                          {item.buyPriceBand}
                        </td>
                        <td className="whitespace-nowrap px-4 py-3.5 text-right">
                          {matchedProduct ? (
                            <Link
                              to={`/urun/${matchedProduct.slug}`}
                              className="inline-flex items-center gap-1 rounded-md border border-blue-200 bg-blue-50/80 px-2.5 py-1 text-xs font-semibold text-blue-700 transition-colors hover:border-blue-600 hover:bg-blue-100/70"
                            >
                              <PackageCheck
                                className="h-3.5 w-3.5 shrink-0"
                                aria-hidden="true"
                              />
                              <span>Fizibilite Dosyası</span>
                              <ArrowUpRight
                                className="h-3.5 w-3.5 shrink-0"
                                aria-hidden="true"
                              />
                            </Link>
                          ) : (
                            <span className="inline-flex items-center rounded-md border border-slate-200 bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-500">
                              Katalogda Bekliyor
                            </span>
                          )}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
            <div className="border-t border-slate-200 bg-slate-50 px-4 py-2.5 text-xs text-slate-500">
              <span className="font-semibold text-amber-800">Kapı Açıcı</span> olarak
              işaretlenen ürünler, şirketin tedarikçi onay listesine daha düşük giriş
              bariyeri ve hızlı deneme siparişi ile girilebilen öncelikli kalemlerdir.
            </div>
            </div>
          </div>
        </section>

        {/* Blok 3 — Sertifikasyon Şartları ve Tedarikçi Olma Yol Haritası */}
        <section id="yol-haritasi" className="scroll-mt-32">
          <SectionHeader
            number="03"
            title="Sertifikasyon Şartları ve Tedarikçi Olma Yol Haritası"
            description="Onaylı tedarikçi statüsü için zorunlu kalite belgeleri ve aşama aşama giriş planı."
          />

          <div className="space-y-5">
            <div className="break-inside-avoid rounded-lg border border-slate-200/90 bg-white p-5 shadow-sm">
              <div className="flex items-center justify-between gap-2 border-b border-slate-100 pb-3">
                <div className="flex items-center gap-2">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md border border-blue-200 bg-blue-50 text-blue-700">
                    <ShieldCheck className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <h3 className="text-sm font-semibold text-slate-900">
                    Beklenen Sertifikasyon ve Kalite Standartları
                  </h3>
                </div>
                <span className="font-mono tabular-nums rounded border border-slate-200 bg-slate-50 px-2 py-0.5 text-[11px] font-medium text-slate-600">
                  {company.keyCertifications.length} belge / standart
                </span>
              </div>
              <div className="mt-4 flex flex-wrap gap-2">
                {company.keyCertifications.map((cert, index) => (
                  <span
                    key={`${cert}-${index}`}
                    className="inline-flex items-center rounded-md border border-blue-200 bg-blue-50 px-3 py-1.5 text-sm font-medium text-blue-800"
                  >
                    {cert}
                  </span>
                ))}
              </div>
            </div>

            <div className="rounded-lg border border-slate-200/90 bg-white p-5 shadow-sm sm:p-6">
              <div className="flex items-center justify-between gap-2 border-b border-slate-100 pb-4">
                <div className="flex items-center gap-2">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md border border-slate-300 bg-slate-900 text-white">
                    <CalendarRange className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div>
                    <h3 className="text-sm font-semibold text-slate-900">
                      Tedarikçi Olma Yol Haritası
                    </h3>
                    <p className="text-xs text-slate-500">
                      İlk temastan onaylı seri tedarikçi çerçeve sözleşmesine faz planı
                    </p>
                  </div>
                </div>
                <span className="font-mono tabular-nums rounded border border-slate-200 bg-slate-50 px-2 py-0.5 text-[11px] font-medium text-slate-600">
                  {company.supplierRoadmap.length} faz
                </span>
              </div>

              <ol className="relative mt-6 space-y-5 before:absolute before:bottom-3 before:left-[15px] before:top-3 before:w-px before:bg-slate-200">
                {company.supplierRoadmap.map((step, index) => (
                  <li
                    key={`${step.phase}-${index}`}
                    className="break-inside-avoid relative pl-10"
                  >
                    <span className="font-mono tabular-nums absolute left-0 top-1 flex h-8 w-8 items-center justify-center rounded-full border-2 border-white bg-slate-900 text-xs font-bold text-white ring-1 ring-slate-300">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                    <div className="rounded-md border border-slate-200 bg-slate-50/70 p-4">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="font-mono tabular-nums inline-flex items-center rounded border border-blue-200 bg-blue-50 px-2 py-0.5 text-xs font-semibold text-blue-700">
                          {step.phase}
                        </span>
                        <h4 className="text-sm font-semibold text-slate-900">
                          {step.title}
                        </h4>
                      </div>
                      <p className="mt-2 text-sm leading-relaxed text-slate-700">
                        {step.details}
                      </p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </section>
      </div>

      {/* Önceki / Sonraki Şirket */}
      <div className="grid grid-cols-1 gap-4 border-t border-slate-200 pt-6 sm:grid-cols-2 print:hidden">
        {prev ? (
          <Link
            to={`/sirket/${prev.slug}`}
            className="group flex items-center gap-3 rounded-lg border border-slate-200/90 bg-white p-4 shadow-sm transition-colors hover:border-blue-300 hover:bg-blue-50/40"
          >
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-md border border-slate-200 bg-slate-50 text-slate-600 transition-colors group-hover:border-blue-200 group-hover:bg-white group-hover:text-blue-700">
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            </span>
            <div className="min-w-0">
              <p className="text-[11px] font-medium uppercase tracking-wider text-slate-500">
                Önceki Şirket
              </p>
              <p className="truncate text-sm font-semibold text-slate-900 group-hover:text-blue-700">
                {prev.shortName}
                <span className="ml-1.5 font-normal text-slate-500">{prev.city}</span>
              </p>
            </div>
          </Link>
        ) : (
          <div className="hidden sm:block" />
        )}

        {next ? (
          <Link
            to={`/sirket/${next.slug}`}
            className="group flex items-center justify-end gap-3 rounded-lg border border-slate-200/90 bg-white p-4 text-right shadow-sm transition-colors hover:border-blue-300 hover:bg-blue-50/40"
          >
            <div className="min-w-0">
              <p className="text-[11px] font-medium uppercase tracking-wider text-slate-500">
                Sonraki Şirket
              </p>
              <p className="truncate text-sm font-semibold text-slate-900 group-hover:text-blue-700">
                {next.shortName}
                <span className="ml-1.5 font-normal text-slate-500">{next.city}</span>
              </p>
            </div>
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-md border border-slate-200 bg-slate-50 text-slate-600 transition-colors group-hover:border-blue-200 group-hover:bg-white group-hover:text-blue-700">
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </span>
          </Link>
        ) : (
          <div className="hidden sm:block" />
        )}
      </div>
      </div>
    </div>
  );
};

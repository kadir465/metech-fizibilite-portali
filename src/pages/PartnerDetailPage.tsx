import React, { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  AlertCircle,
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Briefcase,
  CheckCircle2,
  ChevronRight,
  Compass,
  ExternalLink,
  Globe,
  ListChecks,
  MapPin,
  PackageCheck,
  Printer,
  ShieldCheck,
  Target,
} from 'lucide-react';
import {
  getAdjacentPartners,
  getPartnerBySlug,
  PARTNER_REGION_LABELS,
  PARTNER_SECTOR_LABELS,
  PARTNERS_DATA_DATE,
  PARTNERS_DISCLAIMER,
} from '../data/partners/index';
import { getProductById } from '../data/products';
import { formatProductCode } from '../utils/formatters';
import { getPartnerTheme, getProductTheme } from '../utils/theme';

const SUB_NAV_ITEMS = [
  { id: 'ozet', label: 'Özet' },
  { id: 'rolumuz', label: 'Rolümüz' },
  { id: 'kriterler', label: 'Beklenti & Kriterler' },
  { id: 'strateji', label: 'Kısıtlar & Strateji' },
  { id: 'basvuru', label: 'Başvuru Süreci' },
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

export const PartnerDetailPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const partner = slug ? getPartnerBySlug(slug) : undefined;
  const { prev, next } = slug ? getAdjacentPartners(slug) : { prev: null, next: null };
  const [activeSection, setActiveSection] = useState<SectionId>('ozet');

  useEffect(() => {
    setActiveSection('ozet');
  }, [slug]);

  useEffect(() => {
    if (!partner || typeof IntersectionObserver === 'undefined') {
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
  }, [partner]);

  if (!partner) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="rounded-lg border border-slate-200/90 bg-white p-8 text-center shadow-sm">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full border border-amber-200 bg-amber-50 text-amber-700">
            <AlertCircle className="h-6 w-6" aria-hidden="true" />
          </div>
          <h1 className="mt-4 text-xl font-bold text-slate-900">Firma Bulunamadı</h1>
          <p className="mt-2 text-sm text-slate-600">
            Aradığınız bayilik veya partnerlik profili katalogda mevcut değil veya
            bağlantı adresi değişmiş olabilir.
          </p>
          <Link
            to="/bayilikler"
            className="mt-6 inline-flex items-center gap-2 rounded-md bg-slate-900 px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-slate-800"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Bayilik &amp; Partnerlik Listesine Dön</span>
          </Link>
        </div>
      </div>
    );
  }

  const theme = getPartnerTheme(partner.sector);
  const isDomestic = partner.region === 'yurt-ici';
  const dotColor = isDomestic ? 'bg-red-600' : 'bg-blue-700';
  const pinColor = isDomestic ? 'text-red-600' : 'text-blue-700';

  return (
    <div>
      {/* Yapışık alt navigasyon */}
      <div className="border-b border-slate-200/90 bg-white/95 shadow-sm backdrop-blur-sm md:sticky md:top-16 md:z-30 print:hidden">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
          <nav
            aria-label="Partnerlik bölümleri"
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
        {/* Breadcrumb */}
        <nav
          aria-label="Sayfa konumu"
          className="flex flex-wrap items-center justify-between gap-3 print:hidden"
        >
          <div className="flex flex-wrap items-center gap-1.5 text-sm text-slate-500">
            <Link
              to="/bayilikler"
              className="inline-flex items-center gap-1.5 font-medium text-slate-700 transition-colors hover:text-blue-700"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              <span>Bayilik &amp; Partnerlik</span>
            </Link>
            <ChevronRight className="h-4 w-4 text-slate-400" aria-hidden="true" />
            <span className="font-mono tabular-nums font-medium text-slate-600">
              {partner.id.toUpperCase()}
            </span>
            <ChevronRight className="h-4 w-4 text-slate-400" aria-hidden="true" />
            <span className="font-medium text-slate-900">{partner.shortName}</span>
          </div>

          <span className="text-xs font-medium uppercase tracking-wider text-slate-500">
            Partnerlik Dosyası
          </span>
        </nav>

        <div className="space-y-10">
          {/* Blok 01 — Özet */}
          <section id="ozet" className="scroll-mt-32 break-inside-avoid space-y-5">
            <div
              className={`overflow-hidden rounded-lg border border-slate-200/90 border-t-4 ${theme.topBorder} bg-white shadow-sm`}
            >
              <div
                className={`flex flex-wrap items-center justify-between gap-2 border-b border-slate-200/80 px-5 py-2.5 sm:px-6 ${theme.headerBg}`}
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
                  <span className="inline-flex items-center gap-1 rounded border border-slate-200 bg-white px-2 py-0.5 text-[11px] font-medium leading-none text-slate-700">
                    <MapPin
                      className={`h-3 w-3 shrink-0 ${pinColor}`}
                      aria-hidden="true"
                    />
                    <span>
                      {partner.country} / {partner.city}
                    </span>
                  </span>
                </div>

                <span
                  className={`inline-flex items-center rounded border px-2 py-0.5 text-[11px] font-semibold leading-none ${theme.badge}`}
                >
                  {PARTNER_SECTOR_LABELS[partner.sector]}
                </span>
              </div>

              <div className="space-y-4 p-5 sm:p-6">
                <div>
                  <h1 className="text-2xl font-bold leading-tight tracking-tight text-slate-900 sm:text-3xl">
                    {partner.name}
                  </h1>
                  <p className={`mt-2 text-sm font-medium ${theme.accentText}`}>
                    {partner.cooperationType}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-3 print:hidden">
                  {partner.officialWebsiteUrl && (
                    <a
                      href={partner.officialWebsiteUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-md border border-slate-300 bg-white px-3.5 py-2 text-xs font-semibold text-slate-800 transition-colors hover:border-slate-400 hover:bg-slate-50"
                    >
                      <Globe className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      <span>Resmi Web Sitesi</span>
                      <ExternalLink className="h-3.5 w-3.5 shrink-0 text-slate-400" aria-hidden="true" />
                    </a>
                  )}
                  {partner.announcementSourceUrl && (
                    <a
                      href={partner.announcementSourceUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-md border border-blue-700 bg-blue-700 px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-blue-800"
                    >
                      <ArrowUpRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      <span>
                        {partner.announcementSourceLabel || 'Başvuru / Duyuru Sayfası'}
                      </span>
                    </a>
                  )}
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
              <div className="break-inside-avoid rounded-lg border border-slate-200/90 bg-white p-5 shadow-sm">
                <div className="flex items-center gap-2 border-b border-slate-100 pb-3">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md border border-blue-200 bg-blue-50 text-blue-700">
                    <Briefcase className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <h2 className="text-sm font-semibold text-slate-900">
                    Firma Ne Yapıyor?
                  </h2>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-slate-700">
                  {partner.whatTheyDo}
                </p>
              </div>

              <div className="break-inside-avoid rounded-lg border border-slate-200/90 bg-white p-5 shadow-sm">
                <div className="flex items-center gap-2 border-b border-slate-100 pb-3">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md border border-emerald-200 bg-emerald-50 text-emerald-700">
                    <Target className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <h2 className="text-sm font-semibold text-slate-900">
                    Neden Bu Arayışta?
                  </h2>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-slate-700">
                  {partner.whySeekingPartners}
                </p>
              </div>
            </div>

            {partner.relatedProductIds && partner.relatedProductIds.length > 0 && (
              <div className="break-inside-avoid rounded-lg border border-slate-200/90 bg-white p-5 shadow-sm">
                <div className="flex items-center gap-2 border-b border-slate-100 pb-3">
                  <PackageCheck className="h-4 w-4 text-blue-700" aria-hidden="true" />
                  <h2 className="text-sm font-semibold text-slate-900">
                    İlgili Ürün Katalog Sinerjisi
                  </h2>
                </div>
                <div className="mt-3 flex flex-wrap gap-2">
                  {partner.relatedProductIds.map((productId) => {
                    const product = getProductById(productId);
                    const pTheme = product ? getProductTheme(product) : null;
                    return product ? (
                      <Link
                        key={productId}
                        to={`/urun/${product.slug}`}
                        className="inline-flex items-center gap-1.5 rounded-md border border-blue-200 bg-blue-50/70 px-3 py-1.5 text-xs font-semibold text-blue-800 transition-colors hover:border-blue-600 hover:bg-blue-100/70"
                      >
                        {pTheme && (
                          <span
                            className={`h-1.5 w-1.5 shrink-0 rounded-full ${pTheme.topBorder.replace('border-t-', 'bg-')}`}
                            aria-hidden="true"
                          />
                        )}
                        <span className="font-mono tabular-nums">
                          {formatProductCode(product.id)}
                        </span>
                        <span className="max-w-[220px] truncate">{product.name}</span>
                        <ArrowUpRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      </Link>
                    ) : (
                      <span
                        key={productId}
                        className="font-mono tabular-nums inline-flex items-center rounded-md border border-slate-200 bg-slate-100 px-3 py-1.5 text-xs font-medium text-slate-600"
                      >
                        {formatProductCode(productId)} (Katalogda Bekliyor)
                      </span>
                    );
                  })}
                </div>
              </div>
            )}
          </section>

          {/* Blok 02 — Operasyonel Rolümüz */}
          <section
            id="rolumuz"
            className="scroll-mt-32 break-inside-avoid rounded-xl border-2 border-emerald-500 bg-emerald-50/40 p-4 shadow-sm ring-4 ring-emerald-500/10 sm:p-5"
          >
            <SectionHeader
              number="02"
              title="Biz Tam Olarak Ne Yapacağız? (Operasyonel Rolümüz)"
              description={partner.ourRoleAndTasks.roleCategory}
            />

            <div className="space-y-4">
              <div className="flex flex-wrap items-center gap-2">
                {[
                  {
                    active: partner.ourRoleAndTasks.workScopeFlags.manufacturesParts,
                    label: 'Parça Üretimi',
                    activeClass: 'border-amber-300 bg-amber-100 text-amber-900',
                  },
                  {
                    active:
                      partner.ourRoleAndTasks.workScopeFlags.doesAssemblyIntegration,
                    label: 'Birleştirme / Kurulum',
                    activeClass: 'border-blue-300 bg-blue-100 text-blue-900',
                  },
                  {
                    active:
                      partner.ourRoleAndTasks.workScopeFlags.doesResaleDistribution,
                    label: 'Al-Sat / Bayilik',
                    activeClass: 'border-emerald-300 bg-emerald-100 text-emerald-900',
                  },
                ].map((scope) => (
                  <span
                    key={scope.label}
                    className={`inline-flex items-center gap-1.5 rounded-md border px-3 py-1.5 text-xs font-semibold ${
                      scope.active
                        ? scope.activeClass
                        : 'border-slate-200 bg-slate-100 text-slate-400'
                    }`}
                  >
                    <CheckCircle2
                      className={`h-3.5 w-3.5 shrink-0 ${
                        scope.active ? 'opacity-100' : 'opacity-40'
                      }`}
                      aria-hidden="true"
                    />
                    <span>{scope.label}</span>
                  </span>
                ))}
              </div>

              <div className="rounded-lg border border-emerald-200 border-l-4 border-l-emerald-600 bg-white p-4 shadow-sm">
                <p className="text-[11px] font-semibold uppercase tracking-wider text-emerald-800">
                  Günlük Operasyon Özeti
                </p>
                <p className="mt-1.5 text-sm font-medium leading-relaxed text-slate-800">
                  {partner.ourRoleAndTasks.dayToDayOperation}
                </p>
              </div>

              <div className="rounded-lg border border-emerald-200 bg-white p-5 shadow-sm">
                <h3 className="border-b border-slate-100 pb-2.5 text-sm font-semibold text-slate-900">
                  Sahada / Atölyede Somut Yapacağımız İşler
                </h3>
                <ul className="mt-3.5 space-y-2.5">
                  {partner.ourRoleAndTasks.concreteDeliverables.map((item, idx) => (
                    <li
                      key={`${item}-${idx}`}
                      className="flex items-start gap-2.5 text-sm leading-relaxed text-slate-700"
                    >
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </section>

          {/* Blok 03 — Beklenti & Yeterlilik Kriterleri */}
          <section id="kriterler" className="scroll-mt-32 break-inside-avoid">
            <SectionHeader
              number="03"
              title="Beklentiler ve Yeterlilik Koşulları"
              description="Firmanın iş ortağından beklediği operasyonel yetkinlikler ve seçim kriterleri."
            />

            <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
              <div className="break-inside-avoid rounded-lg border border-slate-200/90 bg-white p-5 shadow-sm">
                <div className="flex items-center justify-between gap-2 border-b border-slate-100 pb-3">
                  <div className="flex items-center gap-2">
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md border border-blue-200 bg-blue-50 text-blue-700">
                      <ListChecks className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <h3 className="text-sm font-semibold text-slate-900">
                      Bizden Beklentileri
                    </h3>
                  </div>
                  <span className="font-mono tabular-nums rounded border border-slate-200 bg-slate-50 px-2 py-0.5 text-[11px] font-medium text-slate-600">
                    {partner.expectations.length} madde
                  </span>
                </div>
                <ul className="mt-4 space-y-2.5">
                  {partner.expectations.map((item, idx) => (
                    <li
                      key={`${item}-${idx}`}
                      className="flex items-start gap-2.5 text-sm leading-relaxed text-slate-700"
                    >
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0 text-blue-600"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="break-inside-avoid rounded-lg border border-slate-200/90 bg-white p-5 shadow-sm">
                <div className="flex items-center justify-between gap-2 border-b border-slate-100 pb-3">
                  <div className="flex items-center gap-2">
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md border border-emerald-200 bg-emerald-50 text-emerald-700">
                      <ShieldCheck className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <h3 className="text-sm font-semibold text-slate-900">
                      Yeterlilik Koşulları
                    </h3>
                  </div>
                  <span className="font-mono tabular-nums rounded border border-slate-200 bg-slate-50 px-2 py-0.5 text-[11px] font-medium text-slate-600">
                    {partner.qualificationCriteria.length} koşul
                  </span>
                </div>
                <ul className="mt-4 space-y-2.5">
                  {partner.qualificationCriteria.map((item, idx) => (
                    <li
                      key={`${item}-${idx}`}
                      className="flex items-start gap-2.5 text-sm leading-relaxed text-slate-700"
                    >
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </section>

          {/* Blok 03 — Kısıtlar & Strateji */}
          <section id="strateji" className="scroll-mt-32 break-inside-avoid">
            <SectionHeader
              number="04"
              title="Kısıtlar, Riskler ve Giriş Stratejisi"
              description="Dikkat edilmesi gereken başlıklar ve ortaklık/bayilik kurma özeti."
            />

            <div className="space-y-4">
              <div className="break-inside-avoid rounded-lg border border-amber-200 bg-amber-50 p-5 shadow-sm">
                <div className="flex items-center justify-between gap-2 border-b border-amber-200/80 pb-3">
                  <div className="flex items-center gap-2">
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md border border-amber-300 bg-amber-100 text-amber-800">
                      <AlertTriangle className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <h3 className="text-sm font-semibold text-amber-950">
                      Kısıtlar ve Dikkat Edilmesi Gerekenler
                    </h3>
                  </div>
                  <span className="font-mono tabular-nums rounded border border-amber-300 bg-white/80 px-2 py-0.5 text-[11px] font-medium text-amber-800">
                    {partner.constraintsAndRisks.length} madde
                  </span>
                </div>
                <ul className="mt-4 space-y-2.5">
                  {partner.constraintsAndRisks.map((risk, idx) => (
                    <li
                      key={`${risk}-${idx}`}
                      className="flex items-start gap-2.5 text-sm leading-relaxed text-amber-950"
                    >
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-amber-600" />
                      <span>{risk}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="break-inside-avoid rounded-lg border border-slate-200/90 border-l-4 border-l-slate-900 bg-white p-5 shadow-sm">
                <div className="flex items-center gap-2">
                  <Compass className="h-4 w-4 shrink-0 text-slate-700" aria-hidden="true" />
                  <h3 className="text-sm font-semibold text-slate-900">
                    Nasıl Ortak / Bayi Olabiliriz?
                  </h3>
                </div>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-700">
                  {partner.howToPartnerSummary}
                </p>
              </div>
            </div>
          </section>

          {/* Blok 04 — Başvuru Süreci */}
          <section id="basvuru" className="scroll-mt-32">
            <SectionHeader
              number="05"
              title="Adım Adım Başvuru Süreci"
              description="İlk temastan resmi partnerlik / bayilik onayına kadar izlenecek adımlar."
            />

            <div className="rounded-lg border border-slate-200/90 bg-white p-5 shadow-sm sm:p-6">
              <ol className="relative space-y-5 before:absolute before:bottom-3 before:left-[15px] before:top-3 before:w-px before:bg-slate-200">
                {partner.applicationSteps.map((step, index) => (
                  <li
                    key={`${step.stepNumber}-${index}`}
                    className="break-inside-avoid relative pl-10"
                  >
                    <span className="font-mono tabular-nums absolute left-0 top-1 flex h-8 w-8 items-center justify-center rounded-full border-2 border-white bg-slate-900 text-xs font-bold text-white ring-1 ring-slate-300">
                      {step.stepNumber}
                    </span>
                    <div className="rounded-md border border-slate-200 bg-slate-50/70 p-4">
                      <h4 className="text-sm font-semibold text-slate-900">
                        {step.title}
                      </h4>
                      <p className="mt-2 text-sm leading-relaxed text-slate-700">
                        {step.details}
                      </p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </section>
        </div>

        {/* Önceki / Sonraki Firma */}
        <div className="grid grid-cols-1 gap-4 border-t border-slate-200 pt-6 sm:grid-cols-2 print:hidden">
          {prev ? (
            <Link
              to={`/bayilik/${prev.slug}`}
              className="group flex items-center gap-3 rounded-lg border border-slate-200/90 bg-white p-4 shadow-sm transition-colors hover:border-blue-300 hover:bg-blue-50/40"
            >
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-md border border-slate-200 bg-slate-50 text-slate-600 transition-colors group-hover:border-blue-200 group-hover:bg-white group-hover:text-blue-700">
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              </span>
              <div className="min-w-0">
                <p className="text-[11px] font-medium uppercase tracking-wider text-slate-500">
                  Önceki Firma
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
              to={`/bayilik/${next.slug}`}
              className="group flex items-center justify-end gap-3 rounded-lg border border-slate-200/90 bg-white p-4 text-right shadow-sm transition-colors hover:border-blue-300 hover:bg-blue-50/40"
            >
              <div className="min-w-0">
                <p className="text-[11px] font-medium uppercase tracking-wider text-slate-500">
                  Sonraki Firma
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

        <p className="border-t border-slate-200/80 pt-4 text-xs leading-relaxed text-slate-500">
          Veri tarihi: <span className="font-mono tabular-nums font-medium text-slate-700">{PARTNERS_DATA_DATE}</span> — {PARTNERS_DISCLAIMER}
        </p>
      </div>
    </div>
  );
};

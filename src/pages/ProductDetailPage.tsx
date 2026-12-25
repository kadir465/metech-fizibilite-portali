import React, { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  ChevronRight,
  Printer,
  Target,
  Wrench,
} from 'lucide-react';
import { getAdjacentProducts, getProductBySlug } from '../data/products';
import { formatProductCode } from '../utils/formatters';
import { ProductHero } from '../components/detail/ProductHero';
import { ProductionProfile } from '../components/detail/ProductionProfile';
import { FinancialTable } from '../components/detail/FinancialTable';
import { SerialCostBreakdown } from '../components/SerialCostBreakdown';
import { MarketMap } from '../components/detail/MarketMap';
import { RoadmapSection } from '../components/detail/RoadmapSection';

const BASE_SUB_NAV_ITEMS = [
  { id: 'ozet', label: 'Özet' },
  { id: 'pazar', label: 'Pazar' },
  { id: 'makine-parkuru', label: 'Makine Parkuru' },
  { id: 'finans', label: 'Finans' },
  { id: 'kurulum-opex', label: 'Kurulum & OPEX' },
  { id: 'musteriler', label: 'Müşteriler' },
  { id: 'yol-haritasi', label: 'Yol Haritası' },
] as const;

type SectionId = (typeof BASE_SUB_NAV_ITEMS)[number]['id'];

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

export const ProductDetailPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const product = slug ? getProductBySlug(slug) : undefined;
  const { prev, next } = slug ? getAdjacentProducts(slug) : { prev: null, next: null };
  const [activeSection, setActiveSection] = useState<SectionId>('ozet');
  const hasSerialCosts = Boolean(product?.serialProductionCosts);
  const subNavItems = hasSerialCosts
    ? BASE_SUB_NAV_ITEMS
    : BASE_SUB_NAV_ITEMS.filter((item) => item.id !== 'kurulum-opex');

  useEffect(() => {
    setActiveSection('ozet');
  }, [slug]);

  useEffect(() => {
    if (!product || typeof IntersectionObserver === 'undefined') {
      return;
    }

    const elements = subNavItems
      .map((item) => document.getElementById(item.id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible.length > 0) {
          const matchedId = visible[0].target.id as SectionId;
          setActiveSection(matchedId);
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
  }, [product, hasSerialCosts]);

  if (!product) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="rounded-lg border border-slate-200/90 bg-white p-8 text-center shadow-sm">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full border border-amber-200 bg-amber-50 text-amber-700">
            <AlertCircle className="h-6 w-6" aria-hidden="true" />
          </div>
          <h1 className="mt-4 text-xl font-bold text-slate-900">Ürün Bulunamadı</h1>
          <p className="mt-2 text-sm text-slate-600">
            Aradığınız fizibilite dosyası katalogda mevcut değil veya bağlantı adresi
            değişmiş olabilir.
          </p>
          <Link
            to="/"
            className="mt-6 inline-flex items-center gap-2 rounded-md bg-slate-900 px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-slate-800"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Ürün Kataloğuna Dön</span>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div>
      {/* Yapışık alt navigasyon */}
      <div className="border-b border-slate-200/90 bg-white/95 shadow-sm backdrop-blur-sm md:sticky md:top-16 md:z-30 print:hidden">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
          <nav
            aria-label="Fizibilite bölümleri"
            className="flex min-w-0 flex-1 items-center gap-1 overflow-x-auto py-2"
          >
            {subNavItems.map((item) => {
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
        <nav
          aria-label="Sayfa konumu"
          className="flex flex-wrap items-center justify-between gap-3 print:hidden"
        >
          <div className="flex flex-wrap items-center gap-1.5 text-sm text-slate-500">
            <Link
              to="/"
              className="inline-flex items-center gap-1.5 font-medium text-slate-700 transition-colors hover:text-blue-700"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              <span>Ürün Kataloğu</span>
            </Link>
            <ChevronRight className="h-4 w-4 text-slate-400" aria-hidden="true" />
            <span className="font-mono tabular-nums font-medium text-slate-600">
              {formatProductCode(product.id)}
            </span>
            <ChevronRight className="h-4 w-4 text-slate-400" aria-hidden="true" />
            <span className="max-w-[260px] truncate font-medium text-slate-900 sm:max-w-md">
              {product.name}
            </span>
          </div>

          <span className="text-xs font-medium uppercase tracking-wider text-slate-500">
            Yatırım Fizibilite Dosyası
          </span>
        </nav>

        <div className="space-y-10">
          <section id="ozet" className="scroll-mt-32 break-inside-avoid">
            <SectionHeader
              number="01"
              title="Üst Özet ve Temel Finansal Göstergeler"
              description="Ürün kimliği, gelir modeli ve ön fizibilite KPI aralığı."
            />
            <ProductHero product={product} />
          </section>

          <section id="pazar" className="scroll-mt-32 break-inside-avoid">
            <SectionHeader
              number="02"
              title='Ürün Tanımı ve Pazar Gerekçesi ("Neden Bu Ürün?")'
              description="Bileşenin teknik görevi, platform kullanımı ve tedarik darboğazı analizi."
            />
            <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
              <div className="break-inside-avoid rounded-lg border border-slate-200/90 bg-white p-5 shadow-sm">
                <div className="flex items-center gap-2 border-b border-slate-100 pb-3">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md border border-blue-200 bg-blue-50 text-blue-700">
                    <Wrench className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <h3 className="text-sm font-semibold text-slate-900">
                    Teknik Görev ve Kullanım Alanları
                  </h3>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-slate-700">
                  {product.technicalRole}
                </p>
              </div>

              <div className="break-inside-avoid rounded-lg border border-slate-200/90 bg-white p-5 shadow-sm">
                <div className="flex items-center gap-2 border-b border-slate-100 pb-3">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md border border-emerald-200 bg-emerald-50 text-emerald-700">
                    <Target className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <h3 className="text-sm font-semibold text-slate-900">
                    Neden Bu Ürün? — Pazar ve Arz Açığı
                  </h3>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-slate-700">
                  {product.whyThisProduct}
                </p>
              </div>
            </div>
          </section>

          <section id="makine-parkuru" className="scroll-mt-32 break-inside-avoid">
            <SectionHeader
              number="03"
              title="Üretim Profili ve Makine Parkuru"
              description="Temel makine parkuru, ekipmanlar ve sıralı üretim akışı."
            />
            <ProductionProfile product={product} />
          </section>

          <section id="finans" className="scroll-mt-32 break-inside-avoid">
            <SectionHeader
              number="04"
              title="Seri Üretim Maliyet, Adet ve Kârlılık Senaryosu"
              description="Ölçek bazlı aylık üretim, birim maliyet, satış fiyatı ve brüt kâr projeksiyonu."
            />
            <FinancialTable product={product} />
          </section>

          {product.serialProductionCosts && (
            <section
              id="kurulum-opex"
              className="scroll-mt-32 rounded-xl border-2 border-emerald-500 bg-emerald-50/40 p-4 shadow-sm ring-4 ring-emerald-500/10 sm:p-5"
            >
              <SectionHeader
                number="05"
                title="Seri Üretim İçin Olası Maliyetler (Kurulum + Aylık İşletme)"
                description="Tek seferlik CAPEX, aylık sabit OPEX, 6 aylık dönen sermaye ve başabaş kırılımı."
              />
              <SerialCostBreakdown costs={product.serialProductionCosts} />
            </section>
          )}

          <section id="musteriler" className="scroll-mt-32 break-inside-avoid">
            <SectionHeader
              number={hasSerialCosts ? '06' : '05'}
              title="Hedef Müşteriler ve Rekabet Haritası (TR + Global)"
              description="Yerli ana yükleniciler, ihracat fırsatları ve farklılaşma stratejisi."
            />
            <MarketMap product={product} />
          </section>

          <section id="yol-haritasi" className="scroll-mt-32">
            <SectionHeader
              number={hasSerialCosts ? '07' : '06'}
              title="Sertifikasyon, Riskler ve Kurulum Yol Haritası"
              description="Kalite ve güvenlik gereksinimleri, temel risk başlıkları ve faz planı."
            />
            <RoadmapSection product={product} />
          </section>
        </div>

        <div className="grid grid-cols-1 gap-4 border-t border-slate-200 pt-6 sm:grid-cols-2 print:hidden">
          {prev ? (
            <Link
              to={`/urun/${prev.slug}`}
              className="group flex items-center gap-3 rounded-lg border border-slate-200/90 bg-white p-4 shadow-sm transition-colors hover:border-blue-300 hover:bg-blue-50/40"
            >
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-md border border-slate-200 bg-slate-50 text-slate-600 transition-colors group-hover:border-blue-200 group-hover:bg-white group-hover:text-blue-700">
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              </span>
              <div className="min-w-0">
                <p className="text-[11px] font-medium uppercase tracking-wider text-slate-500">
                  Önceki Ürün
                </p>
                <p className="truncate text-sm font-semibold text-slate-900 group-hover:text-blue-700">
                  <span className="font-mono tabular-nums mr-1.5 text-slate-500">
                    {formatProductCode(prev.id)}
                  </span>
                  {prev.name}
                </p>
              </div>
            </Link>
          ) : (
            <div className="hidden sm:block" />
          )}

          {next ? (
            <Link
              to={`/urun/${next.slug}`}
              className="group flex items-center justify-end gap-3 rounded-lg border border-slate-200/90 bg-white p-4 text-right shadow-sm transition-colors hover:border-blue-300 hover:bg-blue-50/40"
            >
              <div className="min-w-0">
                <p className="text-[11px] font-medium uppercase tracking-wider text-slate-500">
                  Sonraki Ürün
                </p>
                <p className="truncate text-sm font-semibold text-slate-900 group-hover:text-blue-700">
                  <span className="font-mono tabular-nums mr-1.5 text-slate-500">
                    {formatProductCode(next.id)}
                  </span>
                  {next.name}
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
          Ön Fizibilite Notu: Bu sayfadaki tüm maliyet, fiyat, kapasite ve geri dönüş değerleri makine proforma teklifi öncesi ön fizibilite tahmin bandıdır; nihai yatırım kararı öncesi güncel tekliflerle doğrulanmalıdır.
        </p>
      </div>
    </div>
  );
};

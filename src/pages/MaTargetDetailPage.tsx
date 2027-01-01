import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  AlertCircle,
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Briefcase,
  Check,
  CheckSquare,
  ChevronDown,
  ChevronRight,
  Compass,
  Copy,
  ExternalLink,
  Factory,
  FileText,
  Landmark,
  Layers,
  MapPin,
  Printer,
  Scale,
  ShieldAlert,
  ShieldCheck,
  Square,
  TrendingUp,
  Wallet,
} from 'lucide-react';
import type { MaRegion } from '../types/ma';
import {
  getAdjacentMaTargets,
  getLegalChecklistForRegion,
  getMaTargetBySlug,
  getRegionalAlternatives,
  MA_META,
  MA_PRIORITY_LABELS,
  MA_REGION_LABELS,
  MA_REGULATORY_REGIME_LABELS,
  MA_SECTOR_LABELS,
} from '../data/ma/index';
import { getMaPriorityTheme } from '../utils/theme';
import {
  getTargetTrackState,
  MA_STATUS_META,
  MA_STATUS_OPTIONS,
  toggleTargetRiskChecked,
  updateTargetTrackState,
  type MaTargetStatus,
  type MaTargetTrackState,
} from '../utils/maTracker';

const SUB_NAV_ITEMS = [
  { id: 'ozet', label: 'Özet' },
  { id: 'sirket-musteri', label: 'Profil' },
  { id: 'potansiyel-urunler', label: 'Potansiyel' },
  { id: 'satis-teklif', label: 'Teklif' },
  { id: 'riskler', label: 'Riskler' },
  { id: 'mevzuat', label: 'Mevzuat' },
  { id: 'erisim', label: 'Erişim' },
] as const;

const LEGAL_SHORT_LABELS: Record<string, string> = {
  'HISSE-DEVRI': 'Hisse Devri',
  'TGB-5202': '5202 TGB',
  'MSB-5201': '5201 MSB ÜİB',
  'AS9100-EN9100': 'AS9100',
  'EYDEP-AVL': 'EYDEP',
  'AB-FDI': 'AB/BK FDI',
  'US-CFIUS-ITAR': 'CFIUS / ITAR / CGP',
};

type SectionId = (typeof SUB_NAV_ITEMS)[number]['id'];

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

function findFirstNoteBoundary(raw: string): number {
  const bracketIdx = raw.indexOf('[');
  let parenIdx = -1;

  for (let i = 0; i < raw.length; i++) {
    if (raw[i] === '(') {
      let depth = 1;
      let j = i + 1;
      while (j < raw.length && depth > 0) {
        if (raw[j] === '(') depth += 1;
        else if (raw[j] === ')') depth -= 1;
        j += 1;
      }
      const nextChar = raw[j];
      if (nextChar !== ':' && i > 0) {
        parenIdx = i;
        break;
      }
      i = j - 1;
    }
  }

  if (bracketIdx > 0 && (parenIdx === -1 || bracketIdx < parenIdx)) {
    return bracketIdx;
  }
  return parenIdx;
}

function stripOuterParens(text: string): string {
  const trimmed = text.trim();
  if (trimmed.length < 2 || trimmed[0] !== '(' || trimmed[trimmed.length - 1] !== ')') {
    return trimmed;
  }
  let depth = 0;
  for (let i = 0; i < trimmed.length; i++) {
    if (trimmed[i] === '(') depth += 1;
    else if (trimmed[i] === ')') depth -= 1;
    if (depth === 0 && i < trimmed.length - 1) {
      return trimmed;
    }
  }
  return trimmed.slice(1, -1).trim();
}

function splitKpiMetric(raw: string): { main: string; detail: string | null } {
  const value = raw.trim();
  const boundary = findFirstNoteBoundary(value);
  if (boundary > 0) {
    const main = value.slice(0, boundary).trim();
    const detailRaw = value.slice(boundary).trim();
    if (main.length > 0 && detailRaw.length > 0) {
      return { main, detail: stripOuterParens(detailRaw) };
    }
  }

  const pipeIdx = value.indexOf(' | ');
  if (pipeIdx > 0) {
    return {
      main: value.slice(0, pipeIdx).trim(),
      detail: value.slice(pipeIdx + 3).trim(),
    };
  }

  return { main: value, detail: null };
}

function extractPhoneNumber(text: string): string | null {
  const match = text.match(/\+\d[\d\s-]{6,}\d/);
  return match ? match[0].trim() : null;
}

function parseAccessSteps(accessProcess: string): string[] {
  const parts = accessProcess
    .split(/\s*(?:->|→)\s*/)
    .map((part) => part.trim())
    .filter((part) => part.length > 0)
    .map((part) =>
      /^nda\.?$/i.test(part)
        ? 'Karşılıklı gizlilik sözleşmesi (NDA) imzala'
        : part
    );
  return parts.length > 0 ? parts : [accessProcess.trim()];
}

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

export const MaTargetDetailPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const target = slug ? getMaTargetBySlug(slug) : undefined;
  const { prev, next } = slug
    ? getAdjacentMaTargets(slug)
    : { prev: null, next: null };

  const [activeSection, setActiveSection] = useState<SectionId>('ozet');
  const [trackState, setTrackState] = useState<MaTargetTrackState>(() =>
    target ? getTargetTrackState(target.id) : { status: 'incelenmedi', checkedRisks: [], note: '' }
  );
  const [copiedValue, setCopiedValue] = useState<boolean>(false);
  const [isLegalOpen, setIsLegalOpen] = useState<boolean>(false);
  const copyTimerRef = useRef<number | null>(null);

  useEffect(() => {
    setActiveSection('ozet');
    setCopiedValue(false);
    setIsLegalOpen(false);
    if (target) {
      setTrackState(getTargetTrackState(target.id));
    }
  }, [slug, target?.id]);

  useEffect(() => {
    return () => {
      if (copyTimerRef.current !== null) {
        window.clearTimeout(copyTimerRef.current);
      }
    };
  }, []);

  useEffect(() => {
    if (!target || typeof IntersectionObserver === 'undefined') {
      return;
    }

    const elements = SUB_NAV_ITEMS.map((item) =>
      document.getElementById(item.id)
    ).filter((el): el is HTMLElement => el !== null);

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
  }, [target]);

  const legalItems = useMemo(
    () => (target ? getLegalChecklistForRegion(target.region) : []),
    [target]
  );

  const regionalAlternatives = useMemo(
    () => (target ? getRegionalAlternatives(target, 4) : []),
    [target]
  );

  if (!target) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="rounded-lg border border-slate-200/90 bg-white p-8 text-center shadow-sm">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full border border-amber-200 bg-amber-50 text-amber-700">
            <AlertCircle className="h-6 w-6" aria-hidden="true" />
          </div>
          <h1 className="mt-4 text-xl font-bold text-slate-900">
            Satın Alma Hedefi Bulunamadı
          </h1>
          <p className="mt-2 text-sm text-slate-600">
            Aradığınız M&amp;A hedef dosyası listede mevcut değil veya bağlantı adresi
            değişmiş olabilir.
          </p>
          <Link
            to="/satin-alma"
            className="mt-6 inline-flex items-center gap-2 rounded-md bg-slate-900 px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-slate-800"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Satın Alma Listesine Dön</span>
          </Link>
        </div>
      </div>
    );
  }

  const theme = getMaPriorityTheme(target.priorityTier);
  const dotClass = REGION_DOT_CLASSES[target.region];
  const pinClass = REGION_PIN_CLASSES[target.region];
  const statusMeta = MA_STATUS_META[trackState.status];

  const dealTypeParts = splitKpiMetric(target.dealType);
  const askingPriceParts = splitKpiMetric(target.askingPrice);
  const revenueParts = splitKpiMetric(target.annualRevenue);
  const ebitdaParts = splitKpiMetric(target.ebitdaOrProfit);

  const phoneNumber = extractPhoneNumber(target.contactAndAccess.directContact);
  const copyTargetValue = phoneNumber ?? target.contactAndAccess.referenceId;
  const copyLabel = phoneNumber ? 'Telefonu Kopyala' : 'Ref Kodunu Kopyala';
  const accessSteps = parseAccessSteps(target.contactAndAccess.accessProcess);

  const checkedCount = target.keyRisks.reduce(
    (sum, _, idx) => sum + (trackState.checkedRisks.includes(idx) ? 1 : 0),
    0
  );

  const handleStatusChange = (nextStatus: MaTargetStatus) => {
    setTrackState(updateTargetTrackState(target.id, { status: nextStatus }));
  };

  const handleToggleRisk = (index: number) => {
    setTrackState(toggleTargetRiskChecked(target.id, index));
  };

  const handleNoteChange = (nextNote: string) => {
    setTrackState(updateTargetTrackState(target.id, { note: nextNote }));
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(copyTargetValue);
    } catch {
      const temp = document.createElement('textarea');
      temp.value = copyTargetValue;
      temp.style.position = 'fixed';
      temp.style.opacity = '0';
      document.body.appendChild(temp);
      temp.select();
      document.execCommand('copy');
      document.body.removeChild(temp);
    }
    setCopiedValue(true);
    if (copyTimerRef.current !== null) {
      window.clearTimeout(copyTimerRef.current);
    }
    copyTimerRef.current = window.setTimeout(() => {
      setCopiedValue(false);
    }, 2000);
  };

  const kpiCards = [
    {
      label: 'İşlem Tipi',
      main: dealTypeParts.main,
      detail: dealTypeParts.detail
        ? `${dealTypeParts.detail} · %100: ${target.implied100PctValuationUsd}`
        : `%100 ima edilen: ${target.implied100PctValuationUsd}`,
      Icon: Briefcase,
      iconBg: 'bg-slate-100 text-slate-700',
      valueClass: 'text-slate-900',
    },
    {
      label: 'İstenen Bedel',
      main: askingPriceParts.main,
      detail:
        askingPriceParts.detail ??
        (target.priceCapCompliant
          ? '$70M tavan kriterine uyumlu'
          : 'Tavan kontrolü gerekli'),
      Icon: Wallet,
      iconBg: 'bg-emerald-50 text-emerald-700',
      valueClass: 'text-emerald-700',
    },
    {
      label: 'Yıllık Ciro',
      main: revenueParts.main,
      detail: revenueParts.detail ?? 'İlan / beyan edilen ciro bandı',
      Icon: TrendingUp,
      iconBg: 'bg-blue-50 text-blue-700',
      valueClass: 'text-slate-900',
    },
    {
      label: 'FAVÖK / Kârlılık',
      main: ebitdaParts.main,
      detail: ebitdaParts.detail ?? 'NDA sonrası veri odasında teyit',
      Icon: Landmark,
      iconBg: 'bg-amber-50 text-amber-700',
      valueClass: 'text-slate-900',
    },
  ];

  const stepperGridClass =
    accessSteps.length === 1
      ? 'grid-cols-1'
      : accessSteps.length === 2
        ? 'grid-cols-1 md:grid-cols-2'
        : 'grid-cols-1 md:grid-cols-3';

  return (
    <div>
      {/* Yapışık alt navigasyon + Süreç Durumu + Yazdır */}
      <div className="border-b border-slate-200/90 bg-white/95 shadow-sm backdrop-blur-sm md:sticky md:top-16 md:z-30 print:hidden">
        <div className="mx-auto flex max-w-7xl flex-col gap-2 px-4 py-2 sm:px-6 lg:flex-row lg:items-center lg:justify-between lg:gap-3 lg:px-8 lg:py-0">
          <nav
            aria-label="Satın alma dosyası bölümleri"
            className="no-scrollbar flex min-w-0 flex-1 items-center gap-1 overflow-x-auto py-0 lg:py-2"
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

          <div className="flex shrink-0 items-center justify-end gap-2">
            <div className="inline-flex items-center gap-1.5">
              <span
                className={`h-2 w-2 shrink-0 rounded-full ${statusMeta.dot}`}
                aria-hidden="true"
              />
              <label htmlFor="ma-status-select" className="sr-only">
                Süreç Durumu
              </label>
              <select
                id="ma-status-select"
                value={trackState.status}
                onChange={(e) => handleStatusChange(e.target.value as MaTargetStatus)}
                className={`h-8 rounded-md border px-2.5 text-xs font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-blue-600/20 ${statusMeta.selectClass}`}
              >
                {MA_STATUS_OPTIONS.map((option) => (
                  <option key={option} value={option}>
                    Durum: {MA_STATUS_META[option].label}
                  </option>
                ))}
              </select>
            </div>

            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex h-8 shrink-0 items-center gap-1.5 rounded-md border border-slate-300 bg-white px-3 text-xs font-medium text-slate-800 transition-colors hover:bg-slate-50"
            >
              <Printer className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span className="hidden sm:inline">PDF / Yazdır</span>
              <span className="sm:hidden">Yazdır</span>
            </button>
          </div>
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
              to="/satin-alma"
              className="inline-flex items-center gap-1.5 font-medium text-slate-700 transition-colors hover:text-blue-700"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              <span>Satın Alma (M&amp;A)</span>
            </Link>
            <ChevronRight className="h-4 w-4 text-slate-400" aria-hidden="true" />
            <span className="font-mono tabular-nums font-medium text-slate-600">
              {target.id.toUpperCase()}
            </span>
            <ChevronRight className="h-4 w-4 text-slate-400" aria-hidden="true" />
            <span className="max-w-[260px] truncate font-medium text-slate-900 sm:max-w-md">
              {target.title}
            </span>
          </div>

          <span className="text-xs font-medium uppercase tracking-wider text-slate-500">
            Yatırım İnceleme Dosyası
          </span>
        </nav>

        {/* Üst Özet, Karar Özeti, KPI & Meta Şeridi */}
        <section id="ozet" className="scroll-mt-32 break-inside-avoid space-y-4">
          <div
            className={`overflow-hidden rounded-lg border border-slate-200/90 border-t-4 ${theme.topBorder} bg-white shadow-sm`}
          >
            <div
              className={`flex flex-wrap items-center justify-between gap-2 border-b border-slate-200/80 px-5 py-2.5 sm:px-6 ${theme.headerBg}`}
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
                <span className="inline-flex items-center gap-1 rounded border border-slate-200 bg-white px-2 py-0.5 text-[11px] font-medium leading-none text-slate-700">
                  <MapPin className={`h-3 w-3 shrink-0 ${pinClass}`} aria-hidden="true" />
                  <span>
                    {target.country} / {target.city}
                  </span>
                </span>
                <span
                  className={`inline-flex items-center rounded border px-2 py-0.5 text-[11px] font-semibold leading-none ${theme.badge}`}
                >
                  {MA_PRIORITY_LABELS[target.priorityTier]}
                </span>
                <span className="inline-flex items-center rounded border border-slate-200 bg-white px-2 py-0.5 text-[11px] font-medium leading-none text-slate-700">
                  {MA_SECTOR_LABELS[target.sector]}
                </span>
              </div>

              {trackState.status !== 'incelenmedi' && (
                <span
                  className={`inline-flex items-center gap-1.5 rounded border px-2.5 py-0.5 text-[11px] font-semibold leading-none ${statusMeta.badge}`}
                >
                  <span
                    className={`h-1.5 w-1.5 shrink-0 rounded-full ${statusMeta.dot}`}
                    aria-hidden="true"
                  />
                  <span>{statusMeta.label}</span>
                </span>
              )}
            </div>

            <div className="grid grid-cols-1 gap-5 p-5 sm:p-6 lg:grid-cols-12 lg:items-start">
              {/* Sol: Başlık & Dış Bağlantı */}
              <div className="space-y-4 lg:col-span-8">
                <div>
                  <h1 className="text-2xl font-bold leading-tight tracking-tight text-slate-900 sm:text-3xl">
                    {target.title}
                  </h1>
                  <p className="mt-1.5 text-sm italic text-slate-500">
                    Orijinal ilan: {target.originalListingTitle}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-2 pt-1 print:hidden">
                  <a
                    href={target.contactAndAccess.listingUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-md bg-slate-900 px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-blue-700"
                  >
                    <span>Orijinal İlanı Aç</span>
                    <ExternalLink className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  </a>
                  {target.contactAndAccess.secondaryUrl && (
                    <a
                      href={target.contactAndAccess.secondaryUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-md border border-slate-300 bg-white px-3 py-2 text-xs font-semibold text-slate-700 transition-colors hover:border-blue-600 hover:text-blue-700"
                    >
                      <span>İkincil Kaynak</span>
                      <ExternalLink className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    </a>
                  )}
                </div>
              </div>

              {/* Sağ: Karar Özeti Kutusu */}
              <aside className="rounded-md border border-slate-800 bg-slate-900 p-4 text-white lg:col-span-4">
                <p className="border-b border-slate-700/80 pb-2 text-[11px] font-semibold uppercase tracking-wider text-slate-300">
                  Karar Özeti
                </p>
                <dl className="mt-2.5 divide-y divide-slate-800 text-xs">
                  <div className="flex items-center justify-between gap-2 py-2 first:pt-0">
                    <dt className="text-slate-400">Öncelik</dt>
                    <dd className="font-mono tabular-nums font-semibold text-white">
                      {MA_PRIORITY_LABELS[target.priorityTier]}
                    </dd>
                  </div>
                  <div className="flex items-center justify-between gap-2 py-2">
                    <dt className="text-slate-400">Sertifika Teyidi</dt>
                    <dd
                      className={`text-right font-semibold ${
                        target.hasVerifiedDefenseOrAeroCert
                          ? 'text-emerald-400'
                          : 'text-amber-300'
                      }`}
                    >
                      {target.hasVerifiedDefenseOrAeroCert
                        ? 'Teyitli Savunma/Havacılık'
                        : 'NDA Sonrası Doğrulanmalı'}
                    </dd>
                  </div>
                  <div className="flex items-center justify-between gap-2 py-2">
                    <dt className="text-slate-400">Fiyat Tavanı</dt>
                    <dd className="font-mono tabular-nums text-right font-semibold text-emerald-400">
                      {target.priceCapCompliant
                        ? '$70M Altı Uyumlu'
                        : 'Tavan Kontrolü'}
                    </dd>
                  </div>
                  <div className="flex items-center justify-between gap-2 py-2 last:pb-0">
                    <dt className="text-slate-400">Mevzuat Rejimi</dt>
                    <dd className="font-mono text-right font-medium text-slate-100">
                      {MA_REGULATORY_REGIME_LABELS[target.region]}
                    </dd>
                  </div>
                </dl>
              </aside>
            </div>
          </div>

          {/* 4'lü Sıkılaştırılmış KPI Şeridi */}
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {kpiCards.map(({ label, main, detail, Icon, iconBg, valueClass }) => (
              <div
                key={label}
                className="break-inside-avoid flex flex-col justify-between rounded-lg border border-slate-200/90 bg-white p-4 shadow-sm"
              >
                <div className="flex items-start justify-between gap-2">
                  <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                    {label}
                  </span>
                  <span
                    className={`flex h-7 w-7 shrink-0 items-center justify-center rounded ${iconBg}`}
                  >
                    <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                </div>
                <div className="mt-2.5">
                  <p
                    className={`font-mono tabular-nums text-sm font-bold leading-snug xl:text-[15px] ${valueClass}`}
                  >
                    {main}
                  </p>
                  {detail && (
                    <p className="mt-1 text-xs leading-snug text-slate-500">
                      {detail}
                    </p>
                  )}
                </div>
              </div>
            ))}
          </div>

          {/* Tek Satırlık 4 Kolonlu Operasyonel Meta Şeridi */}
          <div className="grid grid-cols-2 divide-y divide-slate-200 rounded-lg border border-slate-200/90 bg-white shadow-sm lg:grid-cols-4 lg:divide-x lg:divide-y-0">
            <div className="px-4 py-3">
              <span className="block text-[10px] font-semibold uppercase tracking-wider text-slate-500">
                Çalışan Sayısı
              </span>
              <span className="font-mono tabular-nums mt-0.5 block truncate text-xs font-semibold text-slate-900 sm:text-[13px]">
                {target.employeeCount}
              </span>
            </div>
            <div className="px-4 py-3">
              <span className="block text-[10px] font-semibold uppercase tracking-wider text-slate-500">
                Kuruluş Yaşı
              </span>
              <span className="font-mono tabular-nums mt-0.5 block truncate text-xs font-semibold text-slate-900 sm:text-[13px]">
                {target.companyAge}
              </span>
            </div>
            <div className="px-4 py-3">
              <span className="block text-[10px] font-semibold uppercase tracking-wider text-slate-500">
                Kaynak Platform
              </span>
              <span className="mt-0.5 block truncate text-xs font-semibold text-slate-900 sm:text-[13px]">
                {target.contactAndAccess.platform}
              </span>
            </div>
            <div className="px-4 py-3">
              <span className="block text-[10px] font-semibold uppercase tracking-wider text-slate-500">
                İlan Ref / Tarih
              </span>
              <span className="font-mono tabular-nums mt-0.5 block truncate text-xs font-semibold text-slate-900 sm:text-[13px]">
                {target.contactAndAccess.referenceId} · {target.contactAndAccess.listingDate}
              </span>
            </div>
          </div>
        </section>

        <div className="space-y-10">
          {/* Blok 01 — Şirket, Sertifikalar & Mevcut Ürün Portföyü */}
          <section id="sirket-musteri" className="scroll-mt-32 break-inside-avoid">
            <SectionHeader
              number="01"
              title="Şirket Profili, Sertifikalar ve Mevcut Ürün Portföyü"
              description="Operasyonel yapı, mevcut üretim portföyü, müşteri ağı ve sertifikalar."
            />
            <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
              <div className="rounded-lg border border-slate-200/90 bg-white p-5 shadow-sm">
                <div className="flex items-center gap-2 border-b border-slate-100 pb-3">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md border border-blue-200 bg-blue-50 text-blue-700">
                    <Factory className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <h3 className="text-sm font-semibold text-slate-900">
                    Şirket &amp; Makine Parkuru Özeti
                  </h3>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-slate-700">
                  {target.summary}
                </p>

                {target.currentProducts.length > 0 && (
                  <div className="mt-4 border-t border-slate-100 pt-3.5">
                    <h4 className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                      Mevcut Ürettiği Ürünler
                    </h4>
                    <ul className="mt-2.5 space-y-1.5">
                      {target.currentProducts.map((productName, index) => (
                        <li
                          key={`${productName.slice(0, 20)}-${index}`}
                          className="flex items-start gap-2 text-xs leading-relaxed text-slate-700 sm:text-[13px]"
                        >
                          <span
                            className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-blue-600"
                            aria-hidden="true"
                          />
                          <span>{productName}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>

              <div className="rounded-lg border border-slate-200/90 bg-white p-5 shadow-sm">
                <div className="flex items-center gap-2 border-b border-slate-100 pb-3">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md border border-emerald-200 bg-emerald-50 text-emerald-700">
                    <ShieldCheck className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <h3 className="text-sm font-semibold text-slate-900">
                    Müşteri Geçmişi &amp; Sertifikalar
                  </h3>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-slate-700">
                  {target.customerHistory}
                </p>
                {target.certifications.length > 0 && (
                  <div className="mt-4 flex flex-wrap gap-2 border-t border-slate-100 pt-3">
                    {target.certifications.map((cert, index) => (
                      <span
                        key={`${cert}-${index}`}
                        className={`inline-flex items-center gap-1 rounded-md border px-2.5 py-1 text-xs font-medium ${
                          target.hasVerifiedDefenseOrAeroCert
                            ? 'border-emerald-200 bg-emerald-50 text-emerald-800'
                            : 'border-slate-200 bg-slate-50 text-slate-700'
                        }`}
                      >
                        {target.hasVerifiedDefenseOrAeroCert && (
                          <ShieldCheck className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        )}
                        <span>{cert}</span>
                      </span>
                    ))}
                  </div>
                )}

                {/* clientEcosystem Bloğu */}
                <div className="mt-4 space-y-3 border-t border-slate-100 pt-3.5">
                  {target.clientEcosystem.disclosedClients.length > 0 ? (
                    <div>
                      <h4 className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                        Teyitli Müşteriler
                      </h4>
                      <div className="mt-2 flex flex-wrap gap-1.5">
                        {target.clientEcosystem.disclosedClients.map((client, index) => (
                          <span
                            key={`${client}-${index}`}
                            className="inline-flex items-center rounded border border-slate-800 bg-slate-900 px-2.5 py-0.5 text-xs font-semibold text-white"
                          >
                            {client}
                          </span>
                        ))}
                      </div>
                    </div>
                  ) : (
                    target.clientEcosystem.clientSegments.length > 0 && (
                      <div>
                        <h4 className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                          Müşteri Segmentleri
                        </h4>
                        <div className="mt-2 flex flex-wrap gap-1.5">
                          {target.clientEcosystem.clientSegments.map((segment, index) => (
                            <span
                              key={`${segment}-${index}`}
                              className="inline-flex items-center rounded border border-indigo-200 bg-indigo-50 px-2.5 py-0.5 text-xs font-medium text-indigo-900"
                            >
                              {segment}
                            </span>
                          ))}
                        </div>
                      </div>
                    )
                  )}

                  {target.clientEcosystem.suppliedProductsBySegment.length > 0 && (
                    <div>
                      <h4 className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                        Satış Yaptığı Müşteri Grupları &amp; Teslim Edilen Ürünler
                      </h4>
                      <div className="mt-2 space-y-2">
                        {target.clientEcosystem.suppliedProductsBySegment.map(
                          (row, index) => (
                            <div
                              key={`${row.buyerSegment}-${index}`}
                              className="rounded-md border border-slate-200/80 bg-slate-50/70 p-2.5 text-xs leading-relaxed"
                            >
                              <p className="font-semibold text-slate-900">
                                {row.buyerSegment}
                              </p>
                              <p className="mt-0.5 text-slate-700">
                                {row.deliveredProducts}
                              </p>
                              <p className="mt-0.5 text-[11px] text-slate-500">
                                {row.revenueShareNote}
                              </p>
                            </div>
                          )
                        )}
                      </div>
                    </div>
                  )}

                  {target.clientEcosystem.confidentialityNote && (
                    <p className="text-xs leading-relaxed text-slate-500">
                      {target.clientEcosystem.confidentialityNote}
                    </p>
                  )}
                </div>
              </div>
            </div>
          </section>

          {/* Blok 02 — Mevcut Sertifika & Parkurla Üretilebilecek Potansiyel Ürünler */}
          <section id="potansiyel-urunler" className="scroll-mt-32 break-inside-avoid">
            <SectionHeader
              number="02"
              title="Mevcut Sertifika & Parkurla Üretilebilecek Potansiyel Ürünler"
              description="Devralınan belge, makine parkuru ve müşteri erişiminin kapı açtığı yeni ürün alanları."
            />
            <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
              {target.potentialProductsWithCerts.map((item, index) => {
                const isDirect = item.readiness === 'dogrudan';
                return (
                  <div
                    key={`${item.name}-${index}`}
                    className={`break-inside-avoid flex flex-col justify-between rounded-lg border border-slate-200/90 border-l-4 ${
                      isDirect ? 'border-l-emerald-600' : 'border-l-amber-500'
                    } bg-white p-4 shadow-sm`}
                  >
                    <div>
                      <div className="flex flex-wrap items-start justify-between gap-2">
                        <div className="flex min-w-0 flex-1 items-start gap-2">
                          <Layers
                            className={`mt-0.5 h-4 w-4 shrink-0 ${
                              isDirect ? 'text-emerald-600' : 'text-amber-600'
                            }`}
                            aria-hidden="true"
                          />
                          <h3 className="text-sm font-semibold leading-snug text-slate-900">
                            {item.name}
                          </h3>
                        </div>
                        <span
                          className={`inline-flex shrink-0 items-center whitespace-nowrap rounded border px-2 py-0.5 text-[11px] font-semibold leading-none ${
                            isDirect
                              ? 'border-emerald-200 bg-emerald-50 text-emerald-800'
                              : 'border-amber-200 bg-amber-50 text-amber-800'
                          }`}
                        >
                          {isDirect
                            ? 'Doğrudan Üretilebilir'
                            : 'Kapsam Genişletme / Ek İzin'}
                        </span>
                      </div>

                      <div className="mt-2.5">
                        <span className="font-mono inline-flex items-center rounded border border-slate-200 bg-slate-100 px-2 py-0.5 text-[11px] font-medium text-slate-700">
                          {item.requiredCertOrAsset}
                        </span>
                      </div>

                      <p className="mt-2 text-xs leading-relaxed text-slate-600 sm:text-[13px]">
                        {item.rationale}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </section>

          {/* Blok 03 — Satış Motivasyonu, Satıcı Teklifi & Karşı Teklif Stratejisi */}
          <section id="satis-teklif" className="scroll-mt-32 break-inside-avoid">
            <SectionHeader
              number="03"
              title="Neden Hisse Satıyor, Satıcı Teklifi ve Karşı Teklif Stratejisi"
              description="Satıcının mevcut teklif çerçevesi, stratejik değer ve masaya konacak alıcı şartları."
            />
            <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
              {/* Sol Sütun — Satış Motivasyonu & Satıcının Mevcut Teklifi */}
              <div className="flex flex-col rounded-lg border border-slate-200/90 bg-white p-5 shadow-sm">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3">
                  <div className="flex items-center gap-2">
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md border border-slate-200 bg-slate-100 text-slate-700">
                      <Briefcase className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <h3 className="text-sm font-semibold text-slate-900">
                      Satış Motivasyonu &amp; Satıcının Mevcut Teklifi
                    </h3>
                  </div>
                  <span className="inline-flex items-center rounded border border-indigo-200 bg-indigo-50 px-2 py-0.5 text-[11px] font-semibold leading-none text-indigo-900">
                    {target.dealAndOfferProfile.motivationCategory}
                  </span>
                </div>

                <p className="mt-3 text-sm leading-relaxed text-slate-700">
                  {target.dealAndOfferProfile.whySellingSummary}
                </p>

                {target.dealAndOfferProfile.sellerOfferHighlights.length > 0 && (
                  <div className="mt-4 border-t border-slate-100 pt-3.5">
                    <h4 className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                      Satıcı Teklif Şartları
                    </h4>
                    <ul className="mt-2.5 space-y-2">
                      {target.dealAndOfferProfile.sellerOfferHighlights.map(
                        (item, index) => (
                          <li
                            key={`${item.slice(0, 20)}-${index}`}
                            className="flex items-start gap-2 text-xs leading-relaxed text-slate-700 sm:text-[13px]"
                          >
                            <span
                              className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-slate-500"
                              aria-hidden="true"
                            />
                            <span>{item}</span>
                          </li>
                        )
                      )}
                    </ul>
                  </div>
                )}
              </div>

              {/* Sağ Sütun — Stratejik Değer & Alıcı Karşı Teklif Çerçevesi */}
              <div className="flex flex-col rounded-lg border border-slate-200/90 bg-white p-5 shadow-sm">
                <div className="flex items-center gap-2 border-b border-slate-100 pb-3">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md border border-indigo-200 bg-indigo-50 text-indigo-700">
                    <Compass className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <h3 className="text-sm font-semibold text-slate-900">
                    Stratejik Değer &amp; Alıcı Karşı Teklif Çerçevesi
                  </h3>
                </div>

                <p className="mt-3 text-sm leading-relaxed text-slate-700">
                  {target.strategicValue}
                </p>

                {target.dealAndOfferProfile.buyerCounterOfferStrategy.length > 0 && (
                  <div className="mt-4 rounded-md border border-emerald-200 border-l-4 border-l-emerald-600 bg-emerald-50/40 p-3.5">
                    <h4 className="text-[11px] font-semibold uppercase tracking-wider text-emerald-900">
                      Masaya Koyacağımız Karşı Teklif Şartları
                    </h4>
                    <ul className="mt-2.5 space-y-2">
                      {target.dealAndOfferProfile.buyerCounterOfferStrategy.map(
                        (item, index) => (
                          <li
                            key={`${item.slice(0, 20)}-${index}`}
                            className="flex items-start gap-2 text-xs leading-relaxed text-slate-800 sm:text-[13px]"
                          >
                            <span
                              className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-600"
                              aria-hidden="true"
                            />
                            <span>{item}</span>
                          </li>
                        )
                      )}
                    </ul>
                  </div>
                )}
              </div>
            </div>
          </section>

          {/* Blok 04 — Etkileşimli Kırmızı Bayraklar & Toplantı Notu */}
          <section id="riskler" className="scroll-mt-32 break-inside-avoid space-y-4">
            <SectionHeader
              number="04"
              title="Dikkat Edilmesi Gereken Riskler (Veri Odası Kontrol Listesi)"
              description="NDA sonrası durum tespitinde (due diligence) her maddeyi işaretleyerek takip edin."
            />

            <div className="rounded-lg border border-red-200 border-l-4 border-l-red-600 bg-white p-5 shadow-sm">
              <div className="mb-3 flex flex-wrap items-center justify-between gap-2 border-b border-red-100 pb-3">
                <div className="flex items-center gap-2">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md border border-red-200 bg-red-50 text-red-700">
                    <AlertTriangle className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <h3 className="text-sm font-semibold text-slate-900">
                    Kırmızı Bayraklar ve Doğrulama Kutuları
                  </h3>
                </div>
                <span
                  className={`font-mono tabular-nums rounded border px-2 py-0.5 text-[11px] font-semibold ${
                    checkedCount === target.keyRisks.length &&
                    target.keyRisks.length > 0
                      ? 'border-emerald-200 bg-emerald-50 text-emerald-800'
                      : 'border-red-200 bg-red-50 text-red-800'
                  }`}
                >
                  {checkedCount} / {target.keyRisks.length} doğrulandı
                </span>
              </div>

              <div className="space-y-2">
                {target.keyRisks.map((risk, index) => {
                  const isChecked = trackState.checkedRisks.includes(index);
                  return (
                    <button
                      key={`${risk.slice(0, 20)}-${index}`}
                      type="button"
                      onClick={() => handleToggleRisk(index)}
                      aria-pressed={isChecked}
                      className={`flex w-full items-start justify-between gap-3 rounded-md border px-3.5 py-2.5 text-left transition-colors ${
                        isChecked
                          ? 'border-emerald-200 bg-emerald-50/40'
                          : 'border-slate-200/80 bg-slate-50/40 hover:border-slate-300 hover:bg-slate-50'
                      }`}
                    >
                      <span className="flex items-start gap-2.5">
                        {isChecked ? (
                          <CheckSquare
                            className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600"
                            aria-hidden="true"
                          />
                        ) : (
                          <Square
                            className="mt-0.5 h-4 w-4 shrink-0 text-red-500"
                            aria-hidden="true"
                          />
                        )}
                        <span
                          className={`text-sm leading-relaxed ${
                            isChecked
                              ? 'text-slate-400 line-through'
                              : 'text-slate-700'
                          }`}
                        >
                          {risk}
                        </span>
                      </span>

                      {isChecked && (
                        <span className="shrink-0 rounded border border-emerald-200 bg-emerald-100 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-emerald-800">
                          Doğrulandı
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Toplantı / Durum Tespiti Notu */}
            <div
              className={`rounded-lg border border-slate-200/90 bg-white p-4 shadow-sm ${
                trackState.note.trim().length === 0 ? 'print:hidden' : ''
              }`}
            >
              <div className="mb-2 flex items-center justify-between gap-2">
                <label
                  htmlFor="ma-dd-note"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-slate-600"
                >
                  <FileText className="h-3.5 w-3.5 text-slate-500" aria-hidden="true" />
                  <span>Toplantı / Durum Tespiti Notu</span>
                </label>
                {trackState.note.trim().length > 0 && (
                  <span className="text-[11px] font-medium text-emerald-700 print:hidden">
                    Tarayıcıya otomatik kaydedildi
                  </span>
                )}
              </div>
              <textarea
                id="ma-dd-note"
                rows={3}
                value={trackState.note}
                onChange={(e) => handleNoteChange(e.target.value)}
                placeholder="Danışman görüşmesi, borç/leasing soruları, fiyat beklentisi veya toplantı notlarınızı buraya yazın..."
                className="w-full resize-y rounded-md border border-slate-200 bg-slate-50/50 px-3 py-2 text-sm text-slate-800 placeholder:text-slate-400 transition-colors focus:border-blue-600 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-600/15 print:hidden"
              />
              {trackState.note.trim().length > 0 && (
                <p className="hidden whitespace-pre-wrap text-sm leading-relaxed text-slate-700 print:block">
                  {trackState.note}
                </p>
              )}
            </div>
          </section>

          {/* Blok 05 — Bölgeye Özel Mevzuat & Kapanış Şartları (Açılır Kutu / Akordeon) */}
          <section id="mevzuat" className="scroll-mt-32 break-inside-avoid">
            <div className="overflow-hidden rounded-lg border border-slate-200/90 bg-white shadow-sm">
              <button
                type="button"
                onClick={() => setIsLegalOpen((prevOpen) => !prevOpen)}
                aria-expanded={isLegalOpen}
                aria-controls="mevzuat-detay"
                className="flex w-full flex-col gap-3 px-5 py-4 text-left transition-colors hover:bg-slate-50/80 sm:flex-row sm:items-center sm:justify-between"
              >
                <div className="flex min-w-0 items-start gap-3 sm:items-center">
                  <span className="font-mono tabular-nums inline-flex h-7 w-7 shrink-0 items-center justify-center rounded bg-slate-900 text-xs font-bold text-white">
                    05
                  </span>
                  <div className="min-w-0">
                    <h2 className="text-sm font-bold tracking-tight text-slate-900 sm:text-base">
                      Mevzuat &amp; Kapanış Şartları
                    </h2>
                    <p className="mt-0.5 text-xs leading-relaxed text-slate-600 sm:text-[13px]">
                      Bu hedef için {legalItems.length} zorunlu{' '}
                      {MA_REGION_LABELS[target.region]} mevzuat şartı geçerlidir (
                      {legalItems
                        .map((item) => LEGAL_SHORT_LABELS[item.code] ?? item.code)
                        .join(', ')}
                      ).
                    </p>
                  </div>
                </div>

                <span className="inline-flex shrink-0 items-center justify-center gap-1.5 self-start rounded-md border border-slate-300 bg-slate-50 px-3 py-1.5 text-xs font-semibold text-slate-800 sm:self-center">
                  <span>{isLegalOpen ? 'Detayları Gizle' : 'Detayları Göster'}</span>
                  <ChevronDown
                    className={`h-3.5 w-3.5 shrink-0 transition-transform duration-200 ${
                      isLegalOpen ? 'rotate-180' : ''
                    }`}
                    aria-hidden="true"
                  />
                </span>
              </button>

              {isLegalOpen && (
                <div
                  id="mevzuat-detay"
                  className="grid grid-cols-1 gap-4 border-t border-slate-200 bg-slate-50/40 p-5 lg:grid-cols-2"
                >
                  {legalItems.map((item, index) => {
                    const isCritical = item.severity === 'kritik';
                    const spanFull =
                      legalItems.length % 2 === 1 && index === legalItems.length - 1;
                    return (
                      <div
                        key={item.code}
                        className={`break-inside-avoid rounded-lg border border-slate-200/90 border-l-4 ${
                          isCritical ? 'border-l-red-600' : 'border-l-indigo-700'
                        } bg-white p-4 shadow-sm ${spanFull ? 'lg:col-span-2' : ''}`}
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
                              <Scale className="h-3 w-3 shrink-0" aria-hidden="true" />
                            )}
                            <span>{isCritical ? 'Kritik' : 'Yüksek'}</span>
                          </span>
                        </div>
                        <h3 className="mt-2 text-sm font-semibold text-slate-900">
                          {item.title}
                        </h3>
                        <p className="mt-1.5 text-xs leading-relaxed text-slate-600 sm:text-[13px]">
                          {item.details}
                        </p>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          </section>

          {/* Blok 06 — NDA & Erişim Adımları Stepper + Hızlı Kopyalama */}
          <section id="erisim" className="scroll-mt-32 break-inside-avoid">
            <SectionHeader
              number="06"
              title="NDA & Erişim Adımları"
              description="Aracı iletişim kanalı, hızlı aksiyonlar ve sıralı veri odası açılış akışı."
            />
            <div className="space-y-4 rounded-lg border border-slate-200/90 bg-white p-5 shadow-sm">
              <div className="flex flex-col gap-4 border-b border-slate-100 pb-4 lg:flex-row lg:items-start lg:justify-between">
                <div className="grid flex-1 grid-cols-1 gap-3 md:grid-cols-2">
                  <div className="rounded-md border border-slate-200 bg-slate-50/70 p-3.5">
                    <span className="block text-[10px] font-semibold uppercase tracking-wider text-slate-500">
                      Aracı / Danışman
                    </span>
                    <p className="mt-1 text-sm font-medium text-slate-900">
                      {target.contactAndAccess.brokerOrAdvisor}
                    </p>
                  </div>
                  <div className="rounded-md border border-slate-200 bg-slate-50/70 p-3.5">
                    <span className="block text-[10px] font-semibold uppercase tracking-wider text-slate-500">
                      İletişim Kanalı
                    </span>
                    <p className="mt-1 text-sm font-medium text-slate-900">
                      {target.contactAndAccess.directContact}
                    </p>
                  </div>
                </div>

                <div className="flex shrink-0 flex-wrap items-center gap-2 print:hidden lg:flex-col lg:items-stretch">
                  <a
                    href={target.contactAndAccess.listingUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-1.5 rounded-md bg-slate-900 px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-blue-700"
                  >
                    <span>Orijinal İlanı Aç</span>
                    <ExternalLink className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  </a>
                  {target.contactAndAccess.secondaryUrl && (
                    <a
                      href={target.contactAndAccess.secondaryUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-1.5 rounded-md border border-slate-300 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 transition-colors hover:border-blue-600 hover:text-blue-700"
                    >
                      <span>İkincil Kaynak</span>
                      <ExternalLink className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    </a>
                  )}
                  <button
                    type="button"
                    onClick={handleCopy}
                    className={`inline-flex items-center justify-center gap-1.5 rounded-md border px-3.5 py-2 text-xs font-semibold transition-colors ${
                      copiedValue
                        ? 'border-emerald-300 bg-emerald-50 text-emerald-800'
                        : 'border-slate-300 bg-slate-50 text-slate-800 hover:border-blue-300 hover:bg-blue-50 hover:text-blue-700'
                    }`}
                  >
                    {copiedValue ? (
                      <>
                        <Check className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        <span>Kopyalandı</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        <span>{copyLabel}</span>
                      </>
                    )}
                  </button>
                </div>
              </div>

              {/* Yatay/Dikey Stepper */}
              <div className={`grid gap-3 ${stepperGridClass}`}>
                {accessSteps.map((stepText, index) => (
                  <div
                    key={`${index}-${stepText.slice(0, 16)}`}
                    className="relative flex items-start gap-3"
                  >
                    <div className="flex-1 rounded-md border border-slate-200 bg-slate-50/70 p-4">
                      <div className="mb-2 flex items-center justify-between gap-2">
                        <span className="font-mono tabular-nums inline-flex h-6 w-6 items-center justify-center rounded bg-slate-900 text-[11px] font-bold text-white">
                          {String(index + 1).padStart(2, '0')}
                        </span>
                        <span className="text-[10px] font-semibold uppercase tracking-wider text-slate-500">
                          Adım {index + 1} / {accessSteps.length}
                        </span>
                      </div>
                      <p className="text-xs leading-relaxed text-slate-700 sm:text-[13px]">
                        {stepText}
                      </p>
                    </div>
                    {index < accessSteps.length - 1 && (
                      <ArrowRight
                        className="hidden h-4 w-4 shrink-0 self-center text-slate-400 md:block"
                        aria-hidden="true"
                      />
                    )}
                  </div>
                ))}
              </div>
            </div>
          </section>
        </div>

        {/* Bölgesel Alternatif Kıyas Tablosu */}
        {regionalAlternatives.length > 0 && (
          <section
            aria-label="Bölgesel alternatif kıyas tablosu"
            className="break-inside-avoid space-y-3 border-t border-slate-200 pt-6"
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <h2 className="text-base font-bold tracking-tight text-slate-900">
                  Bölgesel Alternatif Kıyas Tablosu ({MA_REGION_LABELS[target.region]})
                </h2>
                <p className="text-xs text-slate-500">
                  Aynı bölgedeki en yüksek öncelikli {regionalAlternatives.length} alternatif hedefle yan yana özet karşılaştırma.
                </p>
              </div>
            </div>

            <div className="overflow-hidden rounded-lg border border-slate-200/90 bg-white shadow-sm">
              <div className="overflow-x-auto">
                <table className="w-full min-w-[700px] border-collapse text-left text-sm">
                  <thead>
                    <tr className="border-b border-slate-200 bg-slate-900 text-xs font-semibold uppercase tracking-wider text-white">
                      <th scope="col" className="px-4 py-3">
                        Hedef Şirket
                      </th>
                      <th scope="col" className="px-4 py-3">
                        İşlem Tipi
                      </th>
                      <th scope="col" className="px-4 py-3 text-right">
                        İstenen Bedel
                      </th>
                      <th scope="col" className="px-4 py-3 text-right">
                        Yıllık Ciro / FAVÖK
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200">
                    {/* Mevcut hedef sabit ilk satır */}
                    <tr className="bg-slate-50 font-medium">
                      <td className="px-4 py-3">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="font-mono tabular-nums rounded border border-slate-300 bg-slate-900 px-1.5 py-0.5 text-[10px] font-semibold text-white">
                            {target.id.toUpperCase()}
                          </span>
                          <span className="text-xs text-slate-500">{target.city}</span>
                          <span className="rounded border border-blue-200 bg-blue-50 px-1.5 py-0.5 text-[10px] font-semibold text-blue-800">
                            Şu an inceleniyor
                          </span>
                        </div>
                        <p className="mt-1 text-xs font-semibold text-slate-900">
                          {target.title}
                        </p>
                      </td>
                      <td className="font-mono tabular-nums px-4 py-3 text-xs text-slate-800">
                        {dealTypeParts.main}
                      </td>
                      <td className="font-mono tabular-nums px-4 py-3 text-right text-xs font-semibold text-emerald-700">
                        {askingPriceParts.main}
                      </td>
                      <td className="font-mono tabular-nums px-4 py-3 text-right text-xs">
                        <span className="block font-semibold text-slate-900">
                          {revenueParts.main}
                        </span>
                        {revenueParts.main.trim() !== ebitdaParts.main.trim() && (
                          <span className="block text-[11px] font-normal text-slate-500">
                            {ebitdaParts.main}
                          </span>
                        )}
                      </td>
                    </tr>

                    {/* Alternatifler */}
                    {regionalAlternatives.map((alt) => {
                      const altTheme = getMaPriorityTheme(alt.priorityTier);
                      const altDeal = splitKpiMetric(alt.dealType);
                      const altAsk = splitKpiMetric(alt.askingPrice);
                      const altRev = splitKpiMetric(alt.annualRevenue);
                      const altEbitda = splitKpiMetric(alt.ebitdaOrProfit);

                      return (
                        <tr
                          key={alt.id}
                          className="transition-colors hover:bg-slate-50/70"
                        >
                          <td className="px-4 py-3">
                            <div className="flex flex-wrap items-center gap-2">
                              <span className="font-mono tabular-nums rounded border border-slate-200 bg-slate-100 px-1.5 py-0.5 text-[10px] font-semibold text-slate-700">
                                {alt.id.toUpperCase()}
                              </span>
                              <span
                                className={`rounded border px-1.5 py-0.5 text-[10px] font-semibold leading-none ${altTheme.badge}`}
                              >
                                {MA_PRIORITY_LABELS[alt.priorityTier]}
                              </span>
                              <span className="text-xs text-slate-500">
                                {alt.city}
                              </span>
                            </div>
                            <Link
                              to={`/satin-alma/${alt.slug}`}
                              className="mt-1 inline-flex items-center gap-1 text-xs font-semibold text-blue-700 transition-colors hover:text-blue-900"
                            >
                              <span>{alt.title}</span>
                              <ArrowUpRight
                                className="h-3.5 w-3.5 shrink-0"
                                aria-hidden="true"
                              />
                            </Link>
                          </td>
                          <td className="font-mono tabular-nums px-4 py-3 text-xs text-slate-700">
                            {altDeal.main}
                          </td>
                          <td className="font-mono tabular-nums px-4 py-3 text-right text-xs font-semibold text-emerald-700">
                            {altAsk.main}
                          </td>
                          <td className="font-mono tabular-nums px-4 py-3 text-right text-xs">
                            <span className="block font-medium text-slate-900">
                              {altRev.main}
                            </span>
                            {altRev.main.trim() !== altEbitda.main.trim() && (
                              <span className="block text-[11px] text-slate-500">
                                {altEbitda.main}
                              </span>
                            )}
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          </section>
        )}

        {/* Önceki / Sonraki Hedef Navigasyonu */}
        <div className="space-y-4 border-t border-slate-200 pt-6 print:hidden">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {prev ? (
              <Link
                to={`/satin-alma/${prev.slug}`}
                className="group flex items-center gap-3 rounded-lg border border-slate-200/90 bg-white p-4 shadow-sm transition-colors hover:border-blue-300 hover:bg-blue-50/40"
              >
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-md border border-slate-200 bg-slate-50 text-slate-600 transition-colors group-hover:border-blue-200 group-hover:bg-white group-hover:text-blue-700">
                  <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                </span>
                <div className="min-w-0">
                  <p className="text-[11px] font-medium uppercase tracking-wider text-slate-500">
                    Önceki Hedef · {MA_REGION_LABELS[target.region]}
                  </p>
                  <p className="truncate text-sm font-semibold text-slate-900 group-hover:text-blue-700">
                    <span className="font-mono tabular-nums mr-1.5 text-slate-500">
                      {prev.id.toUpperCase()}
                    </span>
                    {prev.title}
                  </p>
                </div>
              </Link>
            ) : (
              <div className="hidden sm:block" />
            )}

            {next ? (
              <Link
                to={`/satin-alma/${next.slug}`}
                className="group flex items-center justify-end gap-3 rounded-lg border border-slate-200/90 bg-white p-4 text-right shadow-sm transition-colors hover:border-blue-300 hover:bg-blue-50/40"
              >
                <div className="min-w-0">
                  <p className="text-[11px] font-medium uppercase tracking-wider text-slate-500">
                    Sonraki Hedef · {MA_REGION_LABELS[target.region]}
                  </p>
                  <p className="truncate text-sm font-semibold text-slate-900 group-hover:text-blue-700">
                    <span className="font-mono tabular-nums mr-1.5 text-slate-500">
                      {next.id.toUpperCase()}
                    </span>
                    {next.title}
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

          <div className="flex justify-center">
            <Link
              to="/satin-alma"
              className="inline-flex items-center gap-1.5 rounded-md border border-slate-300 bg-white px-4 py-2 text-xs font-semibold text-slate-700 transition-colors hover:border-blue-600 hover:text-blue-700"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Satın Alma Listesine Dön</span>
            </Link>
          </div>
        </div>

        <p className="border-t border-slate-200/80 pt-4 text-xs leading-relaxed text-slate-500">
          Veri tarihi:{' '}
          <span className="font-mono tabular-nums font-medium text-slate-700">
            {MA_META.dataDate}
          </span>{' '}
          — {MA_META.disclaimer}
        </p>
      </div>
    </div>
  );
};

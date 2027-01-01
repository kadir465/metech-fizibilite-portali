import type {
  LegalChecklistItem,
  MaDataset,
  MaPriorityTier,
  MaRegion,
  MaSector,
  MaTarget,
} from '../../types/ma';
import maOpportunitiesJson from '../ma-opportunities.json';

const maDataset = maOpportunitiesJson as MaDataset;

export const MA_META = maDataset.meta;
export const MA_TARGETS: MaTarget[] = maDataset.targets;
export const MA_OFF_MARKET = maDataset.offMarketChannels;
export const MA_LEGAL_CHECKLIST = maDataset.legalAndCertificationChecklist;
export const MA_BENCHMARKS = maDataset.marketBenchmarks;

export const MA_REGION_LABELS: Record<MaRegion, string> = {
  turkiye: 'Türkiye',
  avrupa: 'Avrupa & BK',
  'kuzey-amerika': 'Kuzey Amerika',
};

export const MA_SECTOR_LABELS: Record<MaSector, string> = {
  'savunma-havacilik': 'Savunma & Havacılık',
  'robotik-otomasyon': 'Robotik & Otomasyon',
  karma: 'Karma',
};

export const MA_PRIORITY_LABELS: Record<MaPriorityTier, string> = {
  A: 'A Öncelik',
  B: 'B Öncelik',
  C: 'C Öncelik',
};

export const MA_REGULATORY_REGIME_LABELS: Record<MaRegion, string> = {
  turkiye: 'TR (5201 / 5202 MSB)',
  avrupa: 'AB / BK (Golden Power / NSI)',
  'kuzey-amerika': 'ABD / CA (CFIUS / ITAR / CGP)',
};

const REGION_LEGAL_CODES: Record<MaRegion, string[]> = {
  turkiye: [
    'HISSE-DEVRI',
    'TGB-5202',
    'MSB-5201',
    'AS9100-EN9100',
    'EYDEP-AVL',
  ],
  avrupa: ['HISSE-DEVRI', 'AS9100-EN9100', 'AB-FDI'],
  'kuzey-amerika': ['HISSE-DEVRI', 'AS9100-EN9100', 'US-CFIUS-ITAR'],
};

const PRIORITY_SORT_ORDER: Record<MaPriorityTier, number> = {
  A: 0,
  B: 1,
  C: 2,
};

export function getLegalChecklistForRegion(region: MaRegion): LegalChecklistItem[] {
  const orderedCodes = REGION_LEGAL_CODES[region] ?? [];
  const byCode = new Map(MA_LEGAL_CHECKLIST.map((item) => [item.code, item]));
  return orderedCodes
    .map((code) => byCode.get(code))
    .filter((item): item is LegalChecklistItem => item !== undefined);
}

export function getRegionalAlternatives(
  current: MaTarget,
  limit = 4
): MaTarget[] {
  return MA_TARGETS.filter(
    (target) => target.region === current.region && target.id !== current.id
  )
    .sort(
      (a, b) =>
        PRIORITY_SORT_ORDER[a.priorityTier] -
        PRIORITY_SORT_ORDER[b.priorityTier]
    )
    .slice(0, limit);
}

export type MaRegionFilter = MaRegion | 'all';
export type MaSectorFilter = MaSector | 'all';
export type MaPriorityFilter = MaPriorityTier | 'all';

export interface MaFilterOptions {
  region?: MaRegionFilter;
  sector?: MaSectorFilter;
  priority?: MaPriorityFilter;
  query?: string;
}

export interface MaCounts {
  total: number;
  turkiye: number;
  avrupa: number;
  kuzeyAmerika: number;
  verifiedCert: number;
}

export function getMaTargetBySlug(slug: string): MaTarget | undefined {
  return MA_TARGETS.find((target) => target.slug === slug);
}

export function getAdjacentMaTargets(slug: string): {
  prev: MaTarget | null;
  next: MaTarget | null;
} {
  const current = MA_TARGETS.find((target) => target.slug === slug);
  if (!current) {
    return { prev: null, next: null };
  }
  const sameRegion = MA_TARGETS.filter(
    (target) => target.region === current.region
  );
  const index = sameRegion.findIndex((target) => target.slug === slug);
  if (index === -1) {
    return { prev: null, next: null };
  }
  return {
    prev: index > 0 ? sameRegion[index - 1] : null,
    next: index < sameRegion.length - 1 ? sameRegion[index + 1] : null,
  };
}

export function getMaCounts(list: MaTarget[]): MaCounts {
  let turkiye = 0;
  let avrupa = 0;
  let kuzeyAmerika = 0;
  let verifiedCert = 0;

  for (const target of list) {
    if (target.region === 'turkiye') turkiye += 1;
    else if (target.region === 'avrupa') avrupa += 1;
    else if (target.region === 'kuzey-amerika') kuzeyAmerika += 1;

    if (target.hasVerifiedDefenseOrAeroCert) verifiedCert += 1;
  }

  return {
    total: list.length,
    turkiye,
    avrupa,
    kuzeyAmerika,
    verifiedCert,
  };
}

export function filterMaTargets(
  list: MaTarget[],
  options: MaFilterOptions
): MaTarget[] {
  const {
    region = 'all',
    sector = 'all',
    priority = 'all',
    query = '',
  } = options;

  const normalizedQuery = query.trim().toLocaleLowerCase('tr-TR');

  return list.filter((target) => {
    if (region !== 'all' && target.region !== region) {
      return false;
    }
    if (sector !== 'all' && target.sector !== sector) {
      return false;
    }
    if (priority !== 'all' && target.priorityTier !== priority) {
      return false;
    }
    if (normalizedQuery) {
      const haystack = [
        target.id,
        target.title,
        target.originalListingTitle,
        target.country,
        target.city,
        target.dealType,
        target.askingPrice,
        target.annualRevenue,
        target.summary,
        target.customerHistory,
        target.contactAndAccess.platform,
        target.contactAndAccess.referenceId,
        ...target.certifications,
      ]
        .join(' ')
        .toLocaleLowerCase('tr-TR');

      if (!haystack.includes(normalizedQuery)) {
        return false;
      }
    }
    return true;
  });
}

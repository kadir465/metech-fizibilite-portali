import type { PartnerOpportunity, PartnersDataset } from '../../types/partner';
import partnersJson from '../partners.json';

const partnersDataset = partnersJson as PartnersDataset;

export const PARTNERS_META = partnersDataset.meta;
export const PARTNERS_DISCLAIMER = partnersDataset.meta.disclaimer;
export const PARTNERS_DATA_DATE = partnersDataset.meta.dataDate;

export const ALL_PARTNERS: PartnerOpportunity[] = partnersDataset.partners;

export type PartnerRegionFilter = PartnerOpportunity['region'] | 'all';
export type PartnerSectorFilter = PartnerOpportunity['sector'] | 'all';

export const PARTNER_SECTOR_LABELS: Record<PartnerOpportunity['sector'], string> = {
  robotik: 'Robotik',
  savunma: 'Savunma',
  'otomasyon-karma': 'Otomasyon / Karma',
};

export const PARTNER_REGION_LABELS: Record<PartnerOpportunity['region'], string> = {
  'yurt-ici': 'Yurt İçi',
  'yurt-disi': 'Yurt Dışı',
};

export function getPartnerBySlug(slug: string): PartnerOpportunity | undefined {
  return ALL_PARTNERS.find((partner) => partner.slug === slug);
}

export function getAdjacentPartners(slug: string): {
  prev: PartnerOpportunity | null;
  next: PartnerOpportunity | null;
} {
  const index = ALL_PARTNERS.findIndex((partner) => partner.slug === slug);
  if (index === -1) {
    return { prev: null, next: null };
  }
  return {
    prev: index > 0 ? ALL_PARTNERS[index - 1] : null,
    next: index < ALL_PARTNERS.length - 1 ? ALL_PARTNERS[index + 1] : null,
  };
}

export interface PartnerFilterOptions {
  query?: string;
  region?: PartnerRegionFilter;
  sector?: PartnerSectorFilter;
}

export function filterPartners(
  list: PartnerOpportunity[],
  options: PartnerFilterOptions
): PartnerOpportunity[] {
  const rawQuery = (options.query ?? '').trim().toLocaleLowerCase('tr-TR');
  const region = options.region ?? 'all';
  const sector = options.sector ?? 'all';

  return list.filter((partner) => {
    if (region !== 'all' && partner.region !== region) {
      return false;
    }
    if (sector !== 'all' && partner.sector !== sector) {
      return false;
    }
    if (!rawQuery) {
      return true;
    }

    const haystack = [
      partner.id,
      partner.name,
      partner.shortName,
      partner.country,
      partner.city,
      partner.cooperationType,
      partner.whatTheyDo,
      partner.whySeekingPartners,
      partner.howToPartnerSummary,
      ...partner.expectations,
      ...partner.qualificationCriteria,
    ]
      .join(' ')
      .toLocaleLowerCase('tr-TR');

    return haystack.includes(rawQuery);
  });
}

export function getPartnerRegionCounts(list: PartnerOpportunity[]): {
  total: number;
  yurtDisi: number;
  yurtIci: number;
} {
  let yurtDisi = 0;
  let yurtIci = 0;

  for (const partner of list) {
    if (partner.region === 'yurt-disi') {
      yurtDisi += 1;
    } else if (partner.region === 'yurt-ici') {
      yurtIci += 1;
    }
  }

  return {
    total: list.length,
    yurtDisi,
    yurtIci,
  };
}

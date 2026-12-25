import type {
  CompaniesDataset,
  Company,
  CompanyRegion,
  EntryDifficultyLevel,
} from '../../types/company';
import trDataJson from './companies-tr.json';
import euDataJson from './companies-eu.json';

const trDataset = trDataJson as CompaniesDataset;
const euDataset = euDataJson as CompaniesDataset;

export const ALL_COMPANIES: Company[] = [
  ...trDataset.companies,
  ...euDataset.companies,
];

export const COMPANIES_DISCLAIMER: string = trDataset.meta.disclaimer;
export const COMPANIES_DATA_DATE: string = trDataset.meta.dataDate;

export function getCompanyDisclaimer(region?: CompanyRegion): string {
  return region === 'avrupa' ? euDataset.meta.disclaimer : trDataset.meta.disclaimer;
}

export function getCompanyBySlug(slug: string): Company | undefined {
  return ALL_COMPANIES.find((company) => company.slug === slug);
}

export function getCompanyById(id: string): Company | undefined {
  const target = id.trim().toLocaleLowerCase('tr-TR');
  return ALL_COMPANIES.find((company) => company.id.toLocaleLowerCase('tr-TR') === target);
}

export function getAdjacentCompanies(slug: string): {
  prev: Company | null;
  next: Company | null;
} {
  const index = ALL_COMPANIES.findIndex((company) => company.slug === slug);
  if (index === -1) {
    return { prev: null, next: null };
  }
  return {
    prev: index > 0 ? ALL_COMPANIES[index - 1] : null,
    next: index < ALL_COMPANIES.length - 1 ? ALL_COMPANIES[index + 1] : null,
  };
}

const BUYER_LABEL_ALIASES: Record<string, string> = {
  aselsan: 'aselsan',
  arca: 'arca-savunma',
  'arca savunma': 'arca-savunma',
  baykar: 'baykar',
  tusaş: 'tusas-tai',
  tai: 'tusas-tai',
  taı: 'tusas-tai',
  'tusaş / tai': 'tusas-tai',
  'tusaş / taı': 'tusas-tai',
  roketsan: 'roketsan',
  mke: 'mke',
  bmc: 'bmc-savunma',
  'bmc savunma': 'bmc-savunma',
  stm: 'stm',
  rheinmetall: 'rheinmetall-ag',
  'rheinmetall ag': 'rheinmetall-ag',
  nammo: 'nammo-as',
  'nammo as': 'nammo-as',
  knds: 'knds-group',
  nexter: 'knds-group',
  'nexter/knds': 'knds-group',
  'knds/nexter': 'knds-group',
  kmw: 'knds-group',
  bae: 'bae-systems',
  'bae systems': 'bae-systems',
  'bae systems plc': 'bae-systems',
  mbda: 'mbda-systems',
  'mbda missile systems': 'mbda-systems',
  csg: 'czechoslovak-group-csg',
  'csg/excalibur': 'czechoslovak-group-csg',
  'czechoslovak group': 'czechoslovak-group-csg',
  saab: 'saab-ab',
  'saab ab': 'saab-ab',
  leonardo: 'leonardo-spa',
  'leonardo s.p.a.': 'leonardo-spa',
};

export function findCompanyByBuyerLabel(label: string): Company | undefined {
  const base = label
    .replace(/\(.*?\)/g, '')
    .trim()
    .toLocaleLowerCase('tr-TR');

  if (!base) {
    return undefined;
  }

  const aliasSlug = BUYER_LABEL_ALIASES[base];
  if (aliasSlug) {
    const byAlias = getCompanyBySlug(aliasSlug);
    if (byAlias) {
      return byAlias;
    }
  }

  return ALL_COMPANIES.find(
    (company) => company.shortName.trim().toLocaleLowerCase('tr-TR') === base
  );
}

export interface CompanyFilterOptions {
  query?: string;
  region?: CompanyRegion | 'all';
  difficulty?: EntryDifficultyLevel | 'all';
}

export function filterCompanies(
  list: Company[],
  options: CompanyFilterOptions
): Company[] {
  const rawQuery = (options.query ?? '').trim().toLocaleLowerCase('tr-TR');
  const region = options.region ?? 'all';
  const difficulty = options.difficulty ?? 'all';

  return list.filter((company) => {
    if (region !== 'all' && company.region !== region) {
      return false;
    }
    if (difficulty !== 'all' && company.entryDifficultyLevel !== difficulty) {
      return false;
    }
    if (!rawQuery) {
      return true;
    }

    const haystack = [
      company.name,
      company.shortName,
      company.city,
      company.country,
      company.sectorFocus,
      company.summary,
      ...company.inHouseProducts.map((p) => p.name),
      ...company.outsourcedProcurement.map((p) => p.name),
      ...company.keyCertifications,
    ]
      .join(' ')
      .toLocaleLowerCase('tr-TR');

    return haystack.includes(rawQuery);
  });
}

export function getRegionCounts(list: Company[]): {
  total: number;
  turkiye: number;
  avrupaNato: number;
} {
  let turkiye = 0;
  let avrupaNato = 0;

  for (const company of list) {
    if (company.region === 'turkiye') {
      turkiye++;
    } else if (company.region === 'avrupa') {
      avrupaNato++;
    }
  }

  return {
    total: list.length,
    turkiye,
    avrupaNato,
  };
}

export function getCompaniesForProduct(
  productId: string,
  region?: CompanyRegion
): Company[] {
  const target = productId.trim().toLocaleLowerCase('tr-TR');
  if (!target) {
    return [];
  }

  return ALL_COMPANIES.filter((company) => {
    if (region && company.region !== region) {
      return false;
    }
    return company.outsourcedProcurement.some(
      (item) => item.matchedProductId.trim().toLocaleLowerCase('tr-TR') === target
    );
  });
}

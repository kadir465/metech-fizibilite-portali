import type {
  CustomerPriority,
  FinancialScenario,
  NumericRange,
  Product,
  ProductCategory,
  RevenueModel,
  SerialProductionCosts,
} from '../../types/product';
import { paket1Products } from './paket-1';
import { paket2Products } from './paket-2';
import { paket3Products } from './paket-3';
import { paket4Products } from './paket-4';
import { paket5Products } from './paket-5';
import serialCostsJson from './serial-costs.json';
import investorCalibrationJson from './investor-calibration.json';

interface InvestorCalibrationEntry {
  grossMarginPct: NumericRange;
  paybackMonths: NumericRange;
  scenarios: FinancialScenario[];
  approvalLeadTime: string;
  financialAssumptions: string;
  customerPriority: CustomerPriority;
  extraRisk: string;
}

const serialCostsByProductId = serialCostsJson as Record<
  string,
  SerialProductionCosts
>;

const calibrationByProductId = investorCalibrationJson as Record<
  string,
  InvestorCalibrationEntry
>;

const baseProducts: Product[] = [
  ...paket1Products,
  ...paket2Products,
  ...paket3Products,
  ...paket4Products,
  ...paket5Products,
];

export const products: Product[] = baseProducts.map((product) => {
  const serialProductionCosts = serialCostsByProductId[product.id];
  const calibration = calibrationByProductId[product.id];

  let merged: Product = serialProductionCosts
    ? { ...product, serialProductionCosts }
    : product;

  if (calibration) {
    const keyRisks = merged.compliance.keyRisks.includes(calibration.extraRisk)
      ? merged.compliance.keyRisks
      : [...merged.compliance.keyRisks, calibration.extraRisk];

    merged = {
      ...merged,
      kpis: {
        ...merged.kpis,
        grossMarginPct: calibration.grossMarginPct,
        paybackMonths: calibration.paybackMonths,
      },
      scenarios: calibration.scenarios,
      approvalLeadTime: calibration.approvalLeadTime,
      financialAssumptions: calibration.financialAssumptions,
      customerPriority: calibration.customerPriority,
      compliance: {
        ...merged.compliance,
        keyRisks,
      },
    };
  }

  return merged;
});

export function getProductBySlug(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug);
}

export function getProductById(id: string): Product | undefined {
  return products.find((p) => p.id === id);
}

export function getAdjacentProducts(slug: string): {
  prev: Product | null;
  next: Product | null;
} {
  const index = products.findIndex((p) => p.slug === slug);
  if (index === -1) {
    return { prev: null, next: null };
  }
  return {
    prev: index > 0 ? products[index - 1] : null,
    next: index < products.length - 1 ? products[index + 1] : null,
  };
}

export type CapexBudgetFilter =
  | 'all'
  | 'under-500k'
  | '500k-1.5m'
  | 'over-1.5m';

export type InvestmentRouteKey =
  | 'hizli-giris'
  | 'dengeli-olcek'
  | 'agir-sanayi';

export type ProductSortKey =
  | 'default'
  | 'capex-asc'
  | 'margin-desc'
  | 'payback-asc';

export interface ProductFilterOptions {
  query?: string;
  revenueModel?: RevenueModel | 'all';
  category?: ProductCategory | 'all';
  budget?: CapexBudgetFilter;
  investmentRoute?: InvestmentRouteKey | null;
  sortBy?: ProductSortKey;
}

function matchesInvestmentRoute(
  product: Product,
  route: InvestmentRouteKey
): boolean {
  if (route === 'hizli-giris') {
    return (
      product.investmentScale === 'dusuk' ||
      product.investmentScale === 'dusuk-orta'
    );
  }
  if (route === 'dengeli-olcek') {
    return (
      product.investmentScale === 'orta' ||
      product.investmentScale === 'orta-buyuk'
    );
  }
  return (
    product.investmentScale === 'buyuk' ||
    (product.revenueModel === 'tek-kullanimlik-sarf' &&
      product.kpis.capexUsd.max >= 3_000_000)
  );
}

export function getInvestmentRouteCounts(
  list: Product[]
): Record<InvestmentRouteKey, number> {
  const counts: Record<InvestmentRouteKey, number> = {
    'hizli-giris': 0,
    'dengeli-olcek': 0,
    'agir-sanayi': 0,
  };

  for (const product of list) {
    if (matchesInvestmentRoute(product, 'hizli-giris')) {
      counts['hizli-giris'] += 1;
    }
    if (matchesInvestmentRoute(product, 'dengeli-olcek')) {
      counts['dengeli-olcek'] += 1;
    }
    if (matchesInvestmentRoute(product, 'agir-sanayi')) {
      counts['agir-sanayi'] += 1;
    }
  }

  return counts;
}

function matchesBudget(product: Product, budget: CapexBudgetFilter): boolean {
  if (budget === 'all') return true;
  const minCapex = product.kpis.capexUsd.min;
  if (budget === 'under-500k') return minCapex < 500_000;
  if (budget === '500k-1.5m') return minCapex >= 500_000 && minCapex < 1_500_000;
  return minCapex >= 1_500_000;
}

function matchesQuery(product: Product, normalizedQuery: string): boolean {
  if (!normalizedQuery) return true;
  const haystack = [
    product.id,
    product.slug,
    product.name,
    product.shortSummary,
    product.technicalRole,
    product.whyThisProduct,
    product.categoryLabel,
    product.revenueModelLabel,
    ...product.market.trBuyers,
    ...product.market.globalTargets,
    ...product.compliance.certifications,
  ]
    .join(' ')
    .toLocaleLowerCase('tr-TR');

  return haystack.includes(normalizedQuery);
}

function getProductOrder(id: string): number {
  if (/^\d+$/.test(id)) {
    return Number(id);
  }
  const ekMatch = id.match(/^EK-(\d+)$/i);
  if (ekMatch) {
    return 1000 + Number(ekMatch[1]);
  }
  return Number.MAX_SAFE_INTEGER;
}

export function filterAndSortProducts(
  list: Product[],
  options: ProductFilterOptions
): Product[] {
  const {
    query = '',
    revenueModel = 'all',
    category = 'all',
    budget = 'all',
    investmentRoute = null,
    sortBy = 'default',
  } = options;

  const normalizedQuery = query.trim().toLocaleLowerCase('tr-TR');

  const filtered = list.filter((product) => {
    if (revenueModel !== 'all' && product.revenueModel !== revenueModel) {
      return false;
    }
    if (category !== 'all' && product.category !== category) {
      return false;
    }
    if (!matchesBudget(product, budget)) {
      return false;
    }
    if (investmentRoute && !matchesInvestmentRoute(product, investmentRoute)) {
      return false;
    }
    if (!matchesQuery(product, normalizedQuery)) {
      return false;
    }
    return true;
  });

  const sorted = [...filtered];
  sorted.sort((a, b) => {
    switch (sortBy) {
      case 'capex-asc':
        return (
          a.kpis.capexUsd.min - b.kpis.capexUsd.min ||
          a.kpis.capexUsd.max - b.kpis.capexUsd.max
        );
      case 'margin-desc':
        return (
          b.kpis.grossMarginPct.max - a.kpis.grossMarginPct.max ||
          b.kpis.grossMarginPct.min - a.kpis.grossMarginPct.min
        );
      case 'payback-asc':
        return (
          a.kpis.paybackMonths.min - b.kpis.paybackMonths.min ||
          a.kpis.paybackMonths.max - b.kpis.paybackMonths.max
        );
      case 'default':
      default:
        return getProductOrder(a.id) - getProductOrder(b.id);
    }
  });

  return sorted;
}

export interface ExecutiveMetrics {
  totalCount: number;
  filteredCount: number;
  sarfCount: number;
  yedekCount: number;
  bantCount: number;
  avgCapexMinUsd: number;
  avgCapexMaxUsd: number;
  avgMarginMinPct: number;
  avgMarginMaxPct: number;
}

export function computeExecutiveMetrics(
  all: Product[],
  filtered: Product[]
): ExecutiveMetrics {
  let sarfCount = 0;
  let yedekCount = 0;
  let bantCount = 0;

  for (const p of all) {
    if (p.revenueModel === 'tek-kullanimlik-sarf') sarfCount += 1;
    else if (p.revenueModel === 'periyodik-yenileme') yedekCount += 1;
    else if (p.revenueModel === 'coklu-adet-bant') bantCount += 1;
  }

  const count = filtered.length;
  if (count === 0) {
    return {
      totalCount: all.length,
      filteredCount: 0,
      sarfCount,
      yedekCount,
      bantCount,
      avgCapexMinUsd: 0,
      avgCapexMaxUsd: 0,
      avgMarginMinPct: 0,
      avgMarginMaxPct: 0,
    };
  }

  let capexMinSum = 0;
  let capexMaxSum = 0;
  let marginMinSum = 0;
  let marginMaxSum = 0;

  for (const p of filtered) {
    capexMinSum += p.kpis.capexUsd.min;
    capexMaxSum += p.kpis.capexUsd.max;
    marginMinSum += p.kpis.grossMarginPct.min;
    marginMaxSum += p.kpis.grossMarginPct.max;
  }

  return {
    totalCount: all.length,
    filteredCount: count,
    sarfCount,
    yedekCount,
    bantCount,
    avgCapexMinUsd: Math.round(capexMinSum / count),
    avgCapexMaxUsd: Math.round(capexMaxSum / count),
    avgMarginMinPct: Math.round((marginMinSum / count) * 10) / 10,
    avgMarginMaxPct: Math.round((marginMaxSum / count) * 10) / 10,
  };
}

import type { ProductCategory, RevenueModel } from '../types/product';
import type { CompanyRegion } from '../types/company';
import type { PartnerOpportunity } from '../types/partner';
import type { MaPriorityTier } from '../types/ma';

export interface ProductTheme {
  topBorder: string;
  headerBg: string;
  badge: string;
  accentText: string;
}

export interface CompanyTheme {
  topBorder: string;
  headerBg: string;
  regionBadge: string;
  pin: string;
  dot: string;
  accentText: string;
}

export interface PartnerTheme {
  topBorder: string;
  headerBg: string;
  badge: string;
  accentText: string;
}

export interface MaPriorityTheme {
  topBorder: string;
  headerBg: string;
  badge: string;
  accentText: string;
}

export function getProductTheme(input: {
  revenueModel: RevenueModel;
  category?: ProductCategory;
}): ProductTheme {
  if (input.category === 'taktik-iha-sarf') {
    return {
      topBorder: 'border-t-blue-600',
      headerBg: 'bg-blue-50/80',
      badge: 'text-blue-900 bg-blue-100/80 border-blue-200',
      accentText: 'text-blue-700',
    };
  }

  if (input.revenueModel === 'tek-kullanimlik-sarf') {
    return {
      topBorder: 'border-t-amber-600',
      headerBg: 'bg-amber-50/80',
      badge: 'text-amber-900 bg-amber-100/80 border-amber-200',
      accentText: 'text-amber-700',
    };
  }

  if (input.revenueModel === 'periyodik-yenileme') {
    return {
      topBorder: 'border-t-emerald-600',
      headerBg: 'bg-emerald-50/80',
      badge: 'text-emerald-900 bg-emerald-100/80 border-emerald-200',
      accentText: 'text-emerald-700',
    };
  }

  return {
    topBorder: 'border-t-indigo-600',
    headerBg: 'bg-indigo-50/80',
    badge: 'text-indigo-900 bg-indigo-100/80 border-indigo-200',
    accentText: 'text-indigo-700',
  };
}

export function getCompanyTheme(region: CompanyRegion): CompanyTheme {
  if (region === 'turkiye') {
    return {
      topBorder: 'border-t-slate-800',
      headerBg: 'bg-slate-100/80',
      regionBadge: 'border-slate-300 bg-white text-slate-700',
      pin: 'text-red-600',
      dot: 'bg-red-600',
      accentText: 'text-slate-800',
    };
  }

  return {
    topBorder: 'border-t-blue-700',
    headerBg: 'bg-blue-50/80',
    regionBadge: 'border-blue-200 bg-white text-blue-800',
    pin: 'text-blue-700',
    dot: 'bg-blue-700',
    accentText: 'text-blue-800',
  };
}

export function getPartnerTheme(
  sector: PartnerOpportunity['sector']
): PartnerTheme {
  if (sector === 'robotik') {
    return {
      topBorder: 'border-t-blue-600',
      headerBg: 'bg-blue-50/80',
      badge: 'border-blue-200 bg-blue-100/80 text-blue-900',
      accentText: 'text-blue-700',
    };
  }

  if (sector === 'savunma') {
    return {
      topBorder: 'border-t-slate-800',
      headerBg: 'bg-slate-100/80',
      badge: 'border-slate-300 bg-white text-slate-800',
      accentText: 'text-slate-800',
    };
  }

  return {
    topBorder: 'border-t-emerald-600',
    headerBg: 'bg-emerald-50/80',
    badge: 'border-emerald-200 bg-emerald-100/80 text-emerald-900',
    accentText: 'text-emerald-700',
  };
}

export function getMaPriorityTheme(priorityTier: MaPriorityTier): MaPriorityTheme {
  if (priorityTier === 'A') {
    return {
      topBorder: 'border-t-emerald-600',
      headerBg: 'bg-emerald-50/80',
      badge: 'border-emerald-300 bg-emerald-100 text-emerald-900',
      accentText: 'text-emerald-800',
    };
  }

  if (priorityTier === 'B') {
    return {
      topBorder: 'border-t-indigo-700',
      headerBg: 'bg-indigo-50/70',
      badge: 'border-indigo-200 bg-indigo-100 text-indigo-900',
      accentText: 'text-indigo-800',
    };
  }

  return {
    topBorder: 'border-t-slate-500',
    headerBg: 'bg-slate-100/80',
    badge: 'border-slate-300 bg-slate-100 text-slate-700',
    accentText: 'text-slate-700',
  };
}

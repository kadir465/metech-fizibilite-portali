import React from 'react';
import {
  Cpu,
  Crosshair,
  Gauge,
  Layers,
  Navigation,
  RefreshCw,
  Repeat,
  Shield,
  Wrench,
} from 'lucide-react';
import type { InvestmentScale, ProductCategory, RevenueModel } from '../../types/product';
import { getProductTheme } from '../../utils/theme';

type BadgeSize = 'sm' | 'md';

const SIZE_CLASSES: Record<BadgeSize, string> = {
  sm: 'px-2 py-0.5 text-[11px] gap-1',
  md: 'px-2.5 py-1 text-xs gap-1.5',
};

const ICON_CLASSES: Record<BadgeSize, string> = {
  sm: 'h-3 w-3 shrink-0',
  md: 'h-3.5 w-3.5 shrink-0',
};

interface RevenueModelBadgeProps {
  model: RevenueModel;
  category?: ProductCategory;
  label?: string;
  size?: BadgeSize;
}

const REVENUE_MODEL_CONFIG: Record<
  RevenueModel,
  { defaultLabel: string; Icon: React.ComponentType<{ className?: string }> }
> = {
  'tek-kullanimlik-sarf': {
    defaultLabel: 'Tek Kullanımlık Sarf',
    Icon: Repeat,
  },
  'periyodik-yenileme': {
    defaultLabel: 'Periyodik Yenileme',
    Icon: RefreshCw,
  },
  'coklu-adet-bant': {
    defaultLabel: 'Çoklu Adet Bant Tedariki',
    Icon: Layers,
  },
};

export const RevenueModelBadge: React.FC<RevenueModelBadgeProps> = ({
  model,
  category,
  label,
  size = 'sm',
}) => {
  const config = REVENUE_MODEL_CONFIG[model];
  const theme = getProductTheme({ revenueModel: model, category });
  const Icon = config.Icon;

  return (
    <span
      className={`inline-flex items-center rounded border font-medium leading-none ${SIZE_CLASSES[size]} ${theme.badge}`}
    >
      <Icon className={ICON_CLASSES[size]} aria-hidden="true" />
      <span>{label || config.defaultLabel}</span>
    </span>
  );
};

interface InvestmentScaleBadgeProps {
  scale: InvestmentScale;
  label?: string;
  size?: BadgeSize;
}

const INVESTMENT_SCALE_CONFIG: Record<
  InvestmentScale,
  { defaultLabel: string; className: string }
> = {
  dusuk: {
    defaultLabel: 'Düşük Sermaye',
    className: 'bg-emerald-50 text-emerald-700 border-emerald-200',
  },
  'dusuk-orta': {
    defaultLabel: 'Düşük-Orta Sermaye',
    className: 'bg-blue-50 text-blue-700 border-blue-200',
  },
  orta: {
    defaultLabel: 'Orta Sermaye',
    className: 'bg-slate-100 text-slate-700 border-slate-300',
  },
  'orta-buyuk': {
    defaultLabel: 'Orta-Büyük Sermaye',
    className: 'bg-amber-50 text-amber-700 border-amber-200',
  },
  buyuk: {
    defaultLabel: 'Büyük Sermaye',
    className: 'bg-amber-100 text-amber-800 border-amber-300',
  },
};

export const InvestmentScaleBadge: React.FC<InvestmentScaleBadgeProps> = ({
  scale,
  label,
  size = 'sm',
}) => {
  const config = INVESTMENT_SCALE_CONFIG[scale];

  return (
    <span
      className={`inline-flex items-center rounded border font-medium leading-none ${SIZE_CLASSES[size]} ${config.className}`}
    >
      <Gauge className={ICON_CLASSES[size]} aria-hidden="true" />
      <span>{label || config.defaultLabel}</span>
    </span>
  );
};

interface CategoryBadgeProps {
  category: ProductCategory;
  label?: string;
  size?: BadgeSize;
}

const CATEGORY_CONFIG: Record<
  ProductCategory,
  { defaultLabel: string; className: string; Icon: React.ComponentType<{ className?: string }> }
> = {
  'muhimmat-sarf': {
    defaultLabel: 'Mühimmat ve Yüksek Hacimli Sarf',
    className: 'bg-slate-100 text-slate-700 border-slate-200',
    Icon: Crosshair,
  },
  'taktik-iha-sarf': {
    defaultLabel: 'Taktik İHA ve EH Sarf',
    className: 'bg-blue-50 text-blue-700 border-blue-200',
    Icon: Navigation,
  },
  'yedek-parca-asinma': {
    defaultLabel: 'Aşınan ve Ömürlü Yedek Parçalar',
    className: 'bg-slate-50 text-slate-700 border-slate-300',
    Icon: Wrench,
  },
  'bant-tedariki-bilesen': {
    defaultLabel: 'Çoklu Adet Çarpanlı Bileşenler',
    className: 'bg-blue-50 text-blue-700 border-blue-200',
    Icon: Cpu,
  },
};

export const CategoryBadge: React.FC<CategoryBadgeProps> = ({
  category,
  label,
  size = 'sm',
}) => {
  const config = CATEGORY_CONFIG[category];
  const Icon = config.Icon || Shield;

  return (
    <span
      className={`inline-flex items-center rounded border font-medium leading-none ${SIZE_CLASSES[size]} ${config.className}`}
    >
      <Icon className={ICON_CLASSES[size]} aria-hidden="true" />
      <span>{label || config.defaultLabel}</span>
    </span>
  );
};

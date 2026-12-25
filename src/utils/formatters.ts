import type { NumericRange, ProductKPIs } from '../types/product';

function getFractionDigits(value: number): number {
  if (!Number.isFinite(value) || Number.isInteger(value)) {
    return 0;
  }
  const fixed = Math.abs(value).toFixed(4).replace(/0+$/, '');
  const dotIndex = fixed.indexOf('.');
  if (dotIndex === -1) {
    return 0;
  }
  const rawLength = fixed.length - dotIndex - 1;
  return Math.max(2, Math.min(4, rawLength));
}

export function formatUsd(value: number): string {
  if (!Number.isFinite(value)) {
    return '$0';
  }
  const fractionDigits = getFractionDigits(value);
  const formatted = new Intl.NumberFormat('tr-TR', {
    minimumFractionDigits: fractionDigits,
    maximumFractionDigits: fractionDigits,
  }).format(value);
  return `$${formatted}`;
}

export function formatUsdRange(range: NumericRange): string {
  if (range.min === range.max) {
    return formatUsd(range.min);
  }
  return `${formatUsd(range.min)} – ${formatUsd(range.max)}`;
}

function formatCompactUsd(value: number): string {
  if (!Number.isFinite(value)) {
    return '$0';
  }
  const abs = Math.abs(value);
  const sign = value < 0 ? '-' : '';

  const formatScaled = (scaled: number, suffix: string): string => {
    const rounded = Math.round(scaled * 10) / 10;
    const isWhole = Number.isInteger(rounded);
    const formatted = new Intl.NumberFormat('tr-TR', {
      minimumFractionDigits: 0,
      maximumFractionDigits: isWhole ? 0 : 1,
    }).format(rounded);
    return `${sign}$${formatted}${suffix}`;
  };

  if (abs >= 1_000_000_000) {
    return formatScaled(abs / 1_000_000_000, 'B');
  }
  if (abs >= 1_000_000) {
    return formatScaled(abs / 1_000_000, 'M');
  }
  if (abs >= 1_000) {
    return formatScaled(abs / 1_000, 'K');
  }
  return formatUsd(value);
}

export function formatCompactUsdRange(range: NumericRange): string {
  if (range.min === range.max) {
    return formatCompactUsd(range.min);
  }
  return `${formatCompactUsd(range.min)} – ${formatCompactUsd(range.max)}`;
}

export function formatPercentRange(range: NumericRange): string {
  const formatPct = (val: number): string =>
    new Intl.NumberFormat('tr-TR', {
      maximumFractionDigits: 1,
    }).format(val);

  if (range.min === range.max) {
    return `%${formatPct(range.min)}`;
  }
  return `%${formatPct(range.min)} – %${formatPct(range.max)}`;
}

export function formatNumber(value: number): string {
  if (!Number.isFinite(value)) {
    return '0';
  }
  return new Intl.NumberFormat('tr-TR', {
    maximumFractionDigits: 4,
  }).format(value);
}

export function formatCapacityRange(cap: ProductKPIs['monthlyCapacity']): string {
  if (cap.min === cap.max) {
    return `${formatNumber(cap.min)} ${cap.unitLabel}`;
  }
  return `${formatNumber(cap.min)} – ${formatNumber(cap.max)} ${cap.unitLabel}`;
}

export function formatPaybackRange(range: NumericRange): string {
  if (range.min === range.max) {
    return `${formatNumber(range.min)} Ay`;
  }
  return `${formatNumber(range.min)} – ${formatNumber(range.max)} Ay`;
}

export function formatAreaRange(range: NumericRange): string {
  if (range.min === range.max) {
    return `${formatNumber(range.min)} m²`;
  }
  return `${formatNumber(range.min)} – ${formatNumber(range.max)} m²`;
}

export function formatProductCode(id: string): string {
  const normalized = id.trim().replace(/^#/, '');
  const padded = /^\d+$/.test(normalized) ? normalized.padStart(2, '0') : normalized;
  return `#${padded}`;
}

const METRIC_HEADLINE_DELIMITERS = [' (', ' · ', ' bakiye', ' kesin', ';'];

export function getMetricHeadline(text: string): string {
  let cutIndex = text.length;
  for (const delim of METRIC_HEADLINE_DELIMITERS) {
    const idx = text.indexOf(delim);
    if (idx !== -1 && idx < cutIndex) {
      cutIndex = idx;
    }
  }
  const headline = text.slice(0, cutIndex).trim();
  return headline || text.trim();
}

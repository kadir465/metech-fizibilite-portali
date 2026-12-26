import React, { useEffect, useMemo, useState } from 'react';
import {
  Clock,
  SlidersHorizontal,
  TrendingUp,
} from 'lucide-react';
import type { FinancialScenario, NumericRange, Product } from '../../types/product';
import { formatNumber, formatPaybackRange, formatUsd, formatUsdRange } from '../../utils/formatters';

interface FinancialTableProps {
  product: Product;
}

type SimulatorMode = 'muhafazakar' | 'orta' | 'iyimser';

const SIMULATOR_MODES: readonly {
  key: SimulatorMode;
  label: string;
}[] = [
  { key: 'muhafazakar', label: 'Muhafazakâr' },
  { key: 'orta', label: 'Orta' },
  { key: 'iyimser', label: 'İyimser' },
];

function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * t;
}

function getSmartStep(min: number, max: number): number {
  const span = max - min;
  if (span <= 0) return 1;
  if (span <= 100) return 1;
  if (span <= 1_000) return 10;
  if (span <= 10_000) return 50;
  if (span <= 100_000) return 500;
  if (span <= 1_000_000) return 5_000;
  return 50_000;
}

function getUnitProfitRange(scenario: FinancialScenario): NumericRange {
  if (!Number.isFinite(scenario.monthlyUnits) || scenario.monthlyUnits <= 0) {
    return { min: 0, max: 0 };
  }
  return {
    min: scenario.monthlyGrossProfitUsd.min / scenario.monthlyUnits,
    max: scenario.monthlyGrossProfitUsd.max / scenario.monthlyUnits,
  };
}

function interpolateScenarios(
  sorted: FinancialScenario[],
  units: number
): { price: NumericRange; profit: NumericRange } {
  if (sorted.length === 0) {
    return {
      price: { min: 0, max: 0 },
      profit: { min: 0, max: 0 },
    };
  }

  let low = sorted[0];
  let high = sorted[sorted.length - 1];

  if (units <= sorted[0].monthlyUnits) {
    high = sorted[0];
  } else if (units >= sorted[sorted.length - 1].monthlyUnits) {
    low = sorted[sorted.length - 1];
  } else {
    for (let i = 0; i < sorted.length - 1; i++) {
      if (units >= sorted[i].monthlyUnits && units <= sorted[i + 1].monthlyUnits) {
        low = sorted[i];
        high = sorted[i + 1];
        break;
      }
    }
  }

  const span = high.monthlyUnits - low.monthlyUnits;
  const t = span > 0 ? (units - low.monthlyUnits) / span : 0;

  const lowProfit = getUnitProfitRange(low);
  const highProfit = getUnitProfitRange(high);

  return {
    price: {
      min: lerp(low.unitPriceUsd.min, high.unitPriceUsd.min, t),
      max: lerp(low.unitPriceUsd.max, high.unitPriceUsd.max, t),
    },
    profit: {
      min: lerp(lowProfit.min, highProfit.min, t),
      max: lerp(lowProfit.max, highProfit.max, t),
    },
  };
}

function formatOneDecimal(value: number): string {
  return new Intl.NumberFormat('tr-TR', {
    minimumFractionDigits: 1,
    maximumFractionDigits: 1,
  }).format(value);
}

export const FinancialTable: React.FC<FinancialTableProps> = ({ product }) => {
  const sortedScenarios = useMemo(
    () => [...product.scenarios].sort((a, b) => a.monthlyUnits - b.monthlyUnits),
    [product.scenarios]
  );

  const minUnits = sortedScenarios[0]?.monthlyUnits ?? 0;
  const maxUnits = sortedScenarios[sortedScenarios.length - 1]?.monthlyUnits ?? 0;
  const defaultUnits =
    sortedScenarios[Math.floor(Math.max(0, sortedScenarios.length - 1) / 2)]
      ?.monthlyUnits ?? minUnits;
  const unitLabel = sortedScenarios[0]?.unitLabel ?? product.kpis.monthlyCapacity.unitLabel;
  const sliderStep = getSmartStep(minUnits, maxUnits);

  const fixedOpexRange = product.serialProductionCosts?.summary.monthlyFixedOpexUsd ?? null;
  const hasRealOpex = fixedOpexRange !== null;

  const [selectedUnits, setSelectedUnits] = useState<number>(defaultUnits);
  const [mode, setMode] = useState<SimulatorMode>('orta');
  const [includeWorkingCapital, setIncludeWorkingCapital] = useState<boolean>(false);
  const [opexPct, setOpexPct] = useState<number>(22);
  const [taxPct, setTaxPct] = useState<number>(25);
  const [rampUpMonths, setRampUpMonths] = useState<number>(3);

  useEffect(() => {
    setSelectedUnits(defaultUnits);
    setMode('orta');
    setIncludeWorkingCapital(false);
    setOpexPct(22);
    setTaxPct(25);
    setRampUpMonths(3);
  }, [product.id, defaultUnits]);

  const clampedUnits = Math.min(maxUnits, Math.max(minUnits, selectedUnits));

  const simulation = useMemo(() => {
    const { price, profit } = interpolateScenarios(sortedScenarios, clampedUnits);

    let unitRevenue = 0;
    let unitProfit = 0;
    let capexBasis = 0;
    let workingCapitalBasis = 0;
    let fixedOpexBasis = 0;

    if (mode === 'muhafazakar') {
      unitRevenue = price.min;
      unitProfit = profit.min;
      capexBasis = product.kpis.capexUsd.max;
      workingCapitalBasis = product.kpis.workingCapital6MoUsd.max;
      fixedOpexBasis = fixedOpexRange ? fixedOpexRange.max : 0;
    } else if (mode === 'iyimser') {
      unitRevenue = price.max;
      unitProfit = profit.max;
      capexBasis = product.kpis.capexUsd.min;
      workingCapitalBasis = product.kpis.workingCapital6MoUsd.min;
      fixedOpexBasis = fixedOpexRange ? fixedOpexRange.min : 0;
    } else {
      unitRevenue = (price.min + price.max) / 2;
      unitProfit = (profit.min + profit.max) / 2;
      capexBasis = (product.kpis.capexUsd.min + product.kpis.capexUsd.max) / 2;
      workingCapitalBasis =
        (product.kpis.workingCapital6MoUsd.min + product.kpis.workingCapital6MoUsd.max) /
        2;
      fixedOpexBasis = fixedOpexRange
        ? (fixedOpexRange.min + fixedOpexRange.max) / 2
        : 0;
    }

    const totalInvestment =
      capexBasis + (includeWorkingCapital ? workingCapitalBasis : 0);

    const monthlyRevenue = clampedUnits * unitRevenue;
    const monthlyGrossProfit = clampedUnits * unitProfit;
    const monthlyOpex = hasRealOpex
      ? fixedOpexBasis
      : monthlyGrossProfit * (opexPct / 100);
    const monthlyEbitda = monthlyGrossProfit - monthlyOpex;
    const monthlyTax = monthlyEbitda > 0 ? monthlyEbitda * (taxPct / 100) : 0;
    const monthlyNetProfit = monthlyEbitda - monthlyTax;

    const annualRevenue = monthlyRevenue * 12;
    const annualGrossProfit = monthlyGrossProfit * 12;
    const annualNetProfit = monthlyNetProfit * 12;

    const grossMarginPct =
      annualRevenue > 0 ? (annualGrossProfit / annualRevenue) * 100 : 0;
    const netMarginPct =
      annualRevenue > 0 ? (annualNetProfit / annualRevenue) * 100 : 0;
    const paybackMonths =
      monthlyNetProfit > 0 ? totalInvestment / monthlyNetProfit + rampUpMonths : null;

    return {
      totalInvestment: Math.round(totalInvestment),
      monthlyOpex: Math.round(monthlyOpex),
      monthlyEbitda: Math.round(monthlyEbitda),
      annualRevenue: Math.round(annualRevenue),
      annualProfit: Math.round(annualGrossProfit),
      annualNetProfit: Math.round(annualNetProfit),
      effectiveMarginPct: grossMarginPct,
      netMarginPct,
      paybackMonths,
    };
  }, [
    sortedScenarios,
    clampedUnits,
    mode,
    product.kpis.capexUsd,
    product.kpis.workingCapital6MoUsd,
    fixedOpexRange,
    hasRealOpex,
    includeWorkingCapital,
    opexPct,
    taxPct,
    rampUpMonths,
  ]);

  return (
    <div className="space-y-4">
      {/* Canlı Kârlılık Simülatörü */}
      {sortedScenarios.length > 0 && (
        <div className="rounded-lg border border-slate-200/90 bg-white p-5 shadow-sm print:hidden">
          <div className="flex flex-col gap-3 border-b border-slate-100 pb-4 md:flex-row md:items-center md:justify-between">
            <div className="flex items-center gap-2.5">
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md border border-blue-200 bg-blue-50 text-blue-700">
                <SlidersHorizontal className="h-4 w-4" aria-hidden="true" />
              </span>
              <div>
                <h3 className="text-sm font-semibold text-slate-900">
                  Canlı Kârlılık Simülatörü
                </h3>
                <p className="text-xs text-slate-500">
                  {product.scenarioBasisNote} — aylık üretim adedi ve varsayım bandına göre canlı hesaplama
                </p>
              </div>
            </div>

            <div
              className="inline-flex rounded-md border border-slate-200 bg-slate-100 p-0.5 self-start md:self-auto"
              role="group"
              aria-label="Simülasyon modu"
            >
              {SIMULATOR_MODES.map((item) => {
                const isActive = mode === item.key;
                return (
                  <button
                    key={item.key}
                    type="button"
                    onClick={() => setMode(item.key)}
                    aria-pressed={isActive}
                    className={`rounded px-3 py-1.5 text-xs font-semibold transition-colors ${
                      isActive
                        ? 'bg-slate-900 text-white shadow-sm'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    {item.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-4 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <label
                htmlFor={`sim-units-${product.id}`}
                className="text-xs font-semibold uppercase tracking-wider text-slate-600"
              >
                Hedef Aylık Üretim
              </label>
              <span className="font-mono tabular-nums rounded border border-blue-200 bg-blue-50 px-2.5 py-1 text-sm font-bold text-blue-800">
                {formatNumber(clampedUnits)} {unitLabel} / ay
              </span>
            </div>

            <input
              id={`sim-units-${product.id}`}
              type="range"
              min={minUnits}
              max={maxUnits}
              step={sliderStep}
              value={clampedUnits}
              disabled={minUnits === maxUnits}
              onChange={(event) => setSelectedUnits(Number(event.target.value))}
              className="h-2 w-full cursor-pointer appearance-none rounded-lg bg-slate-200 accent-blue-700 disabled:cursor-not-allowed"
            />

            <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] text-slate-500">
              <span className="font-mono tabular-nums">
                {formatNumber(minUnits)} {unitLabel}
              </span>
              <div className="flex flex-wrap items-center gap-1.5">
                {sortedScenarios.map((scenario, idx) => {
                  const isCurrent = clampedUnits === scenario.monthlyUnits;
                  return (
                    <button
                      key={`${scenario.tierName}-${idx}`}
                      type="button"
                      onClick={() => setSelectedUnits(scenario.monthlyUnits)}
                      className={`font-mono tabular-nums rounded border px-2 py-0.5 text-[11px] font-medium transition-colors ${
                        isCurrent
                          ? 'border-blue-600 bg-blue-50 text-blue-800'
                          : 'border-slate-200 bg-slate-50 text-slate-600 hover:border-slate-300 hover:bg-slate-100'
                      }`}
                    >
                      {scenario.tierName} ({formatNumber(scenario.monthlyUnits)})
                    </button>
                  );
                })}
              </div>
              <span className="font-mono tabular-nums">
                {formatNumber(maxUnits)} {unitLabel}
              </span>
            </div>
          </div>

          {/* Gerçekçi geri dönüş varsayımları */}
          <div className="mt-4 rounded-md border border-slate-200 bg-slate-50/80 p-3.5">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200/80 pb-2.5">
              <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-600">
                Net Geri Dönüş Varsayımları
              </span>
              <label className="inline-flex cursor-pointer items-center gap-2 text-xs font-medium text-slate-700">
                <input
                  type="checkbox"
                  checked={includeWorkingCapital}
                  onChange={(event) => setIncludeWorkingCapital(event.target.checked)}
                  className="h-3.5 w-3.5 rounded border-slate-300 text-blue-700 accent-blue-700"
                />
                <span>İlk 6 ay işletme sermayesini yatırıma ekle</span>
              </label>
            </div>

            <div className="mt-3 grid grid-cols-1 gap-4 sm:grid-cols-3">
              {hasRealOpex ? (
                <div className="space-y-1">
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-slate-600">Sabit Fabrika OPEX (Bölüm 05)</span>
                    <span className="font-mono tabular-nums font-semibold text-blue-800">
                      {formatUsd(simulation.monthlyOpex)}/ay
                    </span>
                  </div>
                  <p className="text-[11px] leading-snug text-slate-500">
                    Gerçek aylık sabit gider bandına bağlı ({formatUsdRange(fixedOpexRange!)}).
                  </p>
                </div>
              ) : (
                <div className="space-y-1.5">
                  <div className="flex items-center justify-between text-xs">
                    <label htmlFor={`sim-opex-${product.id}`} className="text-slate-600">
                      Genel Gider (Brüt Kârın)
                    </label>
                    <span className="font-mono tabular-nums font-semibold text-slate-900">
                      %{opexPct}
                    </span>
                  </div>
                  <input
                    id={`sim-opex-${product.id}`}
                    type="range"
                    min={0}
                    max={60}
                    step={2}
                    value={opexPct}
                    onChange={(event) => setOpexPct(Number(event.target.value))}
                    className="h-1.5 w-full cursor-pointer appearance-none rounded-lg bg-slate-200 accent-slate-700"
                  />
                </div>
              )}

              <div className="space-y-1.5">
                <div className="flex items-center justify-between text-xs">
                  <label htmlFor={`sim-tax-${product.id}`} className="text-slate-600">
                    Kurumlar Vergisi
                  </label>
                  <span className="font-mono tabular-nums font-semibold text-slate-900">
                    %{taxPct}
                  </span>
                </div>
                <input
                  id={`sim-tax-${product.id}`}
                  type="range"
                  min={0}
                  max={35}
                  step={5}
                  value={taxPct}
                  onChange={(event) => setTaxPct(Number(event.target.value))}
                  className="h-1.5 w-full cursor-pointer appearance-none rounded-lg bg-slate-200 accent-slate-700"
                />
              </div>

              <div className="space-y-1.5">
                <div className="flex items-center justify-between text-xs">
                  <label htmlFor={`sim-ramp-${product.id}`} className="text-slate-600">
                    Üretime Alışma (Ramp-up)
                  </label>
                  <span className="font-mono tabular-nums font-semibold text-slate-900">
                    {rampUpMonths} Ay
                  </span>
                </div>
                <input
                  id={`sim-ramp-${product.id}`}
                  type="range"
                  min={0}
                  max={12}
                  step={1}
                  value={rampUpMonths}
                  onChange={(event) => setRampUpMonths(Number(event.target.value))}
                  className="h-1.5 w-full cursor-pointer appearance-none rounded-lg bg-slate-200 accent-slate-700"
                />
              </div>
            </div>
          </div>

          <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
            <div className="rounded-md border border-slate-200/90 bg-slate-50 p-4">
              <div className="flex items-center justify-between gap-2">
                <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                  Yıllık Ciro
                </span>
                <TrendingUp className="h-3.5 w-3.5 text-slate-500" aria-hidden="true" />
              </div>
              <p className="font-mono tabular-nums mt-2 text-lg font-bold tracking-tight text-slate-900">
                {formatUsd(simulation.annualRevenue)}
              </p>
              <p className="mt-0.5 text-[11px] text-slate-500">
                12 aylık tahmini satış hacmi
              </p>
            </div>

            <div className="rounded-md border border-slate-200/90 bg-slate-50 p-4">
              <div className="flex items-center justify-between gap-2">
                <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                  Yıllık Brüt Kâr
                </span>
                <TrendingUp className="h-3.5 w-3.5 text-slate-500" aria-hidden="true" />
              </div>
              <p className="font-mono tabular-nums mt-2 text-lg font-bold tracking-tight text-slate-900">
                {formatUsd(simulation.annualProfit)}
              </p>
              <p className="font-mono tabular-nums mt-0.5 text-[11px] font-medium text-slate-600">
                Brüt marj: %{formatOneDecimal(simulation.effectiveMarginPct)}
              </p>
            </div>

            <div className="rounded-md border border-emerald-200 bg-emerald-50/70 p-4">
              <div className="flex items-center justify-between gap-2">
                <span className="text-[11px] font-semibold uppercase tracking-wider text-emerald-800">
                  Yıllık Net Kâr
                </span>
                <TrendingUp className="h-3.5 w-3.5 text-emerald-700" aria-hidden="true" />
              </div>
              <p className="font-mono tabular-nums mt-2 text-lg font-bold tracking-tight text-emerald-700">
                {formatUsd(simulation.annualNetProfit)}
              </p>
              <p className="font-mono tabular-nums mt-0.5 text-[11px] font-medium text-emerald-800">
                Net marj: %{formatOneDecimal(simulation.netMarginPct)}
              </p>
            </div>

            <div className="rounded-md border border-amber-200 bg-amber-50/60 p-4">
              <div className="flex items-center justify-between gap-2">
                <span className="text-[11px] font-semibold uppercase tracking-wider text-amber-900">
                  Tahmini Geri Dönüş (Net)
                </span>
                <Clock className="h-3.5 w-3.5 text-amber-700" aria-hidden="true" />
              </div>
              <p className="font-mono tabular-nums mt-2 text-lg font-bold tracking-tight text-slate-900">
                {simulation.paybackMonths !== null
                  ? `${formatOneDecimal(simulation.paybackMonths)} Ay`
                  : '—'}
              </p>
              <p className="font-mono tabular-nums mt-0.5 text-[11px] text-amber-900/80">
                Yatırım: {formatUsd(simulation.totalInvestment)}
              </p>
              <p className="font-mono tabular-nums mt-0.5 text-[10px] font-medium text-slate-600">
                Üst kart bandı: {formatPaybackRange(product.kpis.paybackMonths)}
              </p>
            </div>
          </div>

          <p className="mt-3 text-[11px] leading-relaxed text-slate-500">
            Hesap yöntemi: <span className="font-medium text-slate-700">Toplam Yatırım</span>{' '}
            ({includeWorkingCapital ? 'CAPEX + 6 aylık işletme sermayesi' : 'yalnızca CAPEX'}) ÷{' '}
            <span className="font-medium text-slate-700">aylık net kâr</span>{' '}
            ({hasRealOpex ? 'Brüt kâr − Bölüm 05 sabit OPEX' : `Brüt kâr − %${opexPct} genel gider`} ve %{taxPct} kurumlar vergisi sonrası) +{' '}
            <span className="font-medium text-slate-700">{rampUpMonths} ay</span>{' '}
            üretime alışma süresi.
          </p>
        </div>
      )}

      <div className="overflow-hidden rounded-lg border border-slate-200/90 bg-white shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[760px] border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-900 text-xs font-semibold uppercase tracking-wider text-white">
                <th scope="col" className="px-4 py-3.5">
                  Ölçek Senaryosu
                </th>
                <th scope="col" className="px-4 py-3.5 text-right">
                  Aylık Adet
                </th>
                <th scope="col" className="px-4 py-3.5 text-right">
                  Birim Maliyet
                </th>
                <th scope="col" className="px-4 py-3.5 text-right">
                  Birim Satış Fiyatı Bandı
                </th>
                <th scope="col" className="px-4 py-3.5 text-right">
                  Aylık Ciro Bandı
                </th>
                <th scope="col" className="px-4 py-3.5 text-right">
                  Tahmini Aylık Brüt Kâr
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              {product.scenarios.map((scenario, index) => (
                <tr
                  key={`${scenario.tierName}-${index}`}
                  className="transition-colors hover:bg-slate-50/80"
                >
                  <td className="px-4 py-3.5 font-semibold text-slate-900">
                    {scenario.tierName}
                  </td>
                  <td className="font-mono tabular-nums whitespace-nowrap px-4 py-3.5 text-right text-slate-700">
                    {formatNumber(scenario.monthlyUnits)} {scenario.unitLabel}
                  </td>
                  <td className="font-mono tabular-nums whitespace-nowrap px-4 py-3.5 text-right text-slate-700">
                    {formatUsdRange(scenario.unitCostUsd)}
                  </td>
                  <td className="font-mono tabular-nums whitespace-nowrap px-4 py-3.5 text-right text-slate-800">
                    {formatUsdRange(scenario.unitPriceUsd)}
                  </td>
                  <td className="font-mono tabular-nums whitespace-nowrap px-4 py-3.5 text-right font-medium text-slate-900">
                    {formatUsdRange(scenario.monthlyRevenueUsd)}
                  </td>
                  <td className="font-mono tabular-nums whitespace-nowrap px-4 py-3.5 text-right font-semibold text-emerald-700">
                    {formatUsdRange(scenario.monthlyGrossProfitUsd)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

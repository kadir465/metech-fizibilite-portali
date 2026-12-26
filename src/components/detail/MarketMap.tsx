import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Building2, Globe2, Scale, Target } from 'lucide-react';
import type { Product } from '../../types/product';
import {
  findCompanyByBuyerLabel,
  getCompaniesForProduct,
} from '../../data/companies';

interface MarketMapProps {
  product: Product;
}

export const MarketMap: React.FC<MarketMapProps> = ({ product }) => {
  const { market } = product;

  const buyerEntries = market.trBuyers.map((buyer) => ({
    buyer,
    matchedCompany: findCompanyByBuyerLabel(buyer),
  }));
  const hasLinkedBuyer = buyerEntries.some((entry) => Boolean(entry.matchedCompany));

  const globalEntries = market.globalTargets.map((target) => ({
    target,
    matchedCompany: findCompanyByBuyerLabel(target),
  }));
  const linkedGlobalSlugs = new Set<string>();
  for (const entry of globalEntries) {
    if (entry.matchedCompany) {
      linkedGlobalSlugs.add(entry.matchedCompany.slug);
    }
  }
  const extraEuCompanies = getCompaniesForProduct(product.id, 'avrupa').filter(
    (company) => !linkedGlobalSlugs.has(company.slug)
  );
  const hasLinkedGlobal = linkedGlobalSlugs.size > 0 || extraEuCompanies.length > 0;

  const totalTargets = market.trBuyers.length + market.globalTargets.length;

  return (
    <div className="space-y-4">
      <div className="rounded-xl border-2 border-emerald-500 bg-emerald-50/40 p-3 shadow-sm ring-4 ring-emerald-500/10 sm:p-4">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="inline-flex items-center gap-1.5 rounded-md border border-emerald-600 bg-emerald-600 px-2.5 py-1 text-xs font-semibold uppercase tracking-wide text-white">
              <Target className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>Hedef Müşteri &amp; Satış Fırsatları</span>
            </span>
            <span className="text-xs text-emerald-900">
              Bu ürünü yurt içinde ve global pazarda talep eden ana yükleniciler ve potansiyel alıcılar.
            </span>
          </div>
          <span className="font-mono tabular-nums rounded border border-emerald-300 bg-white px-2 py-0.5 text-[11px] font-semibold text-emerald-800">
            {totalTargets} hedef
          </span>
        </div>

        {product.customerPriority && (
          <div className="mb-4 break-inside-avoid rounded-lg border border-emerald-200 bg-white p-4 shadow-sm">
            <div className="space-y-2.5">
              <div className="flex flex-col gap-2 sm:flex-row sm:items-start">
                <span className="inline-flex shrink-0 items-center self-start whitespace-nowrap rounded border border-emerald-200 bg-emerald-100 px-2.5 py-1 text-[11px] font-semibold leading-none text-emerald-900">
                  {product.customerPriority.phase1Label}
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {product.customerPriority.phase1Buyers.map((buyer, index) => {
                    const matched = findCompanyByBuyerLabel(buyer);
                    return matched ? (
                      <Link
                        key={`p1-${buyer}-${index}`}
                        to={`/sirket/${matched.slug}`}
                        title={`${matched.name} — Tedarikçi fizibilite profilini incele`}
                        className="inline-flex items-center gap-1 rounded border border-emerald-200 bg-emerald-50/70 px-2 py-0.5 text-xs font-medium text-emerald-900 transition-colors hover:border-emerald-500 hover:bg-emerald-100"
                      >
                        <span>{buyer}</span>
                        <ArrowUpRight className="h-3 w-3 shrink-0" aria-hidden="true" />
                      </Link>
                    ) : (
                      <span
                        key={`p1-${buyer}-${index}`}
                        className="inline-flex items-center rounded border border-slate-200 bg-slate-50 px-2 py-0.5 text-xs font-medium text-slate-700"
                      >
                        {buyer}
                      </span>
                    );
                  })}
                </div>
              </div>

              <div className="flex flex-col gap-2 sm:flex-row sm:items-start">
                <span className="inline-flex shrink-0 items-center self-start whitespace-nowrap rounded border border-indigo-200 bg-indigo-100 px-2.5 py-1 text-[11px] font-semibold leading-none text-indigo-900">
                  {product.customerPriority.phase2Label}
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {product.customerPriority.phase2Buyers.map((buyer, index) => {
                    const matched = findCompanyByBuyerLabel(buyer);
                    return matched ? (
                      <Link
                        key={`p2-${buyer}-${index}`}
                        to={`/sirket/${matched.slug}`}
                        title={`${matched.name} — Tedarikçi fizibilite profilini incele`}
                        className="inline-flex items-center gap-1 rounded border border-indigo-200 bg-indigo-50/70 px-2 py-0.5 text-xs font-medium text-indigo-900 transition-colors hover:border-indigo-500 hover:bg-indigo-100"
                      >
                        <span>{buyer}</span>
                        <ArrowUpRight className="h-3 w-3 shrink-0" aria-hidden="true" />
                      </Link>
                    ) : (
                      <span
                        key={`p2-${buyer}-${index}`}
                        className="inline-flex items-center rounded border border-slate-200 bg-slate-50 px-2 py-0.5 text-xs font-medium text-slate-700"
                      >
                        {buyer}
                      </span>
                    );
                  })}
                </div>
              </div>
            </div>

            <p className="mt-3 border-t border-slate-100 pt-2.5 text-xs leading-relaxed text-slate-600">
              {product.customerPriority.rationale}
            </p>
          </div>
        )}

        <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
          <div className="break-inside-avoid rounded-lg border border-emerald-200 bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between gap-2 border-b border-slate-100 pb-3">
            <div className="flex items-center gap-2">
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md border border-blue-200 bg-blue-50 text-blue-700">
                <Building2 className="h-4 w-4" aria-hidden="true" />
              </span>
              <h3 className="text-sm font-semibold text-slate-900">
                Türkiye Potansiyel Alıcıları
              </h3>
            </div>
            <span className="font-mono tabular-nums rounded border border-slate-200 bg-slate-50 px-2 py-0.5 text-[11px] font-medium text-slate-600">
              {market.trBuyers.length} hedef
            </span>
          </div>
          {hasLinkedBuyer && (
            <p className="mt-2.5 text-xs text-slate-500">
              Bağlantılı şirketlerin tedarikçi profiline tıklayarak geçebilirsiniz.
            </p>
          )}
          <div className="mt-3.5 flex flex-wrap gap-2">
            {buyerEntries.map(({ buyer, matchedCompany }, index) =>
              matchedCompany ? (
                <Link
                  key={`${buyer}-${index}`}
                  to={`/sirket/${matchedCompany.slug}`}
                  title={`${matchedCompany.name} — Tedarikçi fizibilite profilini incele`}
                  className="inline-flex items-center gap-1 rounded-md border border-blue-200 bg-blue-50/80 px-3 py-1.5 text-sm font-medium text-blue-800 transition-colors hover:border-blue-600 hover:bg-blue-100/80"
                >
                  <span>{buyer}</span>
                  <ArrowUpRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                </Link>
              ) : (
                <span
                  key={`${buyer}-${index}`}
                  className="inline-flex items-center rounded-md border border-slate-200 bg-slate-50 px-3 py-1.5 text-sm font-medium text-slate-600"
                >
                  {buyer}
                </span>
              )
            )}
          </div>
        </div>

        <div className="break-inside-avoid rounded-lg border border-emerald-200 bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between gap-2 border-b border-slate-100 pb-3">
            <div className="flex items-center gap-2">
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md border border-emerald-200 bg-emerald-50 text-emerald-700">
                <Globe2 className="h-4 w-4" aria-hidden="true" />
              </span>
              <h3 className="text-sm font-semibold text-slate-900">
                Global Pazar ve Hedef Firmalar
              </h3>
            </div>
            <span className="font-mono tabular-nums rounded border border-slate-200 bg-slate-50 px-2 py-0.5 text-[11px] font-medium text-slate-600">
              {market.globalTargets.length} hedef
            </span>
          </div>
          {hasLinkedGlobal && (
            <p className="mt-2.5 text-xs text-slate-500">
              Bağlantılı şirketlerin tedarikçi profiline tıklayarak geçebilirsiniz.
            </p>
          )}
          <div className="mt-3.5 flex flex-wrap gap-2">
            {globalEntries.map(({ target, matchedCompany }, index) =>
              matchedCompany ? (
                <Link
                  key={`${target}-${index}`}
                  to={`/sirket/${matchedCompany.slug}`}
                  title={`${matchedCompany.name} — Tedarikçi fizibilite profilini incele`}
                  className="inline-flex items-center gap-1 rounded-md border border-emerald-200 bg-emerald-50/80 px-3 py-1.5 text-sm font-medium text-emerald-800 transition-colors hover:border-emerald-600 hover:bg-emerald-100/80"
                >
                  <span>{target}</span>
                  <ArrowUpRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                </Link>
              ) : (
                <span
                  key={`${target}-${index}`}
                  className="inline-flex items-center rounded-md border border-slate-200 bg-slate-50 px-3 py-1.5 text-sm font-medium text-slate-600"
                >
                  {target}
                </span>
              )
            )}
          </div>
          {extraEuCompanies.length > 0 && (
            <div className="mt-4 border-t border-slate-100 pt-3">
              <p className="text-xs font-semibold text-slate-600">
                Bu Ürünü Tedarik Eden Avrupa &amp; NATO Şirketleri
              </p>
              <div className="mt-2.5 flex flex-wrap gap-2">
                {extraEuCompanies.map((company) => {
                  const isDoorOpener = company.doorOpenerProductIds.includes(
                    product.id
                  );
                  return (
                    <Link
                      key={company.id}
                      to={`/sirket/${company.slug}`}
                      title={
                        isDoorOpener
                          ? `${company.name} — Kapı Açıcı ürün (tedarikçi profilini incele)`
                          : `${company.name} — Tedarikçi fizibilite profilini incele`
                      }
                      className="inline-flex items-center gap-1.5 rounded-md border border-emerald-200 bg-emerald-50/80 px-3 py-1.5 text-sm font-medium text-emerald-800 transition-colors hover:border-emerald-600 hover:bg-emerald-100/80"
                    >
                      <span>{company.shortName}</span>
                      {isDoorOpener && (
                        <span className="rounded border border-amber-300 bg-amber-50 px-1.5 py-0.5 text-[10px] font-semibold leading-none text-amber-800">
                          Kapı Açıcı
                        </span>
                      )}
                      <ArrowUpRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    </Link>
                  );
                })}
              </div>
            </div>
          )}
        </div>
        </div>
      </div>

      <div className="break-inside-avoid rounded-lg border border-slate-200/90 border-l-4 border-l-slate-900 bg-white p-5 shadow-sm">
        <div className="flex items-center gap-2">
          <Scale className="h-4 w-4 shrink-0 text-slate-700" aria-hidden="true" />
          <h3 className="text-sm font-semibold text-slate-900">
            Rakipler ve Farklılaşma Stratejisi
          </h3>
        </div>
        <p className="mt-2.5 text-sm leading-relaxed text-slate-700">
          {market.competitorsAndDifferentiation}
        </p>
      </div>
    </div>
  );
};

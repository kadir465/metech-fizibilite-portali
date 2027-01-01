import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  Briefcase,
  Building2,
  Handshake,
  LayoutGrid,
  Scale,
  Shield,
} from 'lucide-react';
import { useCompare } from '../../context/CompareContext';

export const Navbar: React.FC = () => {
  const { pathname } = useLocation();
  const { selectedIds, maxItems } = useCompare();

  const isCatalogActive = pathname === '/' || pathname.startsWith('/urun/');
  const isCompaniesActive =
    pathname === '/sirketler' || pathname.startsWith('/sirket/');
  const isPartnersActive =
    pathname === '/bayilikler' || pathname.startsWith('/bayilik/');
  const isMaActive =
    pathname === '/satin-alma' || pathname.startsWith('/satin-alma/');
  const isCompareActive = pathname === '/karsilastir';

  return (
    <header className="sticky top-0 z-40 border-b border-slate-800 bg-slate-900 text-white print:hidden">
      <div className="mx-auto flex max-w-7xl flex-col px-4 sm:px-6 md:h-16 md:flex-row md:items-center md:justify-between md:gap-4 lg:px-8">
        <div className="flex h-12 items-center justify-between gap-3 md:h-auto md:min-w-0">
          <Link
            to="/"
            className="flex min-w-0 items-center gap-2.5 text-white transition-opacity hover:opacity-90 sm:gap-3"
          >
            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md border border-slate-700 bg-slate-800 text-blue-400 md:h-9 md:w-9">
              <Shield className="h-4 w-4 md:h-5 md:w-5" strokeWidth={1.8} aria-hidden="true" />
            </span>
            <span className="flex min-w-0 flex-col leading-tight">
              <span className="truncate text-sm font-semibold tracking-tight sm:text-base">
                Savunma &amp; Robotik Fizibilite Portalı
              </span>
              <span className="hidden truncate text-[11px] font-medium text-slate-400 md:block">
                Stratejik Üretim ve Yatırım Karar Platformu
              </span>
            </span>
          </Link>
        </div>

        <nav
          className="flex w-full shrink-0 items-center justify-between gap-1 overflow-x-auto border-t border-slate-800/90 py-1.5 md:w-auto md:justify-end md:gap-2 md:overflow-visible md:border-t-0 md:py-0"
          aria-label="Ana navigasyon"
        >
          <Link
            to="/"
            className={`inline-flex shrink-0 items-center gap-1.5 rounded-md px-2.5 py-1.5 text-xs font-medium transition-colors md:px-3 md:py-2 md:text-sm ${
              isCatalogActive
                ? 'bg-slate-800 text-white ring-1 ring-inset ring-slate-700'
                : 'text-slate-300 hover:bg-slate-800/70 hover:text-white'
            }`}
          >
            <LayoutGrid className="h-3.5 w-3.5 shrink-0 md:h-4 md:w-4" aria-hidden="true" />
            <span className="hidden sm:inline">Ürün Kataloğu</span>
            <span className="sm:hidden">Katalog</span>
          </Link>

          <Link
            to="/sirketler"
            className={`inline-flex shrink-0 items-center gap-1.5 rounded-md px-2.5 py-1.5 text-xs font-medium transition-colors md:px-3 md:py-2 md:text-sm ${
              isCompaniesActive
                ? 'bg-slate-800 text-white ring-1 ring-inset ring-slate-700'
                : 'text-slate-300 hover:bg-slate-800/70 hover:text-white'
            }`}
          >
            <Building2 className="h-3.5 w-3.5 shrink-0 md:h-4 md:w-4" aria-hidden="true" />
            <span>Şirketler</span>
          </Link>

          <Link
            to="/bayilikler"
            className={`inline-flex shrink-0 items-center gap-1.5 rounded-md px-2.5 py-1.5 text-xs font-medium transition-colors md:px-3 md:py-2 md:text-sm ${
              isPartnersActive
                ? 'bg-slate-800 text-white ring-1 ring-inset ring-slate-700'
                : 'text-slate-300 hover:bg-slate-800/70 hover:text-white'
            }`}
          >
            <Handshake className="h-3.5 w-3.5 shrink-0 md:h-4 md:w-4" aria-hidden="true" />
            <span className="hidden lg:inline">Bayilik &amp; Partnerlik</span>
            <span className="lg:hidden">Bayilik</span>
          </Link>

          <Link
            to="/satin-alma"
            className={`inline-flex shrink-0 items-center gap-1.5 rounded-md px-2.5 py-1.5 text-xs font-medium transition-colors md:px-3 md:py-2 md:text-sm ${
              isMaActive
                ? 'bg-slate-800 text-white ring-1 ring-inset ring-slate-700'
                : 'text-slate-300 hover:bg-slate-800/70 hover:text-white'
            }`}
          >
            <Briefcase className="h-3.5 w-3.5 shrink-0 md:h-4 md:w-4" aria-hidden="true" />
            <span className="hidden xl:inline">Satın Alma (M&amp;A)</span>
            <span className="hidden sm:inline xl:hidden">Satın Alma</span>
            <span className="sm:hidden">M&amp;A</span>
          </Link>

          <Link
            to="/karsilastir"
            className={`inline-flex shrink-0 items-center gap-1.5 rounded-md px-2.5 py-1.5 text-xs font-medium transition-colors md:px-3 md:py-2 md:text-sm ${
              isCompareActive
                ? 'bg-blue-700 text-white ring-1 ring-inset ring-blue-600'
                : 'text-slate-300 hover:bg-slate-800/70 hover:text-white'
            }`}
          >
            <Scale className="h-3.5 w-3.5 shrink-0 md:h-4 md:w-4" aria-hidden="true" />
            <span className="hidden sm:inline">Karşılaştır</span>
            <span
              className={`font-mono tabular-nums rounded px-1.5 py-0.5 text-[11px] font-semibold leading-none ${
                selectedIds.length > 0
                  ? isCompareActive
                    ? 'bg-white text-blue-800'
                    : 'bg-blue-600 text-white'
                  : 'bg-slate-800 text-slate-300'
              }`}
              aria-label={`Seçili ürün sayısı ${selectedIds.length} / ${maxItems}`}
            >
              {selectedIds.length}/{maxItems}
            </span>
          </Link>
        </nav>
      </div>
    </header>
  );
};

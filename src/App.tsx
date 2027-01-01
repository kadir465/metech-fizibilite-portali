import React, { useEffect } from 'react';
import {
  BrowserRouter,
  Navigate,
  Route,
  Routes,
  useLocation,
} from 'react-router-dom';
import { CompareProvider } from './context/CompareContext';
import { Navbar } from './components/layout/Navbar';
import { HomePage } from './pages/HomePage';
import { ProductDetailPage } from './pages/ProductDetailPage';
import { ComparePage } from './pages/ComparePage';
import { CompaniesPage } from './pages/CompaniesPage';
import { CompanyDetailPage } from './pages/CompanyDetailPage';
import { PartnersPage } from './pages/PartnersPage';
import { PartnerDetailPage } from './pages/PartnerDetailPage';
import { MaOpportunitiesPage } from './pages/MaOpportunitiesPage';
import { MaTargetDetailPage } from './pages/MaTargetDetailPage';

const ScrollToTop: React.FC = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
};

export function App() {
  return (
    <BrowserRouter basename={import.meta.env.BASE_URL}>
      <CompareProvider>
        <ScrollToTop />
        <div className="flex min-h-screen flex-col bg-[#EBF0F5] text-slate-900">
          <Navbar />
          <main className="flex-1">
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/urun/:slug" element={<ProductDetailPage />} />
              <Route path="/sirketler" element={<CompaniesPage />} />
              <Route path="/sirket/:slug" element={<CompanyDetailPage />} />
              <Route path="/bayilikler" element={<PartnersPage />} />
              <Route path="/bayilik/:slug" element={<PartnerDetailPage />} />
              <Route path="/satin-alma" element={<MaOpportunitiesPage />} />
              <Route path="/satin-alma/:slug" element={<MaTargetDetailPage />} />
              <Route path="/karsilastir" element={<ComparePage />} />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </main>
          <footer className="mt-12 border-t border-slate-200 bg-white">
            <div className="mx-auto flex max-w-7xl flex-col gap-2 px-4 py-5 text-xs text-slate-500 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
              <p className="font-medium text-slate-700">
                Savunma Sanayii ve Robotik Üretim Fizibilite Portalı
              </p>
              <p>
                Tüm finansal veriler ve kapasite aralıkları Ön Fizibilite Tahmini
                niteliğindedir; yatırım kararı öncesi güncel tekliflerle doğrulanmalıdır.
              </p>
            </div>
          </footer>
        </div>
      </CompareProvider>
    </BrowserRouter>
  );
}

export default App;

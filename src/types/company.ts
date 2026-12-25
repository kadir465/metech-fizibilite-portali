export type CompanyRegion = 'turkiye' | 'avrupa';

export type EntryDifficultyLevel =
  | 'dusuk'
  | 'dusuk-orta'
  | 'orta'
  | 'orta-yuksek'
  | 'yuksek';

export interface InHouseProduct {
  name: string;
  priceBand: string;
}

export interface OutsourcedProcurementItem {
  name: string;
  matchedProductId: string;
  buyPriceBand: string;
}

export interface CompanySalesMetrics {
  annualRevenueBand: string;
  orderBacklog: string;
  exportShare: string;
  productSalesNotes: string;
}

export interface SupplierRoadmapStep {
  phase: string;
  title: string;
  details: string;
}

export interface Company {
  id: string;
  slug: string;
  name: string;
  shortName: string;
  country: string;
  city: string;
  region: CompanyRegion;
  regionLabel: string;
  sectorFocus: string;
  summary: string;
  inHouseProducts: InHouseProduct[];
  outsourcedProcurement: OutsourcedProcurementItem[];
  salesMetrics: CompanySalesMetrics;
  doorOpenerProductIds: string[];
  entryDifficulty: string;
  entryDifficultyLevel: EntryDifficultyLevel;
  keyCertifications: string[];
  supplierRoadmap: SupplierRoadmapStep[];
}

export interface CompaniesDatasetMeta {
  title: string;
  dataDate: string;
  currency: string;
  totalCompanies: number;
  disclaimer: string;
}

export interface CompaniesDataset {
  meta: CompaniesDatasetMeta;
  companies: Company[];
}

export type MaRegion = 'turkiye' | 'avrupa' | 'kuzey-amerika';

export type MaSector =
  | 'savunma-havacilik'
  | 'robotik-otomasyon'
  | 'karma';

export type MaPriorityTier = 'A' | 'B' | 'C';

export type LegalChecklistSeverity = 'kritik' | 'yuksek';

export interface MaContactAndAccess {
  platform: string;
  referenceId: string;
  listingDate: string;
  listingUrl: string;
  secondaryUrl: string | null;
  brokerOrAdvisor: string;
  directContact: string;
  accessProcess: string;
}

export type MaProductReadiness = 'dogrudan' | 'kapsam-genisletme';

export interface MaPotentialProduct {
  name: string;
  readiness: MaProductReadiness;
  requiredCertOrAsset: string;
  rationale: string;
}

export interface MaSuppliedProductBySegment {
  buyerSegment: string;
  deliveredProducts: string;
  revenueShareNote: string;
}

export interface MaClientEcosystem {
  disclosedClients: string[];
  clientSegments: string[];
  suppliedProductsBySegment: MaSuppliedProductBySegment[];
  confidentialityNote: string;
}

export interface MaDealAndOfferProfile {
  motivationCategory: string;
  whySellingSummary: string;
  sellerOfferHighlights: string[];
  buyerCounterOfferStrategy: string[];
}

export interface MaTarget {
  id: string;
  slug: string;
  title: string;
  originalListingTitle: string;
  region: MaRegion;
  country: string;
  city: string;
  sector: MaSector;
  dealType: string;
  askingPrice: string;
  implied100PctValuationUsd: string;
  priceCapCompliant: boolean;
  annualRevenue: string;
  ebitdaOrProfit: string;
  employeeCount: string;
  companyAge: string;
  certifications: string[];
  hasVerifiedDefenseOrAeroCert: boolean;
  priorityTier: MaPriorityTier;
  summary: string;
  customerHistory: string;
  saleReason: string;
  strategicValue: string;
  keyRisks: string[];
  contactAndAccess: MaContactAndAccess;
  currentProducts: string[];
  potentialProductsWithCerts: MaPotentialProduct[];
  clientEcosystem: MaClientEcosystem;
  dealAndOfferProfile: MaDealAndOfferProfile;
}

export interface OffMarketAdvisor {
  name: string;
  region: string;
  focus: string;
  url: string;
}

export interface OffMarketCluster {
  name: string;
  region: string;
  details: string;
  url: string;
}

export interface OffMarketApproachStep {
  step: string;
  title: string;
  description: string;
}

export interface OffMarketChannels {
  whyOffMarketMatters: string;
  advisors: OffMarketAdvisor[];
  clusters: OffMarketCluster[];
  approachSteps: OffMarketApproachStep[];
}

export interface LegalChecklistItem {
  code: string;
  title: string;
  severity: LegalChecklistSeverity;
  details: string;
}

export interface MarketBenchmark {
  date: string;
  buyer: string;
  target: string;
  dealValue: string;
  note: string;
}

export interface MaDatasetMeta {
  title: string;
  dataDate: string;
  schemaVersion?: string;
  maxPriceCapUsd: number;
  totalTargets: number;
  turkeyCount: number;
  europeCount: number;
  northAmericaCount: number;
  verifiedCertCount: number;
  disclaimer: string;
}

export interface MaDataset {
  meta: MaDatasetMeta;
  targets: MaTarget[];
  offMarketChannels: OffMarketChannels;
  legalAndCertificationChecklist: LegalChecklistItem[];
  marketBenchmarks: MarketBenchmark[];
}

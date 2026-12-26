export type ProductCategory =
  | 'muhimmat-sarf'
  | 'taktik-iha-sarf'
  | 'yedek-parca-asinma'
  | 'bant-tedariki-bilesen';

export type RevenueModel =
  | 'tek-kullanimlik-sarf'
  | 'periyodik-yenileme'
  | 'coklu-adet-bant';

export type InvestmentScale =
  | 'dusuk'
  | 'dusuk-orta'
  | 'orta'
  | 'orta-buyuk'
  | 'buyuk';

export interface NumericRange {
  min: number;
  max: number;
}

export interface ProductKPIs {
  capexUsd: NumericRange;
  workingCapital6MoUsd: NumericRange;
  grossMarginPct: NumericRange;
  monthlyCapacity: {
    min: number;
    max: number;
    unitLabel: string;
  };
  paybackMonths: NumericRange;
}

export interface ProductionProfile {
  coreMachines: string[];
  minFacilityAreaM2: NumericRange;
  facilityNotes: string;
  initialTeam: string[];
  workflowSteps: string[];
}

export interface FinancialScenario {
  tierName: string;
  monthlyUnits: number;
  unitLabel: string;
  unitCostUsd: NumericRange;
  unitPriceUsd: NumericRange;
  monthlyRevenueUsd: NumericRange;
  monthlyGrossProfitUsd: NumericRange;
}

export interface MarketAnalysis {
  trBuyers: string[];
  globalTargets: string[];
  competitorsAndDifferentiation: string;
}

export interface CustomerPriority {
  phase1Label: string;
  phase1Buyers: string[];
  phase2Label: string;
  phase2Buyers: string[];
  rationale: string;
}

export interface RoadmapStep {
  phase: string;
  title: string;
  details: string;
}

export interface ComplianceAndRoadmap {
  certifications: string[];
  keyRisks: string[];
  roadmapSteps: RoadmapStep[];
}

export type ProductImageViewType = 'genel' | 'detay' | 'uretim' | 'uygulama';

export interface ProductGalleryImage {
  src: string;
  caption: string;
  viewType: ProductImageViewType;
}

export type SerialCostPaymentType =
  | 'Tek Seferlik'
  | 'Aylık'
  | 'Dönen Sermaye'
  | 'Tampon';

export interface SerialCostItem {
  item: string;
  paymentType: SerialCostPaymentType;
  minUsd: number;
  maxUsd: number;
  details: string;
}

export interface SerialProductionCostsSummary {
  totalSetupCapexUsd: NumericRange;
  monthlyFixedOpexUsd: NumericRange;
  workingCapitalAndBufferUsd: NumericRange;
  estimatedBreakEvenMonthlyUnits: {
    min: number;
    max: number;
    unitLabel: string;
  };
  estimatedMonthlyEbitdaAtMidScaleUsd: NumericRange;
}

export interface SerialProductionCosts {
  currency: string;
  clusterName: string;
  sharedParkSynergyNote: string;
  summary: SerialProductionCostsSummary;
  setupCapexItems: SerialCostItem[];
  monthlyOpexItems: SerialCostItem[];
  workingCapitalItems: SerialCostItem[];
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  shortSummary: string;
  imagePath: string;
  galleryImages?: ProductGalleryImage[];
  category: ProductCategory;
  categoryLabel: string;
  revenueModel: RevenueModel;
  revenueModelLabel: string;
  investmentScale: InvestmentScale;
  investmentScaleLabel: string;
  scenarioBasisNote: string;
  kpis: ProductKPIs;
  technicalRole: string;
  whyThisProduct: string;
  production: ProductionProfile;
  scenarios: FinancialScenario[];
  market: MarketAnalysis;
  compliance: ComplianceAndRoadmap;
  serialProductionCosts?: SerialProductionCosts;
  approvalLeadTime?: string;
  financialAssumptions?: string;
  customerPriority?: CustomerPriority;
}

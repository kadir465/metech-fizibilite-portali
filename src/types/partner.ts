export interface PartnerProcessStep {
  stepNumber: string;
  title: string;
  details: string;
}

export interface PartnerWorkScopeFlags {
  manufacturesParts: boolean;
  doesAssemblyIntegration: boolean;
  doesResaleDistribution: boolean;
}

export interface PartnerRoleAndTasks {
  roleCategory: string;
  workScopeFlags: PartnerWorkScopeFlags;
  concreteDeliverables: string[];
  dayToDayOperation: string;
}

export interface PartnerOpportunity {
  id: string;
  slug: string;
  name: string;
  shortName: string;
  country: string;
  city: string;
  region: 'yurt-disi' | 'yurt-ici';
  sector: 'robotik' | 'savunma' | 'otomasyon-karma';
  cooperationType: string;
  whatTheyDo: string;
  whySeekingPartners: string;
  expectations: string[];
  qualificationCriteria: string[];
  constraintsAndRisks: string[];
  howToPartnerSummary: string;
  applicationSteps: PartnerProcessStep[];
  officialWebsiteUrl: string;
  announcementSourceUrl: string;
  announcementSourceLabel: string;
  relatedProductIds?: string[];
  ourRoleAndTasks: PartnerRoleAndTasks;
}

export interface PartnersDatasetMeta {
  title: string;
  dataDate: string;
  totalPartners: number;
  internationalCount: number;
  domesticCount: number;
  disclaimer: string;
  roleDefinitionNote?: string;
}

export interface PartnersDataset {
  meta: PartnersDatasetMeta;
  partners: PartnerOpportunity[];
}

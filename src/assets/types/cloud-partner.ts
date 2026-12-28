export interface CloudPartnerText {
  HeroSection: HeroSection;
  FeatureSection: FeatureSection;
  PartnerRoutesSection: PartnerRoutesSection;
  AccordionSection: AccordionSection;
  HowPartnersEarnSection: HowPartnersEarnSection;
  PartnerLevelsSection: PartnerLevelsSection;
  ThreeCardsSection: ThreeCardsSection;
  BuiltForBackupSection: BuiltForBackupSection;
  TrustedSection: TrustedSection;
  FaqSection: FaqSection;
  ContactSales: ContactSales;
}

export interface HeroSection {
  title: string;
  description: string;
  tagline: string;
  cta: string;
}

export interface FeatureSection {
  title: string;
  description: string;
}

export interface PartnerRoutesSection {
  title: string;
  description: string;
  cards: { distributors: PartnerRouteCard; mspsResellers: PartnerRouteCard; serviceProviders: PartnerRouteCard };
}

export interface PartnerRouteCard {
  title: string;
  description: string;
  bullets: string[];
  cta: string;
}

export interface AccordionSection {
  title: string;
  description: string;
  accordionSection: AccordionSection2;
}

export interface AccordionSection2 {
  titles: string[];
  descriptions: string[];
}

export interface HowPartnersEarnSection {
  title: string;
  description: string;
  listPriceLabel: string;
  points: { ownPrice: TitleDescription; noHiddenFees: TitleDescription; twoWaysToBill: TitleDescription };
  calculator: EarningsCalculator;
  packageIt: TitleDescription & { cta: string };
}

export interface TitleDescription {
  title: string;
  description: string;
}

export interface EarningsCalculator {
  title: string;
  description: string;
  storageLabel: string;
  revenueLabel: string;
  marginTitle: string;
  marginDescription: string;
  marginLocked: string;
  cta: string;
  disclaimer: string;
}

export interface PartnerLevelsSection {
  title: string;
  description: string;
  columns: {
    feature: string;
    registered: PartnerLevelColumn;
    premier: PartnerLevelColumn;
  };
  included: string;
  notIncluded: string;
  rows: PartnerLevelRow[];
}

export interface PartnerLevelColumn {
  title: string;
  subtitle: string;
}

export type PartnerLevelCell = string | boolean;

export interface PartnerLevelRow {
  label: string;
  registered: PartnerLevelCell;
  premier: PartnerLevelCell;
}

export interface ThreeCardsSection {
  title: string;
  description: string;
  cards: Cards;
}

export interface Cards {
  titles: string[];
  descriptions: string[];
}

export interface BuiltForBackupSection {
  title: string;
  description: string;
  cards: { setupGuides: BackupCard; objectLock: BackupCard; noMinimumDuration: BackupCard; europeanRegions: BackupCard };
}

export interface BackupCard {
  title: string;
  description: string;
  cta?: string;
}

export interface TrustedSection {
  title: string;
  description: string;
}

export interface FaqSection {
  title: string;
  faq: FaqItem[];
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface ContactSales {
  title: string;
  description: string;
  form: Form;
}

export interface Form {
  name: string;
  email: string;
  company: string;
  phone: string;
  country: string;
  countryPlaceholder: string;
  partnerType: string;
  partnerTypeOptions: string[];
  backupSoftware: string;
  backupSoftwareOptions: string[];
  currentProvider: string;
  currentProviderPlaceholder: string;
  howMuchStorage: string;
  totalCharacters: string;
  options: string[];
  howWeCanHelp: string;
  howWeCanHelpPlaceHolder: string;
  cta: string;
  ctaSending: string;
  successMessage: string;
  errorMessage: string;
}

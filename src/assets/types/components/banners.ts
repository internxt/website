import { Campaign } from '@/lib/helpers/campaigns';

export interface BannersText {
  changeEmailBanner: ChangeEmailBanner;
  LoginBanner: BFBannerClass;
  FreeCardPromoBanner: FreeCardPromoBanner;
  AndroidSmartBanner: AndroidSmartBanner;
  BFBanner: BFBannerClass;
  featuresBanner: FeaturesBanner;
  s3StorageBanner: S3StorageBanner;
  tryOutInternxtGeneralBanner: GeneralBannerClass;
  tryOutInternxtPasswordCheckerBanner: GeneralBannerClass;
  SignUpPCloudAlternativeBanner: GoogleLpBanner;
  SignUpPCloudAlternativeBanner2: GoogleLpBanner;
  SignUpPwdCheckerBanner: GoogleLpBanner;
  SignUpFileConverterBanner: GoogleLpBanner;
  SignUpFileCompressorBanner: GoogleLpBanner;
  SignUpWebDAVBanner: GoogleLpBanner;
  SignUpVPNBanner: GoogleLpBanner;
  SignUpVirusScannerBanner: GoogleLpBanner;
  SignUpMetadataRemoverBanner: GoogleLpBanner;
  SignUpAiDetector: GoogleLpBanner;
  SignUpByteConverterBanner: GoogleLpBanner;
  SignUpTempMailBanner: GoogleLpBanner;
  SignUpSuccessStoriesBanner: GoogleLpBanner;
  SignUpCyberAwareness: GoogleLpBanner;
  SignUpPasswordGenerator: GoogleLpBanner;
  privacyDirectoryBanner: GoogleLpBanner;
  GeneralBanner: GeneralBannerClass;
  GoogleLPBanner: GoogleLpBanner;
  BusinessBanner: BusinessBanner;
  GoogleKnows: AndroidSmartBanner;
  TopBarBanner: TopBarBanner;
  lifetimeBanner: LifetimeBanner;
  BeforeCloseBanner: BeforeCloseBanner;
}

export interface AndroidSmartBanner {
  title: string;
}

export interface BFBannerClass {
  head: string;
  title: string;
  buttonText: string;
  card: Card;
}

export interface Card {
  title1: string;
  title2: string;
  title3: string;
  title4: string;
  title5: string;
  title6: string;
}

export interface BeforeCloseBanner {
  title: BeforeCloseBannerTitle;
  subtitle: string;
  cta: string;
  guarantee: string;
}

export interface BeforeCloseBannerTitle {
  normal1: string;
  blue: string;
  normal2: string;
}

export interface BusinessBanner {
  line1: string;
  blueText: string;
  subtitle: string;
  placeHolder: string;
  cta: string;
}

export interface FreeCardPromoBanner {
  title: string;
  subtitle: Subtitle;
  getDealCta: string;
  freePlanCta: string;
  guarantee: string;
  header: Header;
  products: Products;
}

export interface Header {
  primaryText: string;
  afterPrimaryText: string;
}

export interface Products {
  drive: string;
  antivirus: string;
  cleaner: string;
  vpn: string;
  meet: string;
  mail: string;
}

export interface Subtitle {
  blue: string;
  normal: string;
}

export interface GeneralBannerClass {
  title: string;
  description: string;
  cta: string;
  ctaCancel?: string;
}

export interface GoogleLpBanner {
  line1: string;
  blueText: string;
}

export interface TopBarBanner {
  campaigns: Partial<Record<Campaign, Record<string, string>>>;
  title: TopBarBannerTitle;
  cyberWeekTitle: TopBarBannerTitle;
}

export interface TopBarBannerTitle {
  boldText: string;
  normalText: string;
  cta: string;
}

export interface ChangeEmailBanner {
  title: string;
  description: string[];
  actionCta: string;
  cancelCta: string;
}

export interface FeaturesBanner {
  label: { blueText: string; text: string };
  title: string;
  subTitle: { blueText: string; text: string };
  ctaGet: string;
  ctaContinue: string;
  guarantee: string;
  products: {
    drive: string;
    antivirus: string;
    cleaner: string;
    vpn: string;
    meet: string;
    mail: string;
    ai: string;
  };
}

export interface LifetimeBanner {
  label: string;
  title: string;
  cta: string;
  guarantee: string;
}

export interface S3StorageBanner {
  label: string;
  title: string;
  feat: string[];
  cta: string;
  offerEnds: string;
}

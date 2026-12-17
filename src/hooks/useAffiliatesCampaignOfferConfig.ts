import { useMemo } from 'react';
import { getImage } from '@/lib/getImage';
import { PromoCodeName } from '@/lib/types';

export type AffiliatesCampaign = 'christmas';

export const CAMPAIGN_BY_PATH: Record<string, AffiliatesCampaign> = {
  sale87: 'christmas',
  cloudwards87: 'christmas',
  privacy87: 'christmas',
  xataka87: 'christmas',
  heise87: 'christmas',
  awde87: 'christmas',
  igraal87: 'christmas',
  shoop87: 'christmas',
  tdes87: 'christmas',
  tdpt87: 'christmas',
  tdit87: 'christmas',
  gpes87: 'christmas',
  gpit87: 'christmas',
};

export const COUPON_CODES: Record<string, PromoCodeName> = {
  sale87: PromoCodeName.sale87,
  cloudwards87: PromoCodeName.cloudwards87,
  privacy87: PromoCodeName.privacy87,
  xataka87: PromoCodeName.xataka87,
  heise87: PromoCodeName.heise87,
  awde87: PromoCodeName.awde87,
  igraal87: PromoCodeName.igraal87,
  shoop87: PromoCodeName.shoop87,
  tdes87: PromoCodeName.tdes87,
  tdpt87: PromoCodeName.tdpt87,
  tdit87: PromoCodeName.tdit87,
  gpes87: PromoCodeName.gpes87,
  gpit87: PromoCodeName.gpit87,
};

export const ENFORCED_LOCALE: Record<string, string> = {
  heise87: 'de',
  awde87: 'de',
  igraal87: 'de',
  shoop87: 'de',

  xataka87: 'es',
  tdes87: 'es',
  gpes87: 'es',

  tdit87: 'it',
  gpit87: 'it',
  
  tdpt87: 'pt-br',
};

export const METATAGS_ID_BY_CAMPAIGN: Record<AffiliatesCampaign, string> = {
  christmas: 'christmas',
};

export const ALLOWED_PATHS = Object.keys(CAMPAIGN_BY_PATH);

export const HERO_IMAGE = getImage('/images/campaigns/christmas/christmas-gift.webp');

export const POPULAR_PLAN_SIZE = '3TB';

interface AffiliatesCampaignOfferConfig {
  selectedPathname: string | null;
  campaign: AffiliatesCampaign | null;
  couponCode: PromoCodeName | undefined;
  heroImage: string;
  popularPlanSize: string;
}

export const useAffiliatesCampaignOfferConfig = (pathname: string): AffiliatesCampaignOfferConfig =>
  useMemo(() => {
    const campaign = CAMPAIGN_BY_PATH[pathname];

    if (!campaign) {
      return {
        selectedPathname: null,
        campaign: null,
        couponCode: undefined,
        heroImage: HERO_IMAGE,
        popularPlanSize: POPULAR_PLAN_SIZE,
      };
    }

    return {
      selectedPathname: pathname,
      campaign,
      couponCode: COUPON_CODES[pathname],
      heroImage: HERO_IMAGE,
      popularPlanSize: POPULAR_PLAN_SIZE,
    };
  }, [pathname]);

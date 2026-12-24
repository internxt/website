import { useMemo } from 'react';
import { PromoCodeName } from '@/lib/types';

export const COUPON_CODES: Record<string, PromoCodeName> = {
  sale87: PromoCodeName.sale87,
  cloudwards87: PromoCodeName.cloudwards87,
  privacy87: PromoCodeName.privacy87,
  xataka87: PromoCodeName.xataka87,
  heise87: PromoCodeName.heise87,
  awde87: PromoCodeName.awde87,
  igraal87: PromoCodeName.igraal87,
  igraales87: PromoCodeName.igraales87,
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
  igraales87: 'es',

  tdit87: 'it',
  gpit87: 'it',
  
  tdpt87: 'pt-br',
};

export const ALLOWED_PATHS = Object.keys(COUPON_CODES);

export const HERO_IMAGE = '/images/campaigns/christmas/christmas-gift.webp';

export const POPULAR_PLAN_SIZE = '3TB';

interface AffiliatesCampaignOfferConfig {
  couponCode: PromoCodeName | undefined;
  heroImage: string;
  popularPlanSize: string;
}

export const useAffiliatesCampaignOfferConfig = (pathname: string): AffiliatesCampaignOfferConfig =>
  useMemo(() => {
    const couponCode = COUPON_CODES[pathname];

    if (!couponCode) {
      return {
        couponCode: undefined,
        heroImage: HERO_IMAGE,
        popularPlanSize: POPULAR_PLAN_SIZE,
      };
    }

    return {
      couponCode,
      heroImage: HERO_IMAGE,
      popularPlanSize: POPULAR_PLAN_SIZE,
    };
  }, [pathname]);

import axios from 'axios';
import { PromoCodeName } from '@/lib/types';

export enum Campaign {
  Christmas = 'christmas',
  NewYear = 'newYear',
}

const CAMPAIGN_SUFFIXES = {
  [Campaign.Christmas]: 'XN87',
  [Campaign.NewYear]: 'XN87',
} as const;

type CampaignSuffix = typeof CAMPAIGN_SUFFIXES[Campaign];

export type ResolvedPromoCode = `${PromoCodeName}` | `${PromoCodeName}${CampaignSuffix}`;

export interface ActiveCampaigns {
  campaign?: Campaign;
  earlyReleaseCampaign?: Campaign;
}

export interface FeaturedCampaign {
  page?: string;
  darkMode?: boolean;
  earlyReleaseDays?: number;
}

const CAMPAIGN_EXCEPTIONS: ReadonlySet<PromoCodeName> = new Set([
  PromoCodeName.sale87,
  PromoCodeName.cloudwards87,
  PromoCodeName.privacy87,
  PromoCodeName.xataka87,
  PromoCodeName.heise87,
  PromoCodeName.awde87,
  PromoCodeName.igraal87,
  PromoCodeName.igraales87,
  PromoCodeName.shoop87,
  PromoCodeName.tdes87,
  PromoCodeName.tdpt87,
  PromoCodeName.tdit87,
  PromoCodeName.gpes87,
  PromoCodeName.gpit87,
]);

const FEATURED_CAMPAIGNS: Partial<Record<Campaign, FeaturedCampaign>> = {
  [Campaign.Christmas]: { page: 'pricing', earlyReleaseDays: 2 },
  [Campaign.NewYear]: { page: 'pricing' },
};

const EARLY_RELEASE_CODES: ReadonlySet<PromoCodeName> = new Set([PromoCodeName.fabio, PromoCodeName.ition]);

export const isCampaign = (value: unknown): value is Campaign =>
  typeof value === 'string' && (Object.values(Campaign) as string[]).includes(value);

let activeCampaign: Promise<Campaign | undefined> | undefined;

export const fetchActiveCampaign = (): Promise<Campaign | undefined> => {
  activeCampaign ??= axios
    .get('/api/get_active_campaign', { params: { timeZone: Intl.DateTimeFormat().resolvedOptions().timeZone } })
    .then(({ data }) => (isCampaign(data?.campaign) ? data.campaign : undefined))
    .catch(() => undefined);

  return activeCampaign;
};

export const hasEarlyRelease = (name: PromoCodeName): boolean => EARLY_RELEASE_CODES.has(name);

export const getFeaturedCampaign = (campaign?: Campaign): FeaturedCampaign | undefined =>
  campaign ? FEATURED_CAMPAIGNS[campaign] : undefined;

export const shouldShowTopBanner = (campaign?: Campaign): campaign is Campaign => !!getFeaturedCampaign(campaign)?.page;

export const isCampaignException = (name: PromoCodeName): boolean => CAMPAIGN_EXCEPTIONS.has(name);

export const applyCampaign = (name: PromoCodeName, campaign?: Campaign): ResolvedPromoCode => {
  if (!campaign || isCampaignException(name)) return name;

  return `${name}${CAMPAIGN_SUFFIXES[campaign]}`;
};

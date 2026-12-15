import axios from 'axios';
import { PromoCodeName } from '@/lib/types';

export enum Campaign {
  Campaign2 = 'campaign2',
  BlackFriday = 'blackFriday',
  CyberWeek = 'cyberWeek',
  Extension = 'extension',
  Christmas = 'christmas',
  NewYear = 'newYear',
}

const CAMPAIGN_SUFFIXES = {
  [Campaign.Campaign2]: 'CM87',
  [Campaign.BlackFriday]: 'BF90',
  [Campaign.CyberWeek]: 'CW90',
  [Campaign.Extension]: 'ET90',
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
  PromoCodeName.blackmonth87,
  PromoCodeName.blackmonthcn87,
  PromoCodeName.cloudwardsbm87,
  PromoCodeName.privacybm87,
  PromoCodeName.heisebm87,
  PromoCodeName.xatakabm87,
  PromoCodeName.clubicbm87,
  PromoCodeName.tdesbm87,
  PromoCodeName.tdptbm87,
  PromoCodeName.tditbm87,
  PromoCodeName.gpesbm87,
  PromoCodeName.gpitbm87,
  PromoCodeName.chollobm87,

  PromoCodeName.blackfriday90,
  PromoCodeName.blackfridaycn90,
  PromoCodeName.cloudwardsbf90,
  PromoCodeName.privacybf90,
  PromoCodeName.heisebf90,
  PromoCodeName.xatakabf90,
  PromoCodeName.clubicbf90,
  PromoCodeName.tdesbf90,
  PromoCodeName.tdptbf90,
  PromoCodeName.tditbf90,
  PromoCodeName.gpesbf90,
  PromoCodeName.gpitbf90,
  PromoCodeName.chollobf90,

  PromoCodeName.cyberweek90,
  PromoCodeName.cyberweekcn90,
  PromoCodeName.cloudwardscm90,
  PromoCodeName.privacycm90,
  PromoCodeName.heisecm90,
  PromoCodeName.xatakacm90,
  PromoCodeName.clubiccm90,
  PromoCodeName.gpescw90,
  PromoCodeName.gpitcw90,
  PromoCodeName.chollocw90,

  PromoCodeName.GADS85BF90,
  PromoCodeName.GADS85CW90,
  PromoCodeName.META85BF90,
  PromoCodeName.META85CW90,
]);

const FEATURED_CAMPAIGNS: Partial<Record<Campaign, FeaturedCampaign>> = {
  [Campaign.BlackFriday]: { page: 'black-friday', darkMode: true },
  [Campaign.CyberWeek]: { page: 'cyber-week', darkMode: true },
  [Campaign.Christmas]: { page: 'pricing', earlyReleaseDays: 2 },
  [Campaign.NewYear]: { page: 'pricing' },
};

const EARLY_RELEASE_CODES: ReadonlySet<PromoCodeName> = new Set([PromoCodeName.fabio]);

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

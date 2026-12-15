import { Campaign, getFeaturedCampaign } from '@/lib/helpers/campaigns';

export const DARK_MODE_EXCLUDED_PATHS: string[] = [];

export const isDarkModePage = (
  pathname: string,
  campaign?: Campaign,
  excludedPaths: readonly string[] = DARK_MODE_EXCLUDED_PATHS,
): boolean => !!getFeaturedCampaign(campaign)?.darkMode && !excludedPaths.includes(pathname);

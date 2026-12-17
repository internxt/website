import { GetStaticPropsContext } from 'next';
import { FooterText, MetatagsDescription, NavigationBarText } from '@/assets/types/layout/types';
import { SpecialOfferText } from '@/assets/types/specialOfferTemplate';
import SpecialOfferCampaignTemplate from '@/components/templates/specialOfferCampaignTemplate';
import {
  ALLOWED_PATHS,
  CAMPAIGN_BY_PATH,
  ENFORCED_LOCALE,
  METATAGS_ID_BY_CAMPAIGN,
  useAffiliatesCampaignOfferConfig,
} from '@/hooks/useAffiliatesCampaignOfferConfig';
import { buildLocalizedPaths } from '@/lib/helpers/staticPaths';

interface AffiliatesCampaignPageProps {
  lang: string;
  pathname: string;
  metatagsDescriptions: MetatagsDescription[];
  navbarLang: NavigationBarText;
  textContent: SpecialOfferText;
  footerLang: FooterText;
}

const AffiliatesCampaignPage = ({ pathname, ...props }: AffiliatesCampaignPageProps): JSX.Element => {
  const { campaign, couponCode, heroImage, popularPlanSize } = useAffiliatesCampaignOfferConfig(pathname);

  if (!campaign) {
    return <></>;
  }

  return (
    <SpecialOfferCampaignTemplate
      {...props}
      config={{
        heroImage,
        metatagsId: METATAGS_ID_BY_CAMPAIGN[campaign],
        couponCode,
        couponCodeForLifetime: couponCode,
        popularPlanSize,
      }}
    />
  );
};

export function getStaticPaths({ locales }) {
  return {
    paths: buildLocalizedPaths(locales, ALLOWED_PATHS),
    fallback: 'blocking',
  };
}

export function getStaticProps(ctx: GetStaticPropsContext) {
  const pathname = ctx.params?.filename as string;
  const campaign = CAMPAIGN_BY_PATH[pathname];

  if (!campaign) {
    return { notFound: true };
  }

  const enforcedLocale = ENFORCED_LOCALE[pathname];
  const resolvedLang = enforcedLocale ?? ctx.locale;

  const metatagsDescriptions = require(`@/assets/lang/${resolvedLang}/metatags-descriptions.json`);
  const navbarLang = require(`@/assets/lang/${resolvedLang}/navbar.json`);
  const footerLang = require(`@/assets/lang/${resolvedLang}/footer.json`);
  const textContent = require(`@/assets/lang/${resolvedLang}/specialOfferTemplate.json`);

  return {
    props: {
      lang: resolvedLang,
      pathname,
      metatagsDescriptions,
      navbarLang,
      textContent,
      footerLang,
    },
  };
}

export default AffiliatesCampaignPage;

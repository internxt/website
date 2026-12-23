import { GetStaticPropsContext } from 'next';
import SpecialOfferCampaignTemplate from '@/components/templates/specialOfferCampaignTemplate';
import { Campaign } from '@/lib/helpers/campaigns';
import { PromoCodeName } from '@/lib/types';

const ChristmasGa = (props) => {
  return <SpecialOfferCampaignTemplate {...props} />;
};

export function getStaticProps(ctx: GetStaticPropsContext) {
  const lang = ctx.locale;

  const metatagsDescriptions = require(`@/assets/lang/${lang}/metatags-descriptions.json`);
  const navbarLang = require(`@/assets/lang/${lang}/navbar.json`);
  const footerLang = require(`@/assets/lang/${lang}/footer.json`);
  const textContent = require(`@/assets/lang/${lang}/specialOfferTemplate.json`);

  return {
    props: {
      lang,
      metatagsDescriptions,
      navbarLang,
      textContent,
      footerLang,
      config: {
        campaign: Campaign.Christmas,
        couponCode: PromoCodeName.GADS85,
        couponCodeForLifetime: PromoCodeName.GADS85,
        popularPlanSize: '3TB',
      },
    },
  };
}

export default ChristmasGa;

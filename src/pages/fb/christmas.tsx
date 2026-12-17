import { GetStaticPropsContext } from 'next';
import SpecialOfferCampaignTemplate from '@/components/templates/specialOfferCampaignTemplate';
import { PromoCodeName } from '@/lib/types';

const ChristmasFbPage = (props) => {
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
        metatagsId: 'christmas',
        couponCode: PromoCodeName.META85,
        couponCodeForLifetime: PromoCodeName.META85,
        popularPlanSize: '3TB',
      },
    },
  };
}

export default ChristmasFbPage;

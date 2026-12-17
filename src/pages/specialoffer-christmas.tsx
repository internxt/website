import { GetStaticPropsContext } from 'next';
import SpecialOfferCampaignTemplate from '@/components/templates/specialOfferCampaignTemplate';
import { PromoCodeName } from '@/lib/types';

const SpecialOfferChristmasPage = (props) => {
  return <SpecialOfferCampaignTemplate {...props} robots="noindex, follow" />;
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
        couponCode: PromoCodeName.giftem,
        couponCodeForLifetime: PromoCodeName.giftem,
        popularPlanSize: '3TB',
      },
    },
  };
}

export default SpecialOfferChristmasPage;

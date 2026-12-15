import { useRouter } from 'next/router';
import { GetServerSidePropsContext } from 'next';
import { PricingTemplate, PricingTemplateProps } from '@/components/templates/pricingTemplate';
import { COUPON_CODES } from '@/hooks/useAffiliatesCampaignOfferConfig';

const AffiliatesPricing = (props: PricingTemplateProps) => {
  const router = useRouter();
  const couponCode = COUPON_CODES[router.query.coupon as string];

  return <PricingTemplate {...props} couponCode={couponCode} couponCodeForLifetime={couponCode} />;
};

export async function getServerSideProps(ctx: GetServerSidePropsContext) {
  const lang = ctx.locale;
  const metatagsDescriptions = require(`@/assets/lang/${lang}/metatags-descriptions.json`);
  const textContent = require(`@/assets/lang/${lang}/pricing.json`);
  const footerLang = require(`@/assets/lang/${lang}/footer.json`);
  const navbarLang = require(`@/assets/lang/${lang}/navbar.json`);

  return {
    props: {
      metatagsDescriptions,
      footerLang,
      navbarLang,
      lang,
      textContent,
    },
  };
}

export default AffiliatesPricing;

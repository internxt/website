import Link from 'next/link';
import { Check } from '@phosphor-icons/react';
import Layout from '@/components/layout/Layout';
import Footer from '@/components/layout/footers/Footer';
import usePricing from '@/hooks/usePricing';
import Navbar from '@/components/layout/navbars/Navbar';
import { FooterText, MetatagsDescription, NavigationBarText } from '@/assets/types/layout/types';
import NewYearHeroSection from '@/components/specialoffer/NewYearHeroSection';
import ResolutionsSection from '@/components/specialoffer/ResolutionsSection';
import Sparkles from '@/components/specialoffer/Sparkles';
import TrustedSection from '@/components/home/TrustedSection';
import ReviewsSection from '@/components/home/ReviewsSection';
import HorizontalScrollableSection from '@/components/home/HorizontalScrollableSection';
import FloatingCtaSectionv2 from '@/components/shared/FloatingCtaSectionV2';
import { PricingSectionWrapper } from '@/components/shared/pricing/PricingSectionWrapper';
import { stripeService } from '@/services/stripe.service';
import { SpecialOfferText } from '@/assets/types/specialOfferTemplate';
import { PromoCodeName } from '@/lib/types';

const CTA_ANCHOR = '#billingButtons';
const CTA_DOTS = [
  'left-16 top-12 h-1 w-3 bg-[#F3DDA6]',
  'bottom-10 left-[14%] h-1.5 w-1.5 bg-[#F3DDA6]',
  'right-[10%] top-1/2 h-1 w-4 bg-blue-40',
  'bottom-12 right-[26%] h-1.5 w-1.5 bg-blue-40',
];
const CTA_STARS = ['left-[22%] top-6 h-3 w-3 text-blue-30', 'right-[8%] top-10 h-4 w-4 text-[#F3DDA6]'];

interface SpecialOfferNewYearProps {
  metatagsDescriptions: MetatagsDescription[];
  navbarLang: NavigationBarText;
  langJson: SpecialOfferText;
  footerLang: FooterText;
  lang: string;
}

function SpecialOfferNewYear({
  langJson,
  lang,
  metatagsDescriptions,
  footerLang,
  navbarLang,
}: Readonly<SpecialOfferNewYearProps>): JSX.Element {
  const metatags = metatagsDescriptions.find((desc) => desc.id === 'newYear');

  const {
    products,
    loadingCards,
    currencyValue,
    coupon: individualCoupon,
    lifetimeCoupon,
    lifetimeCoupons,
  } = usePricing({ couponCode: PromoCodeName.FreePlanUpsell, couponCodeForLifetime: PromoCodeName.FreePlanUpsell });

  const percentOff = lifetimeCoupon?.percentOff === undefined ? '0' : String(lifetimeCoupon.percentOff);
  const parsePercentText = (text: string) => {
    if (percentOff === '0') {
      return <span className="bg-gray-200 inline-block h-4 w-16 animate-pulse rounded"></span>;
    }
    return typeof text === 'string' ? text.replaceAll('{{discount}}', percentOff) : text;
  };
  const decimalDiscountForLifetime = lifetimeCoupon?.percentOff && 100 - lifetimeCoupon.percentOff;
  const decimalDiscount = individualCoupon?.percentOff && 100 - individualCoupon.percentOff;

  const onCheckoutButtonClicked = async (
    priceId: string,
    isCheckoutForLifetime: boolean,
    interval: string,
    storage: string,
  ) => {
    const couponCodeForCheckout = isCheckoutForLifetime ? lifetimeCoupon : individualCoupon;

    const finalPrice = await stripeService.calculateFinalPrice(
      priceId,
      interval,
      currencyValue,
      'individuals',
      couponCodeForCheckout,
    );

    await stripeService.redirectToCheckout(
      priceId,
      finalPrice,
      currencyValue,
      'individual',
      isCheckoutForLifetime,
      interval,
      storage,
      couponCodeForCheckout?.name,
    );
  };

  return (
    <Layout title={metatags?.title ?? ''} description={metatags?.description ?? ''} lang={lang} robots="noindex, follow">
      <Navbar lang={lang} textContent={navbarLang} cta={['payment']} isLinksHidden hideCTA />

      <NewYearHeroSection textContent={langJson.NewYearHeroSection} percentOff={percentOff} />

      <ReviewsSection textContent={langJson.ReviewSection} />

      <ResolutionsSection textContent={langJson.ResolutionsSection} />

      <PricingSectionWrapper
        textContent={langJson.tableSection}
        decimalDiscount={{
          individuals: decimalDiscount,
          lifetime: decimalDiscountForLifetime,
        }}
        lifetimeCoupons={lifetimeCoupons}
        lang={lang}
        products={products}
        loadingCards={loadingCards}
        onCheckoutButtonClicked={onCheckoutButtonClicked}
        popularPlanBySize="3TB"
        sectionDetails="bg-white lg:py-20"
        hideFreeCard
      />

      <FloatingCtaSectionv2
        textContent={langJson.newYearCtaSection}
        customText={
          <div className="flex flex-col items-center gap-4 px-4 text-center lg:px-0">
            <Sparkles dots={CTA_DOTS} stars={CTA_STARS} className="hidden rounded-20 lg:block" />
            <p className="text-2xl font-semibold leading-tight text-white lg:text-4xl">{langJson.newYearCtaSection.title}</p>
            <p className="text-base font-normal leading-tight text-blue-20 lg:w-[698px] lg:text-center lg:text-xl">
              {parsePercentText(langJson.newYearCtaSection.description)}
            </p>
            <Link href={CTA_ANCHOR} className="mt-2 flex items-center gap-2 rounded-lg bg-primary px-5 py-3 text-lg font-medium text-white hover:bg-primary-dark"><Check className="h-5 w-5" weight="bold" />{langJson.newYearCtaSection.cta}</Link>
          </div>
        }
        bgGradientContainerColor="linear-gradient(279.29deg, #0c4499 3.25%, #041733 78.35%)"
        containerDetails="relative shadow-lg px-6"
        bgPadding="lg:pY-20 pb-20"
        bgGradientColor="linear-gradient(0deg, #F4F8FF 0%, #FFFFFF 100%)"
      />

      <HorizontalScrollableSection textContent={langJson.NextGenSection} />

      <TrustedSection textContent={langJson.TrustedBySection} bottomBar={false} bgColor="bg-neutral-17" />

      <FloatingCtaSectionv2
        textContent={langJson.ctaSection2}
        url={CTA_ANCHOR}
        customText={
          <div className="flex flex-col items-center gap-4 px-10 text-center lg:px-20">
            <p className="text-2xl font-semibold leading-tight text-gray-95 lg:text-4xl">
              {parsePercentText(langJson.ctaSection2.title)}
            </p>
            <p className="text-base font-normal leading-tight text-gray-55  lg:text-center lg:text-xl">
              {parsePercentText(langJson.ctaSection2.description)}
            </p>
          </div>
        }
        bgGradientContainerColor="linear-gradient(115.95deg, rgba(244, 248, 255, 0.75) 10.92%, rgba(255, 255, 255, 0.08) 96.4%)"
        containerDetails="shadow-lg backdrop-blur-[55px] px-10"
        bgPadding="lg:pb-20 pb-10"
        bgGradientColor="linear-gradient(180deg, #F4F8FF 0%, #FFFFFF 100%)"
      />

      <Footer textContent={footerLang} lang={lang} />
    </Layout>
  );
}

export async function getStaticProps(ctx) {
  const lang = ctx.locale;
  const metatagsDescriptions = require(`@/assets/lang/${lang}/metatags-descriptions.json`);
  const navbarLang = require(`@/assets/lang/${lang}/navbar.json`);
  const langJson = require(`@/assets/lang/${lang}/specialOfferTemplate.json`);
  const footerLang = require(`@/assets/lang/${lang}/footer.json`);

  return {
    props: {
      lang,
      metatagsDescriptions,
      navbarLang,
      langJson,
      footerLang,
    },
  };
}

export default SpecialOfferNewYear;

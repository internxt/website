import { useEffect, useState } from 'react';
import { FooterText, MetatagsDescription, NavigationBarText } from '@/assets/types/layout/types';
import { SpecialOfferText } from '@/assets/types/specialOfferTemplate';
import Layout from '@/components/layout/Layout';
import { MinimalNavbar } from '@/components/layout/navbars/MinimalNavbar';
import { MinimalFooter } from '@/components/layout/footers/MinimalFooter';
import GiftHeroSection from '@/components/specialoffer/GiftHeroSection';
import ReviewsSection from '@/components/home/ReviewsSection';
import HorizontalScrollableSection from '@/components/home/HorizontalScrollableSection';
import TrustedSection from '@/components/home/TrustedSection';
import FeaturesSection from '@/components/drive/FeaturesSection';
import FloatingCtaSectionv2 from '@/components/shared/FloatingCtaSectionV2';
import { PricingSectionWrapper } from '@/components/shared/pricing/PricingSectionWrapper';
import usePricing from '@/hooks/usePricing';
import { Campaign, fetchActiveCampaign } from '@/lib/helpers/campaigns';
import { PromoCodeName } from '@/lib/types';
import { stripeService } from '@/services/stripe.service';

const CTA_ANCHOR = '#billingButtons';

interface SpecialOfferCampaignConfig {
  campaign?: Campaign;
  lifetimeText?: boolean;
  heroImage?: string;
  couponCode?: PromoCodeName;
  couponCodeForLifetime?: PromoCodeName;
  popularPlanSize?: string;
}

interface SpecialOfferCampaignTemplateProps {
  lang: string;
  metatagsDescriptions: MetatagsDescription[];
  navbarLang: NavigationBarText;
  textContent: SpecialOfferText;
  footerLang: FooterText;
  config: SpecialOfferCampaignConfig;
  robots?: string;
}

const SpecialOfferCampaignTemplate = ({
  lang,
  metatagsDescriptions,
  navbarLang,
  textContent,
  footerLang,
  config,
  robots,
}: SpecialOfferCampaignTemplateProps): JSX.Element => {
  const [activeCampaign, setActiveCampaign] = useState<Campaign>();
  useEffect(() => {
    void fetchActiveCampaign().then(setActiveCampaign);
  }, []);
  const campaign = config.campaign ?? activeCampaign ?? Campaign.Christmas;
  const metatags = metatagsDescriptions.find((desc) => desc.id === campaign);

  const {
    products,
    loadingCards,
    currencyValue,
    coupon: individualCoupon,
    lifetimeCoupon,
    lifetimeCoupons,
  } = usePricing({ couponCode: config.couponCode, couponCodeForLifetime: config.couponCodeForLifetime });

  const decimalDiscount = individualCoupon?.percentOff && 100 - individualCoupon.percentOff;
  const decimalDiscountForLifetime = lifetimeCoupon?.percentOff && 100 - lifetimeCoupon.percentOff;
  const percentOff = lifetimeCoupon?.percentOff === undefined ? '0' : String(lifetimeCoupon.percentOff);

  const parsePercentText = (text: string) => {
    if (percentOff === '0') {
      return <div className="bg-gray-200 h-4 w-16 animate-pulse rounded"></div>;
    }
    return typeof text === 'string' ? text.replaceAll('{{discount}}', percentOff) : text;
  };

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
    <Layout
      title={metatags?.title ?? ''}
      description={metatags?.description ?? ''}
      lang={lang}
      robots={robots}
    >
      <MinimalNavbar textContent={navbarLang} lang={lang} />

      <GiftHeroSection
        textContent={textContent.GiftHeroSection}
        percentOff={percentOff}
        campaign={campaign}
        lifetimeText={config.lifetimeText}
        image={config.heroImage}
        redirectUrl={CTA_ANCHOR}
      />

      <ReviewsSection textContent={textContent.ReviewSection} />

      <PricingSectionWrapper
        textContent={textContent.tableSection}
        decimalDiscount={{
          individuals: decimalDiscount,
          lifetime: decimalDiscountForLifetime,
        }}
        lifetimeCoupons={lifetimeCoupons}
        lang={lang}
        products={products}
        loadingCards={loadingCards}
        onCheckoutButtonClicked={onCheckoutButtonClicked}
        popularPlanBySize={config.popularPlanSize ?? '3TB'}
        sectionDetails="bg-white lg:py-20"
        hideFreeCard
      />

      <FeaturesSection textContent={textContent.FeaturesSection} lang={lang} download={false} showLastSection={false} />

      <FloatingCtaSectionv2
        textContent={textContent.ctaSection}
        url={CTA_ANCHOR}
        customText={
          <div className="flex flex-col items-center gap-4 px-10 text-center lg:px-0">
            <p className="text-2xl font-semibold leading-tight text-gray-95 lg:text-4xl">
              {parsePercentText(textContent.ctaSection.title)}
            </p>
            <p className="text-base font-normal leading-tight text-gray-55 lg:w-[698px] lg:text-center lg:text-xl">
              {parsePercentText(textContent.ctaSection.description)}
            </p>
          </div>
        }
        bgGradientContainerColor="linear-gradient(115.95deg, rgba(244, 248, 255, 0.75) 10.92%, rgba(255, 255, 255, 0.08) 96.4%)"
        containerDetails="shadow-lg backdrop-blur-[55px]"
        bgPadding="lg:pY-20 pb-20"
        bgGradientColor="linear-gradient(0deg, #F4F8FF 0%, #FFFFFF 100%)"
      />

      <HorizontalScrollableSection textContent={textContent.NextGenSection} />

      <TrustedSection textContent={textContent.TrustedBySection} bottomBar={false} bgColor="bg-neutral-17" />

      <FloatingCtaSectionv2
        textContent={textContent.ctaSection2}
        url={CTA_ANCHOR}
        customText={
          <div className="flex flex-col items-center gap-4 px-10 text-center lg:px-20">
            <p className="text-2xl font-semibold leading-tight text-gray-95 lg:text-4xl">
              {parsePercentText(textContent.ctaSection2.title)}
            </p>
            <p className="text-base font-normal leading-tight text-gray-55  lg:text-center lg:text-xl">
              {parsePercentText(textContent.ctaSection2.description)}
            </p>
          </div>
        }
        bgGradientContainerColor="linear-gradient(115.95deg, rgba(244, 248, 255, 0.75) 10.92%, rgba(255, 255, 255, 0.08) 96.4%)"
        containerDetails="shadow-lg backdrop-blur-[55px] px-10"
        bgPadding="lg:pb-20 pb-10"
        bgGradientColor="linear-gradient(180deg, #F4F8FF 0%, #FFFFFF 100%)"
      />

      <MinimalFooter footerLang={footerLang.FooterSection} lang={lang} />
    </Layout>
  );
};

export default SpecialOfferCampaignTemplate;

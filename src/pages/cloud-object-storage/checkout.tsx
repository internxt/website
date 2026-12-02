/* eslint-disable react-hooks/exhaustive-deps */
/* eslint-disable @typescript-eslint/no-explicit-any */
import { BaseSyntheticEvent, useEffect, useState } from 'react';
import { GetStaticPropsContext } from 'next';
import Script from 'next/script';

import {
  IFormValues,
  IntegratedCheckoutView,
} from '@/components/cloud-object-storage/integrated-checkout/IntegratedCheckoutView';
import Layout from '@/components/layout/Layout';

import LoadingPulse from '@/components/shared/loader/LoadingPulse';
import { Elements } from '@stripe/react-stripe-js';
import { loadStripe, Stripe, StripeElementsOptions } from '@stripe/stripe-js';
import { StripeElements } from '@stripe/stripe-js/dist';
import { useRouter, useSearchParams, usePathname } from 'next/navigation';
import { isDarkModePage } from '@/theme.config';
import { fetchActiveCampaign } from '@/lib/helpers/campaigns';
import { notificationService } from '@/components/Snackbar';
import { IntegratedCheckoutText } from '@/assets/types/integrated-checkout';
import { PromoCodeName, PromoCodeProps } from '@/lib/types';
import { ObjStoragePaymentsService } from '@/services/payments.service';
import { stripeService } from '@/services/stripe.service';
import { getCaptchaToken, objectStorageActivationAccount } from '@/lib/auth';

interface IntegratedCheckoutProps {
  darkMode?: boolean;
  locale: GetStaticPropsContext['locale'];
  textContent: IntegratedCheckoutText;
}

export interface PlanData {
  id: string;
  bytes: number;
  interval: 'year' | 'month' | 'lifetime';
  amount: number;
  currency: string;
  decimalAmount: number;
}

let stripe;

export const THEME_STYLES = {
  dark: {
    backgroundColor: 'rgb(28, 28, 28)',
    textColor: 'rgb(250, 250, 250)',
    borderColor: 'rgb(71, 71, 71)',
    borderInputColor: 'rgb(71, 71, 71)',
    placeholderColor: 'rgb(142, 142, 148)',
  },
  light: {
    backgroundColor: 'rgb(255 255 255)',
    textColor: 'rgb(17 17 17)',
    borderColor: 'rgb(229, 229, 235)',
    borderInputColor: 'rgb(174, 174, 179)',
    placeholderColor: 'rgb(199, 199, 205)',
  },
};

const IS_PRODUCTION = process.env.NODE_ENV === 'production';

const RETURN_URL_DOMAIN = IS_PRODUCTION
  ? (process.env.NEXT_PUBLIC_RETURN_URL_OBJECT_STORAGE_CHECKOUT as string)
  : 'http://localhost:3001/cloud-object-storage';

const CAPTCHA = process.env.NEXT_PUBLIC_RECAPTCHA_V3 as string;

const stripePromise = (async () => {
  const stripeKey = process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY;
  return await loadStripe(stripeKey as string);
})();

const PRICE_ID = IS_PRODUCTION
  ? (process.env.NEXT_PUBLIC_OBJECT_STORAGE_PRICE_ID as string)
  : (process.env.NEXT_PUBLIC_OBJECT_STORAGE_PRICE_ID_TEST as string);

const IntegratedCheckout = ({ textContent }: IntegratedCheckoutProps): JSX.Element => {
  const paymentService = new ObjStoragePaymentsService(process.env.NEXT_PUBLIC_PAYMENTS_API as string);
  const router = useRouter();
  const pathname = usePathname();
  const [darkMode, setDarkMode] = useState<boolean>();
  useEffect(() => {
    void fetchActiveCampaign().then((campaign) => setDarkMode(isDarkModePage(pathname ?? '', campaign)));
  }, []);

  const [stripeElementsOptions, setStripeElementsOptions] = useState<StripeElementsOptions>();
  const [plan, setPlan] = useState<PlanData>();
  const [isUserPaying, setIsUserPaying] = useState<boolean>(false);
  const [name, setName] = useState<string>();
  const [postalCode, setPostalCode] = useState<string>('');
  const [country, setCountry] = useState<string>('');
  const [coupon, setCoupon] = useState<PromoCodeProps | undefined>(undefined);
  const [couponError, setCouponError] = useState<string>();
  const searchParams = useSearchParams();
  const couponCode = searchParams?.get('couponCode');

  const { backgroundColor, borderColor, borderInputColor, textColor, placeholderColor } =
    THEME_STYLES[darkMode ? 'dark' : 'light'];

  useEffect(() => {
    if (darkMode === undefined) return;
    paymentService
      .fetchPlanById(PRICE_ID, 'eur')
      .then((plan) => {
        setPlan(plan);
        loadStripeElements(textColor, backgroundColor, borderColor, borderInputColor, placeholderColor, plan).catch(
          (err) => console.error('Stripe elements failed to load:', err),
        );
      })
      .catch((err) => {
        console.error('Plan fetch failed, redirecting to storage page:', err);
        router.push('/cloud-object-storage');
      });
  }, [darkMode]);

  useEffect(() => {
    if (couponCode) {
      handleCouponInputChange(couponCode);
    }
  }, [couponCode]);

  const loadStripeElements = async (
    textColor: string,
    backgroundColor: string,
    borderColor: string,
    borderInputColor: string,
    placeholderColor: string,
    plan: PlanData,
  ) => {
    const stripeElementsOptions: StripeElementsOptions = {
      appearance: {
        labels: 'above',
        variables: {
          spacingAccordionItem: '8px',
          colorPrimary: textColor,
          colorText: textColor,
          colorTextPlaceholder: placeholderColor,
          colorBackground: backgroundColor,
        },
        theme: 'flat',
        rules: {
          '.AccordionItem:hover': {
            color: textColor,
          },
          '.Block': {
            backgroundColor: backgroundColor,
          },
          '.TermsText': {
            color: textColor,
          },
          '.AccordionItem': {
            borderRadius: '16px',
            borderColor: borderColor,
            border: '1px solid',
            backgroundColor: backgroundColor,
            color: textColor,
          },
          '.Input': {
            backgroundColor: backgroundColor,
            borderRadius: '0.5rem',
            // borderColor: borderInputColor,
            border: `1px solid ${borderInputColor}`,
            color: textColor,
          },
          '.Input:focus': {
            backgroundColor: backgroundColor,
            // borderColor: borderInputColor,
            boxShadow: '0px 0px 4px rgb(0 102 255)',
            border: '0.5px solid rgb(0 102 255)',
          },
          '.Input::selection': {
            backgroundColor: backgroundColor,
            // borderColor: borderInputColor,
            border: '0.5px solid rgb(0 102 255)',
          },
          '.Label': {
            color: textColor,
          },
          '.RedirectText': {
            color: textColor,
          },
        },
      },
      mode: plan?.interval === 'lifetime' ? 'payment' : 'subscription',
      amount: plan?.amount ?? 0,
      currency: plan?.currency,
      payment_method_types: ['card', 'paypal'],
      paymentMethodCreation: 'manual',
    };

    setStripeElementsOptions(stripeElementsOptions);

    stripe = await stripePromise;
  };

  const onCheckoutButtonClicked = async (
    event: BaseSyntheticEvent<Record<string, unknown>, any, any> | undefined,
    stripeSDK: Stripe | null,
    elements: StripeElements | null,
    formData: IFormValues,
  ) => {
    event?.preventDefault();
    setIsUserPaying(true);

    if (!plan) return;

    const { email, password, companyName, vatId } = formData;

    try {
      if (!stripeSDK || !elements) {
        console.error('Stripe.js has not loaded yet. Please try again later.');
        return;
      }

      const { error: elementsError } = await elements.submit();

      const captchaToken = await getCaptchaToken();

      await objectStorageActivationAccount(email, password, captchaToken);

      const { customerId, token } = await paymentService.getCustomerId({
        customerName: companyName ?? name,
        email,
        country,
        postalCode,
        companyVatId: vatId,
      });

      if (elementsError) {
        throw new Error(elementsError.message);
      }

      const { error: paymentMethodError, paymentMethod } = await stripeSDK.createPaymentMethod({
        elements,
      });

      if (paymentMethodError) {
        throw new Error(paymentMethodError.message);
      }

      const { verified, clientSecret } = await paymentService.paymentMethodVerification({
        customerId,
        currency: plan.currency,
        token,
        paymentMethod: paymentMethod.id,
        priceId: plan.id,
      });

      if (!verified && clientSecret) {
        const confirmPaymentIntent = stripeSDK.confirmPayment;

        const { error } = await confirmPaymentIntent({
          elements,
          clientSecret,
          confirmParams: {
            return_url: RETURN_URL_DOMAIN,
          },
        });
        if (error) {
          throw new Error(error.message);
        }
      }
    } catch (err) {
      if (err.message.includes('500')) {
        notificationService.openErrorToast(textContent.error500);
      } else {
        notificationService.openErrorToast(err.message);
      }
    } finally {
      setIsUserPaying(false);
    }
  };

  const handleCouponInputChange = async (couponCode: string) => {
    if (!couponCode) {
      setCoupon(undefined);
      setCouponError('');

      return;
    }

    try {
      const couponData = await stripeService.getCoupon(couponCode as PromoCodeName);

      if (!couponData || !couponData.codeId) {
        throw new Error(textContent.invalidCoupon);
      }

      setCoupon(couponData);
      setCouponError('');
    } catch (error) {
      console.warn('Coupon validation failed:', error);
      setCouponError(textContent.invalidCoupon);
      setCoupon(undefined);
    }
  };

  return (
    <>
      <Script strategy="beforeInteractive" src={`https://www.google.com/recaptcha/api.js?render=${CAPTCHA}`} />
      <Layout
        title="Internxt - S3 Checkout"
        description="Checkout to buy the S3 plan. This plan is a pay as you go purchase."
      >
        {plan && stripe ? (
          <Elements stripe={stripe} options={stripeElementsOptions}>
            <IntegratedCheckoutView
              textContent={textContent}
              objStoragePlan={plan}
              isPaying={isUserPaying}
              onCheckoutButtonClicked={onCheckoutButtonClicked}
              onUserNameChange={setName}
              onPostalCodeChange={setPostalCode}
              onCountryAddressChange={setCountry}
              onCouponInputChange={handleCouponInputChange}
              couponError={couponError}
              onRemoveAppliedCouponCode={() => setCoupon(undefined)}
              showCouponCode={coupon !== undefined}
              couponCodeName={coupon?.name}
            />
          </Elements>
        ) : (
          <LoadingPulse />
        )}
      </Layout>
    </>
  );
};

export function getStaticProps(ctx: GetStaticPropsContext) {
  const locale = ctx.locale;

  const textContent = require(`@/assets/lang/${locale}/integrated-checkout.json`);

  return {
    props: {
      locale,
      textContent,
    },
  };
}

export default IntegratedCheckout;

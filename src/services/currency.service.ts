import axios from 'axios';

export const currency = {
  eur: '€',
  usd: '$',
  inr: '₹',
  brl: 'R$',
};

export const priceValue = {
  US: 'usd',
  CA: 'usd',
  IN: 'inr',
  BR: 'brl',
  SA: 'usd', // Saudi Arabia
  AE: 'usd', // United Arab Emirates (UAE)
  QA: 'usd', // Qatar
  BH: 'usd', // Bahrain
  OM: 'usd', // Oman
  IR: 'usd', // Iran
  AR: 'usd', // Argentina
  BO: 'usd', // Bolivia
  CL: 'usd', // Chile
  CO: 'usd', // Colombia
  CR: 'usd', // Costa Rica
  CU: 'usd', // Cuba
  DO: 'usd', // Dominican Republic
  EC: 'usd', // Ecuador
  SV: 'usd', // El Salvador
  GT: 'usd', // Guatemala
  HN: 'usd', // Honduras
  MX: 'usd', // Mexico
  NI: 'usd', // Nicaragua
  PA: 'usd', // Panama
  PY: 'usd', // Paraguay
  PE: 'usd', // Peru
  PR: 'usd', // Puerto Rico
  UY: 'usd', // Uruguay
  VE: 'usd', // Venezuela
};

const objectStorageCurrencyValue = {
  eur: 'eur',
  usd: 'usd',
  inr: 'usd',
  brl: 'eur',
};

let countryRequest: Promise<{ country: string }> | undefined;

const fetchCountry = async (withFallback?: boolean) => {
  try {
    const { data } = await axios.get(`${process.env.NEXT_PUBLIC_COUNTRY_API_URL}`);
    return data;
  } catch (error) {
    if (!withFallback) throw error;
    const { data } = await axios.get(`${process.env.NEXT_PUBLIC_COUNTRY_FALLBACK_API_URL}`);
    return { country: data.location };
  }
};

const getCountry = (withFallback?: boolean) => {
  if (!countryRequest) {
    countryRequest = fetchCountry(withFallback);
    countryRequest.catch(() => (countryRequest = undefined));
  }

  return countryRequest;
};

const getCountryFromUrl = (): string | undefined => {
  if (typeof window === 'undefined') return undefined;
  const country = new URLSearchParams(window.location.search).get('country');
  return country ? country.toUpperCase() : undefined;
};

const filterCurrencyByCountry = async (currencySpecified?: string) => {
  let country;
  const countryFromUrl = getCountryFromUrl();
  if (currencySpecified) {
    country = currencySpecified;
  } else if (countryFromUrl) {
    country = countryFromUrl;
  } else {
    const data = await getCountry();
    country = data.country;
  }

  const currencyValue = priceValue[country] || 'eur';

  const currencyIcon = {
    currency: currency[currencyValue],
    currencyValue,
  };

  return currencyIcon;
};

const filterObjectStorageCurrencyByCountry = async () => {
  const { currencyValue } = await filterCurrencyByCountry();
  const objectStorageCurrency = objectStorageCurrencyValue[currencyValue] || 'eur';

  return {
    currency: currency[objectStorageCurrency],
    currencyValue: objectStorageCurrency,
  };
};

export const currencyService = {
  getCountry,
  filterCurrencyByCountry,
  filterObjectStorageCurrencyByCountry,
};

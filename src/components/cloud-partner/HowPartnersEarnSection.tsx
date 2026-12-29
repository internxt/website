import { useState } from 'react';
import Link from 'next/link';
import { CalendarBlank, LockSimple, ShieldCheck, Tag } from '@phosphor-icons/react';
import { CloudPartnerText } from '@/assets/types/cloud-partner';
import { formatText } from '@/components/utils/format-text';

interface HowPartnersEarnSectionProps {
  textContent: CloudPartnerText['HowPartnersEarnSection'];
  lang: string;
}

const LIST_PRICE_EUR_PER_TB_MONTH = 7;
const MIN_TB = 10;
const MAX_TB = 5000;
const STEP_TB = 10;
const DEFAULT_TB = 100;
const STORAGE_PRESETS_TB = [10, 50, 100, 500, 1000, 5000];

const formatStorage = (tb: number, lang: string) => (tb >= 1000 ? `${new Intl.NumberFormat(lang, { maximumFractionDigits: 2 }).format(tb / 1000)} PB` : `${tb} TB`);
const formatEur = (value: number, lang: string, fractionDigits: number) => new Intl.NumberFormat(lang, { style: 'currency', currency: 'EUR', minimumFractionDigits: fractionDigits, maximumFractionDigits: fractionDigits }).format(value);

export default function HowPartnersEarnSection({ textContent, lang }: Readonly<HowPartnersEarnSectionProps>): JSX.Element {
  const [storageTb, setStorageTb] = useState(DEFAULT_TB);
  const { calculator, packageIt } = textContent;
  const points = [
    { id: 'ownPrice', icon: Tag, text: textContent.points.ownPrice },
    { id: 'noHiddenFees', icon: ShieldCheck, text: textContent.points.noHiddenFees },
    { id: 'twoWaysToBill', icon: CalendarBlank, text: textContent.points.twoWaysToBill },
  ];
  const listPrice = formatEur(LIST_PRICE_EUR_PER_TB_MONTH, lang, 2);
  const yearlySpend = formatEur(storageTb * LIST_PRICE_EUR_PER_TB_MONTH * 12, lang, 0);

  return (
    <section id="earn" className="flex w-full scroll-mt-16 flex-col gap-8 bg-neutral-17 px-5 py-10 lg:gap-10 lg:px-10 lg:py-20 xl:px-32 3xl:px-80">
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-2 lg:gap-12">
        <div className="flex flex-col gap-6">
          <div className="flex flex-col gap-6">
            <h2 className="text-30 font-bold leading-tight text-gray-95 lg:text-3xl">{textContent.title}</h2>
            <p className="text-base font-normal leading-tight text-gray-55 lg:text-xl">{textContent.description}</p>
          </div>
          <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1 rounded-16 bg-white p-6 lg:px-8">
            <span className="text-4xl font-bold text-primary lg:text-5xl">{listPrice}</span>
            <span className="text-base text-gray-80">{textContent.listPriceLabel}</span>
          </div>
          <div className="flex flex-col gap-5">
            {points.map((point) => (
              <div key={point.id} className="flex gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white"><point.icon size={24} className="text-primary" /></div>
                <div className="flex flex-col gap-1">
                  <p className="text-xl font-medium text-gray-100">{point.text.title}</p>
                  <p className="text-base font-normal leading-tight text-gray-55">{point.text.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className="flex flex-col gap-6 rounded-16 bg-white p-6 shadow-soft lg:p-8">
          <div className="flex flex-col gap-2">
            <h3 className="text-xl font-medium text-gray-100">{calculator.title}</h3>
            <p className="text-base font-normal leading-tight text-gray-55">{calculator.description}</p>
          </div>
          <div className="flex flex-col gap-3">
            <div className="flex items-baseline justify-between gap-3">
              <label htmlFor="partnerStorageRange" className="text-sm font-medium text-gray-100">{calculator.storageLabel}</label>
              <span className="whitespace-nowrap text-2xl font-bold text-gray-100">{formatStorage(storageTb, lang)}</span>
            </div>
            <input id="partnerStorageRange" type="range" min={MIN_TB} max={MAX_TB} step={STEP_TB} value={storageTb} onChange={(e) => setStorageTb(Number(e.target.value))} className="w-full cursor-pointer accent-primary" />
            <div className="flex flex-wrap gap-2">
              {STORAGE_PRESETS_TB.map((preset) => (
                <button key={preset} type="button" aria-pressed={storageTb === preset} onClick={() => setStorageTb(preset)} className={`rounded-full border px-3.5 py-1.5 text-sm font-medium transition-colors ${storageTb === preset ? 'border-primary bg-primary text-white' : 'border-gray-10 bg-white text-gray-100 hover:border-primary'}`}>{formatStorage(preset, lang)}</button>
              ))}
            </div>
          </div>
          <div className="h-px bg-gray-10" />
          <div className="flex items-baseline justify-between gap-4">
            <span className="max-w-[240px] text-sm leading-tight text-gray-80 lg:text-base">{calculator.revenueLabel}</span>
            <span className="whitespace-nowrap text-xl font-semibold text-gray-100 lg:text-2xl">{yearlySpend}</span>
          </div>
          <div className="flex flex-col gap-4">
            <div className="flex items-center justify-between gap-4 rounded-xl bg-neutral-17 p-4">
              <div className="flex flex-col gap-0.5">
                <span className="text-base font-medium text-gray-100">{calculator.marginTitle}</span>
                <span className="text-sm text-gray-80">{calculator.marginDescription}</span>
              </div>
              <span className="flex items-center gap-2 whitespace-nowrap text-sm font-medium text-primary-dark"><LockSimple size={20} />{calculator.marginLocked}</span>
            </div>
            <Link href="#contactSalesForm" className="flex h-12 items-center justify-center rounded-sm-6 bg-primary text-base font-medium text-white hover:bg-primary-dark">{calculator.cta}</Link>
            <p className="text-sm leading-tight text-gray-55">{formatText(calculator.disclaimer, { price: listPrice })}</p>
          </div>
        </div>
      </div>
      <div className="flex flex-col items-start gap-6 rounded-16 bg-white p-6 lg:flex-row lg:items-center lg:justify-between lg:p-8">
        <div className="flex flex-col gap-2">
          <p className="text-xl font-medium text-gray-100">{packageIt.title}</p>
          <p className="text-base font-normal leading-tight text-gray-55">{packageIt.description}</p>
        </div>
        <Link href="#contactSalesForm" className="flex h-12 shrink-0 items-center justify-center whitespace-nowrap rounded-sm-6 border border-primary px-6 text-base font-medium text-primary hover:bg-primary/5">{packageIt.cta}</Link>
      </div>
    </section>
  );
}

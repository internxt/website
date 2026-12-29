import { Aperture, CalendarCheck, CellTower, Check, CloudArrowUp, Envelope, ShieldPlus, Sparkle, VideoConference } from '@phosphor-icons/react';
import Link from 'next/link';
import { useRouter } from 'next/router';
import { addLangToDriveURL } from '@/lib/auth';
import { NewYearHeroSection as NewYearHeroSectionText } from '@/assets/types/specialOfferTemplate';
import { HighlightText } from '../components/HighlightText';
import { parseDynamicText } from '@/components/utils/parse-dynamic-text';
import NewYearHeroIllustration from './NewYearHeroIllustration';
import Sparkles from './Sparkles';

interface NewYearHeroSectionProps {
  textContent: NewYearHeroSectionText;
  percentOff: string;
  redirectUrl?: string;
}

const DOTS = [
  'left-[2%] top-[14%] h-1.5 w-4 bg-[#D4A955]',
  'left-[62%] top-[3%] h-2 w-2 bg-blue-50',
  'right-[3%] top-[9%] h-1.5 w-4 bg-[#D4A955]',
  'left-[46%] top-[87%] h-1.5 w-1.5 bg-blue-50',
  'left-[71%] top-[96%] h-2 w-2 bg-[#D4A955]',
  'left-[18%] top-[97%] h-1.5 w-4 bg-[#D4A955]',
];
const STARS = ['left-[90%] top-[89%] h-3 w-3 text-blue-40'];

export default function NewYearHeroSection({
  textContent,
  percentOff,
  redirectUrl = '#billingButtons',
}: Readonly<NewYearHeroSectionProps>): JSX.Element {
  const router = useRouter();
  const href = addLangToDriveURL(redirectUrl, router.locale);

  const products = [
    { icon: CloudArrowUp, text: textContent.products.drive },
    { icon: ShieldPlus, text: textContent.products.antivirus },
    { icon: Sparkle, text: textContent.products.cleaner },
    { icon: CellTower, text: textContent.products.vpn },
    { icon: VideoConference, text: textContent.products.meet },
    { icon: Envelope, text: textContent.products.mail },
    { icon: Aperture, text: textContent.products.photos },
  ];

  const hasDiscount = percentOff !== '0';
  const parsePercentText = (text: string) => parseDynamicText(text, { discount: percentOff });

  return (
    <section
      className="relative mt-20 flex h-min w-full flex-row items-center justify-center overflow-hidden py-10 lg:mt-16 lg:min-h-[657px] lg:justify-between lg:pl-10 lg:pr-4 xl:pl-32 xl:pr-16 3xl:pl-80 3xl:pr-60"
      style={{ background: 'linear-gradient(180deg, #E5EFFF 0%, #FFFFFF 100%)' }}
    >
      <Sparkles dots={DOTS} stars={STARS} className="hidden lg:block" />
      <div className="flex h-min w-[345px] flex-col justify-center gap-6 lg:w-[606px]">
        <div className="flex w-full flex-wrap items-start justify-start gap-2 lg:flex-nowrap lg:justify-between">
          {products.map((feature) => (
            <div key={feature.text} className="flex h-6 w-min flex-row items-center justify-center gap-1 rounded bg-white/50 px-1 py-0.5 shadow-sm lg:h-8 lg:px-2 lg:py-1">
              <feature.icon className="h-5 w-5 text-primary lg:h-6 lg:w-6" />
              <p className="whitespace-nowrap text-sm font-medium leading-tight text-gray-80 lg:pt-[2px]">{feature.text}</p>
            </div>
          ))}
        </div>

        <div className="flex flex-col gap-3">
          <div className="flex flex-row items-center gap-2 text-[#9A7B2F]">
            <CalendarCheck className="h-5 w-5" weight="bold" />
            <p className="text-sm font-semibold leading-tight">{textContent.eyebrow}</p>
          </div>
          <h1 className="text-30 font-semibold leading-tight text-gray-100 lg:text-5xl"><HighlightText text={textContent.title} /></h1>
        </div>

        <div className="flex w-full flex-col justify-center gap-4">
          {hasDiscount && (
            <span className="w-min whitespace-nowrap rounded-sm-6 border border-primary/20 bg-neutral-37 px-3 py-1.5 text-base font-semibold leading-tight text-primary">{parsePercentText(textContent.subtitle)}</span>
          )}
          <p className="font-regular text-lg leading-tight text-gray-80 lg:text-xl">
            {textContent.description.split(/(\*\*.*?\*\*)/).map((part) => (part.startsWith('**') ? <strong key={part} className="font-semibold text-gray-100">{parsePercentText(part.slice(2, -2))}</strong> : part))}
          </p>
        </div>

        <ul className="flex flex-col gap-3">
          {textContent.checklist.map((item) => (
            <li key={item} className="flex gap-2.5 text-base leading-tight text-gray-80"><Check size={20} weight="bold" className="shrink-0 text-primary" />{item}</li>
          ))}
        </ul>

        <div className="flex h-min w-full flex-col justify-center gap-3">
          <div className="flex flex-row flex-wrap gap-3">
            <Link href={href} className="z-10 flex items-center justify-center gap-2 whitespace-nowrap rounded-sm-6 bg-primary px-7 py-3 text-base font-medium text-white hover:bg-primary-dark"><Check className="h-5 w-5" weight="bold" />{textContent.cta}</Link>
            <Link href={href} className="z-10 flex items-center justify-center whitespace-nowrap rounded-sm-6 border border-primary bg-white px-7 py-3 text-base font-medium text-primary hover:bg-neutral-37">{textContent.secondaryCta}</Link>
          </div>
          <p className="text-sm leading-tight text-gray-55">{textContent.guarantee}</p>
        </div>
      </div>

      <NewYearHeroIllustration textContent={textContent.illustration} />
    </section>
  );
}

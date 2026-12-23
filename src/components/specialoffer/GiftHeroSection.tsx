import { Aperture, CellTower, CloudArrowUp, Envelope, Gift, ShieldPlus, Sparkle, VideoConference } from '@phosphor-icons/react';
import Image from 'next/image';
import Link from 'next/link';
import { useRouter } from 'next/router';
import { addLangToDriveURL } from '@/lib/auth';
import { getImage } from '@/lib/getImage';
import { Campaign } from '@/lib/helpers/campaigns';
import { HeroSection } from '@/assets/types/specialOfferTemplate';
import { HighlightText } from '../components/HighlightText';
import { formatText } from '@/components/utils/format-text';

interface GiftHeroSectionProps {
  textContent: HeroSection;
  percentOff: string;
  campaign: Campaign;
  lifetimeText?: boolean;
  image?: string;
  redirectUrl?: string;
}

export default function GiftHeroSection({
  textContent: langJson,
  percentOff,
  campaign,
  lifetimeText,
  image = '/images/campaigns/christmas/christmas-gift.webp',
  redirectUrl = '#billingButtons',
}: Readonly<GiftHeroSectionProps>): JSX.Element {
  const router = useRouter();
  const heroText = lifetimeText ? { ...langJson, ...langJson.lifetimeText } : langJson;
  const textContent: HeroSection = formatText(heroText, langJson.campaigns?.[campaign] ?? {});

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
  const parsePercentText = (text: string) =>
    typeof text === 'string' ? text.replaceAll('{{discount}}', percentOff) : text;

  return (
    <section
      className="mt-20 flex h-min w-full flex-row items-center justify-center overflow-hidden py-10 lg:mt-16 lg:h-[657px] lg:justify-between lg:pl-10 lg:pr-4 xl:pl-32 xl:pr-16 3xl:pl-80 3xl:pr-60"
      style={{ background: 'linear-gradient(180deg, #E5EFFF 0%, #FFFFFF 100%)' }}
    >
      <div className="flex h-min w-[345px] flex-col justify-center gap-6 lg:h-[480px] lg:w-[606px] lg:justify-between">
        <div className="flex w-full flex-wrap items-start justify-start gap-2 lg:flex-nowrap lg:justify-between">
          {products.map((feature) => (
            <div
              key={feature.text}
              className="flex h-6 w-min flex-row items-center justify-center gap-1 rounded bg-white/50 px-1 py-0.5 shadow-sm lg:h-8 lg:px-2 lg:py-1"
            >
              <feature.icon className="h-5 w-5 text-primary lg:h-6 lg:w-6" />
              <p className="whitespace-nowrap text-sm font-medium leading-tight text-gray-80 lg:pt-[2px]">
                {feature.text}
              </p>
            </div>
          ))}
        </div>

        <div className="flex flex-col gap-3">
          <div className="flex flex-row items-center gap-2 text-red">
            <Gift className="h-6 w-6" weight="fill" />
            <p className="text-base font-semibold leading-tight">{textContent.eyebrow}</p>
          </div>
          <h1 className="text-30 font-semibold leading-tight text-gray-100 lg:text-5xl">
            <HighlightText text={textContent.title} />
          </h1>
        </div>

        <div className="flex w-full flex-col justify-center gap-4">
          {hasDiscount && (
            <span className="flex w-min flex-row items-center gap-1 whitespace-nowrap rounded-2 bg-neutral-37 px-1 py-0.5 text-base font-semibold leading-tight text-primary lg:text-xl">
              {parsePercentText(textContent.subtitle)}
            </span>
          )}
          <p className="font-regular text-lg leading-tight text-gray-100 lg:text-xl">
            {parsePercentText(textContent.description)}
          </p>
        </div>

        <div className="flex h-min w-full flex-col justify-center gap-3">
          <Link
            href={addLangToDriveURL(redirectUrl, router.locale)}
            className="z-10 flex w-max items-center justify-center gap-2 whitespace-nowrap rounded-sm-6 bg-primary px-7 py-3 text-base font-medium text-white hover:bg-primary-dark"
          >
            <Gift className="h-5 w-5" weight="fill" />
            {textContent.claimDeal}
          </Link>
          <p className="text-sm leading-tight text-gray-55">{textContent.guarantee}</p>
        </div>
      </div>

      <div className="hidden h-[500px] w-[562px] justify-center lg:flex">
        <Image
          src={getImage(image)}
          alt="Internxt gift illustration"
          height={468}
          width={562}
          quality={100}
          priority
        />
      </div>
    </section>
  );
}

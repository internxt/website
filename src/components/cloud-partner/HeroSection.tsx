import Image from 'next/image';
import Link from 'next/link';
import { getImage } from '@/lib/getImage';
import { CloudPartnerText } from '@/assets/types/cloud-partner';

interface HeroSectionProps {
  textContent: CloudPartnerText['HeroSection'];
  href?: string;
  TitleTag?: 'h1' | 'h2';
  offsetNavbar?: boolean;
}

export default function HeroSection({ textContent, href = '#contactSalesForm', TitleTag = 'h1', offsetNavbar = true }: Readonly<HeroSectionProps>): JSX.Element {
  return (
    <section
      className={`flex flex-col items-center justify-between gap-10 px-5 pb-10 lg:flex-row lg:gap-16 lg:px-10 xl:px-32 3xl:px-80 ${offsetNavbar ? 'mt-20 pt-16 lg:mt-16 lg:pt-20' : 'pt-16 lg:pt-20'}`}
      style={{ background: 'linear-gradient(180deg, #E5EFFF 0%, #FFFFFF 100%)' }}
    >
      <div className="flex w-full flex-col gap-8 lg:max-w-[560px]">
        <div className="flex flex-col gap-4">
          <TitleTag className="text-3xl font-semibold leading-tight text-primary lg:text-4xl">{textContent.title}</TitleTag>
          <p className="text-xl font-semibold leading-tight text-gray-95 lg:text-2xl">{textContent.description}</p>
          <p className="text-base leading-tight text-gray-55 lg:text-lg">{textContent.tagline}</p>
        </div>
        <Link href={href} className="flex h-12 w-full items-center justify-center whitespace-nowrap rounded-sm-6 bg-primary px-7 text-base font-medium text-white hover:bg-primary-dark lg:w-max">{textContent.cta}</Link>
      </div>
      <Image src={getImage('/images/cloud-partners/HeroSection.webp')} alt="Internxt S3 partner programme" height={600} width={600} quality={100} className="w-full max-w-[520px]" />
    </section>
  );
}

import Link from 'next/link';
import { Check, Code, HardDrives, ShareNetwork } from '@phosphor-icons/react';
import { CloudPartnerText } from '@/assets/types/cloud-partner';

interface PartnerRoutesSectionProps {
  textContent: CloudPartnerText['PartnerRoutesSection'];
}

export default function PartnerRoutesSection({ textContent }: Readonly<PartnerRoutesSectionProps>): JSX.Element {
  const cards = [
    { id: 'distributors', icon: ShareNetwork, text: textContent.cards.distributors },
    { id: 'mspsResellers', icon: HardDrives, text: textContent.cards.mspsResellers },
    { id: 'serviceProviders', icon: Code, text: textContent.cards.serviceProviders },
  ];

  return (
    <section className="flex w-full flex-col items-center gap-8 bg-neutral-17 px-5 py-10 lg:gap-16 lg:px-10 lg:py-20 xl:px-32 3xl:px-80">
      <div className="flex w-full max-w-[1000px] flex-col gap-6 lg:items-center lg:text-center">
        <h2 className="text-30 font-bold leading-tight text-gray-95 lg:text-3xl">{textContent.title}</h2>
        <p className="text-base font-normal leading-tight text-gray-55 lg:text-xl">{textContent.description}</p>
      </div>
      <div className="grid w-full grid-cols-1 gap-6 lg:grid-cols-3 lg:gap-8">
        {cards.map((card) => (
          <div key={card.id} className="flex flex-col gap-6 rounded-16 border border-primary bg-white p-6 lg:p-8">
            <div className="flex flex-col">
              <card.icon size={40} className="mb-4 shrink-0 text-primary" />
              <h3 className="text-xl font-medium text-gray-100">{card.text.title}</h3>
              <p className="pt-4 text-base font-normal leading-tight text-gray-55">{card.text.description}</p>
            </div>
            <ul className="flex flex-col gap-2.5">
              {card.text.bullets.map((bullet) => (
                <li key={bullet} className="flex gap-2.5 text-base leading-tight text-gray-80"><Check size={20} weight="bold" className="shrink-0 text-primary" />{bullet}</li>
              ))}
            </ul>
            <Link href="#contactSalesForm" className="mt-auto text-base font-medium text-primary hover:text-primary-dark">{card.text.cta}</Link>
          </div>
        ))}
      </div>
    </section>
  );
}

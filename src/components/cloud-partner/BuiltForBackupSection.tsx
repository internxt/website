import { Clock, Globe, List, Lock } from '@phosphor-icons/react';
import { CloudPartnerText } from '@/assets/types/cloud-partner';

interface BuiltForBackupSectionProps {
  textContent: CloudPartnerText['BuiltForBackupSection'];
}

const SETUP_GUIDES_URL = 'https://help.internxt.com/en/collections/10286865-s3';
const ICONS = [List, Lock, Clock, Globe];

export default function BuiltForBackupSection({ textContent }: Readonly<BuiltForBackupSectionProps>): JSX.Element {
  return (
    <section className="flex w-full flex-col items-center gap-8 bg-neutral-17 px-5 py-10 lg:gap-16 lg:px-10 lg:py-20 xl:px-32 3xl:px-80">
      <div className="flex w-full max-w-[1000px] flex-col gap-6 lg:items-center lg:text-center">
        <h2 className="text-30 font-bold leading-tight text-gray-95 lg:text-3xl">{textContent.title}</h2>
        <p className="text-base font-normal leading-tight text-gray-55 lg:text-xl">{textContent.description}</p>
      </div>
      <div className="grid w-full grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4 lg:gap-8">
        {textContent.cards.map((card, index) => {
          const Icon = ICONS[index];
          return (
            <div key={card.title} className="flex flex-col gap-6 rounded-16 bg-white p-6 lg:p-8">
              <div className="flex flex-col">
                <Icon size={40} className="mb-4 shrink-0 text-primary" />
                <h3 className="text-xl font-medium text-gray-100">{card.title}</h3>
                <p className="pt-4 text-base font-normal leading-tight text-gray-55">{card.description}</p>
              </div>
              {card.cta && <a href={SETUP_GUIDES_URL} target="_blank" rel="noopener noreferrer" className="mt-auto text-base font-medium text-primary hover:text-primary-dark">{card.cta}</a>}
            </div>
          );
        })}
      </div>
    </section>
  );
}

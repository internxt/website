import { Atom, Check, CheckSquare, Code, EyeSlash } from '@phosphor-icons/react';
import { ResolutionsSection as ResolutionsSectionText } from '@/assets/types/specialOfferTemplate';

interface ResolutionsSectionProps {
  textContent: ResolutionsSectionText;
}

export default function ResolutionsSection({ textContent }: Readonly<ResolutionsSectionProps>): JSX.Element {
  const cards = [
    { id: 'postQuantum', icon: Atom, text: textContent.cards.postQuantum },
    { id: 'openSource', icon: Code, text: textContent.cards.openSource },
    { id: 'zeroKnowledge', icon: EyeSlash, text: textContent.cards.zeroKnowledge },
  ];

  return (
    <section className="flex w-full flex-col items-center gap-8 bg-white px-5 py-10 lg:gap-16 lg:px-10 lg:py-20 xl:px-32 3xl:px-80">
      <div className="flex w-full max-w-[1000px] flex-col items-center gap-6 text-center">
        <span className="rounded-100 bg-[#FBF3E4] px-3 py-1 text-xs font-semibold uppercase tracking-wide text-[#9A7B2F]">{textContent.eyebrow}</span>
        <h2 className="text-30 font-bold leading-tight text-gray-95 lg:text-3xl">{textContent.title}</h2>
        <p className="text-base font-normal leading-tight text-gray-55 lg:text-xl">{textContent.description}</p>
      </div>
      <div className="grid w-full grid-cols-1 gap-6 lg:grid-cols-3 lg:gap-8">
        {cards.map((card) => (
          <div key={card.id} className="flex flex-col gap-6 overflow-hidden rounded-16 border border-cool-gray-20 bg-white px-6 pb-6 lg:px-8 lg:pb-8">
            <div className="-mx-6 h-1.5 bg-[linear-gradient(90deg,#F3DDA6_0%,#D4A955_100%)] lg:-mx-8" />
            <p className="flex flex-row items-center gap-2 text-sm font-medium text-gray-80"><CheckSquare className="h-4 w-4 text-[#D4A955]" weight="fill" />{card.text.label}</p>
            <div className="relative w-min">
              <div className="flex h-16 w-16 items-center justify-center rounded-xl bg-neutral-37"><card.icon className="h-8 w-8 text-primary" /></div>
              <span className="absolute -bottom-1 -right-1 flex h-5 w-5 items-center justify-center rounded-100 bg-primary ring-2 ring-white"><Check className="h-3 w-3 text-white" weight="bold" /></span>
            </div>
            <h3 className="text-xl font-medium leading-tight text-gray-100">{card.text.title}</h3>
            <p className="text-base font-normal leading-tight text-gray-55">{card.text.description}</p>
            <div className="mt-auto flex flex-col gap-2 rounded-xl bg-neutral-17 p-5">
              <p className="text-sm font-semibold text-primary">{textContent.meaningTitle}</p>
              <p className="text-base leading-tight text-gray-80">{card.text.meaning}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

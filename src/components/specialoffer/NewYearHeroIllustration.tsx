import { Check, ShieldCheck, Sparkle } from '@phosphor-icons/react';
import { NewYearIllustration } from '@/assets/types/specialOfferTemplate';
import Sparkles from './Sparkles';

interface NewYearHeroIllustrationProps {
  textContent: NewYearIllustration;
}

const DOTS = [
  'left-[175px] top-[61px] h-[7px] w-[7px] bg-primary',
  'left-[338px] top-[69px] h-[5px] w-[12px] bg-primary',
  'left-[121px] top-[102px] h-[6px] w-[14px] bg-[#D4A955]',
  'left-[383px] top-[143px] h-[8px] w-[8px] bg-[#D4A955]',
];
const STARS = ['left-[103px] top-[326px] h-[10px] w-[10px] text-[#D4A955]'];

export default function NewYearHeroIllustration({ textContent }: Readonly<NewYearHeroIllustrationProps>): JSX.Element {
  return (
    <div className="relative hidden h-[453px] w-[562px] lg:my-[23.5px] lg:block">
      <div className="absolute left-[39px] top-[20px] h-[413px] w-[452px] rounded-[56%_44%_47%_53%/47%_52%_48%_53%] bg-[linear-gradient(135deg,#D6E7FF_0%,#B5CCF3_100%)]" />
      <Sparkles dots={DOTS} stars={STARS} />
      <div className="absolute left-[117px] top-[108px] h-[208px] w-[225px] -rotate-[4.3deg] rounded-2xl bg-white shadow-subtle-hard">
        <div className="relative flex h-[43px] items-center justify-center rounded-t-2xl bg-primary">
          <span className="absolute -top-1.5 left-[42px] h-[21px] w-[13px] rounded-full bg-[#081848]" />
          <span className="absolute -top-1.5 left-[170px] h-[21px] w-[13px] rounded-full bg-[#081848]" />
          <p className="text-sm font-bold uppercase tracking-[0.2em] text-white">{textContent.month}</p>
        </div>
        <div className="flex flex-col items-center gap-2 pt-2.5">
          <p className="text-[104px] font-bold leading-none text-[#081848]">1</p>
          <p className="text-lg font-semibold tracking-[0.3em] text-[#9A7B2F]">{textContent.year}</p>
        </div>
      </div>
      <div className="absolute left-[44px] top-[64px] flex h-[61px] w-[61px] items-center justify-center rounded-full bg-[#FBF3E4] shadow-subtle-hard"><Sparkle weight="fill" className="h-[22px] w-[22px] text-[#D4A955]" /></div>
      <div className="absolute left-[396px] top-[62px] flex h-[57px] w-[57px] items-center justify-center rounded-2xl bg-white shadow-subtle-hard"><ShieldCheck weight="fill" className="h-6 w-6 text-primary" /></div>
      <div className="absolute left-[272px] top-[248px] flex min-h-[132px] w-[240px] rotate-[3deg] flex-col rounded-2xl bg-white p-4 shadow-subtle-hard">
        <p className="text-xs font-bold uppercase leading-4 tracking-[0.2em] text-[#9A7B2F]">{textContent.listTitle}</p>
        <ul className="mt-4 flex flex-col gap-[11px]">
          {textContent.discarded.map((item) => (
            <li key={item} className="flex items-start gap-2 text-sm leading-tight text-cool-gray-40"><span className="mt-[1px] h-[15px] w-[15px] shrink-0 rounded-[3px] border-[1.5px] border-gray-20" /><span className="line-through">{item}</span></li>
          ))}
          <li className="flex items-start gap-2 text-sm font-bold leading-tight text-[#081848]"><span className="mt-[1px] flex h-4 w-4 shrink-0 items-center justify-center rounded-[3px] bg-primary"><Check weight="bold" className="h-3.5 w-3.5 text-white" /></span>{textContent.kept}</li>
        </ul>
      </div>
    </div>
  );
}

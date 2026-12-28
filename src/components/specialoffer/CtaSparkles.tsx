import Sparkles from './Sparkles';

const DOTS = [
  'left-16 top-12 h-1 w-3 bg-[#F3DDA6]',
  'bottom-10 left-[14%] h-1.5 w-1.5 bg-[#F3DDA6]',
  'right-[10%] top-1/2 h-1 w-4 bg-blue-40',
  'bottom-12 right-[26%] h-1.5 w-1.5 bg-blue-40',
];
const STARS = ['left-[22%] top-6 h-3 w-3 text-blue-30', 'right-[8%] top-10 h-4 w-4 text-[#F3DDA6]'];

export default function CtaSparkles(): JSX.Element {
  return <Sparkles dots={DOTS} stars={STARS} className="hidden rounded-20 lg:block" />;
}

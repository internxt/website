import { Sparkle } from '@phosphor-icons/react';

interface SparklesProps {
  dots: string[];
  stars: string[];
  className?: string;
}

export default function Sparkles({ dots, stars, className = '' }: Readonly<SparklesProps>): JSX.Element {
  return (
    <div className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}>
      {dots.map((dot) => <span key={dot} className={`absolute rounded-full ${dot}`} />)}
      {stars.map((star) => <Sparkle key={star} weight="fill" className={`absolute ${star}`} />)}
    </div>
  );
}

import { cn } from '@/lib/utils';

interface SectionKickerProps {
  number: string;
  label: string;
  inverted?: boolean;
  className?: string;
}

export default function SectionKicker({
  number,
  label,
  inverted = false,
  className,
}: SectionKickerProps) {
  return (
    <div className={cn('inline-flex items-center gap-2.5', className)}>
      <span
        className={cn(
          'inline-flex items-center justify-center w-7 h-7 rounded-md font-display text-[12px] font-extrabold tabular-nums shrink-0',
          inverted
            ? 'bg-white text-[#5B1878]'
            : 'bg-[#5B1878] text-white',
        )}
      >
        {number}
      </span>
      <span
        className={cn(
          'font-display text-[12px] font-bold tracking-[0.06em] whitespace-nowrap',
          inverted ? 'text-[#FBCFE8]' : 'text-[#A81263]',
        )}
      >
        {label}
      </span>
    </div>
  );
}

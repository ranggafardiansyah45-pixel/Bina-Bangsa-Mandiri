import Image from 'next/image';
import schoolLogoImg from '@/public/assets/aistudio/Screenshot_20261216-122400_e6ff2441_e6ff2441.jpg';
import { cn } from '@/lib/utils';

interface SchoolLogoProps {
  compact?: boolean;
  inverted?: boolean;
  className?: string;
}

export default function SchoolLogo({
  compact = false,
  inverted = false,
  className,
}: SchoolLogoProps) {
  return (
    <span className={cn('inline-flex items-center gap-2.5 shrink-0', className)}>
      <span
        aria-hidden="true"
        className={cn(
          'relative rounded-full bg-white overflow-hidden shrink-0',
          inverted
            ? 'ring-1 ring-white/85 shadow-sm'
            : 'ring-1 ring-[#A81263]/15 shadow-xs',
          compact ? 'w-10 h-10' : 'w-11 h-11',
        )}
      >
        <Image
          src={schoolLogoImg}
          alt=""
          fill
          sizes={compact ? '40px' : '44px'}
          priority={inverted}
          referrerPolicy="no-referrer"
          className="object-contain"
        />
      </span>
      <span className="flex flex-col leading-none text-left">
        <span
          className={cn(
            'text-[10.5px] font-semibold tracking-[0.08em] whitespace-nowrap',
            inverted ? 'text-[#FBCFE8]' : 'text-[#A81263]',
          )}
        >
          Sekolah
        </span>
        <span
          className={cn(
            'font-display font-extrabold tracking-[-0.02em] whitespace-nowrap mt-0.5',
            inverted ? 'text-white' : 'text-[#171B36]',
            compact ? 'text-[14.5px]' : 'text-[15.5px]',
          )}
        >
          Bina Bangsa Mandiri
        </span>
      </span>
    </span>
  );
}

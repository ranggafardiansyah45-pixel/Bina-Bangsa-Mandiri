'use client';

import { useEffect, useState } from 'react';
import Image, { type StaticImageData } from 'next/image';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import {
  ArrowUpRight,
  BookOpen,
  HeartHandshake,
  Trophy,
  Users,
} from 'lucide-react';
import heroGroupImg from '@/public/assets/aistudio/IMG_bba22f9f-82c5-4fbb-a146-b1ca410237b2_4f0dd9e6.jpg';
import heroClassroomImg from '@/public/assets/aistudio/Screenshot_20261217-190556_756a91a0.jpg';
import heroPaskibraImg from '@/public/assets/aistudio/IMG_0db8757c-1b8e-45f8-be68-61407ac08c57_7d7b57bd.jpg';
import {
  HERO_HIGHLIGHTS,
  type HighlightIconKey,
  type ProfileTabId,
} from '@/lib/school-data';
import { Reveal, useCompactMotion } from './MotionProvider';
import { cn } from '@/lib/utils';

interface HeroSectionProps {
  onOpenAbout: () => void;
  onOpenPpdb: () => void;
  onOpenProfileTab: (tab: ProfileTabId) => void;
}

interface HeroSlide {
  index: string;
  eyebrow: string;
  line1: string;
  line2: string;
  line3?: string;
  highlightLine2?: boolean;
  subtitle: string;
  image: StaticImageData;
  imageAlt: string;
  objectPositionClass: string;
  secondaryLabel: string;
  secondaryTab: ProfileTabId;
}

const HERO_SLIDES: HeroSlide[] = [
  {
    index: '01',
    eyebrow: 'IMTAQ · IPTEK · MANDIRI',
    line1: 'Membentuk Generasi',
    line2: 'Cerdas, Berkarakter,',
    line3: 'dan Berprestasi',
    highlightLine2: true,
    subtitle:
      'Yayasan Bina Bangsa Mandiri — SMP, SMA, dan SMK di Cikeas & Wanaherang, Gunung Putri, Bogor. Membangun peserta didik yang berilmu, kreatif, dan siap menghadapi masa depan.',
    image: heroGroupImg,
    imageAlt:
      'Siswa dan guru Sekolah Bina Bangsa Mandiri berfoto bersama di halaman depan gedung sekolah',
    objectPositionClass: 'object-[56%_36%] lg:object-[62%_38%]',
    secondaryLabel: 'Tentang Kami',
    secondaryTab: 'identitas',
  },
  {
    index: '02',
    eyebrow: 'DUA KAMPUS UTAMA · BOGOR',
    line1: 'Lingkungan Belajar',
    line2: 'Modern & Nyaman',
    highlightLine2: true,
    subtitle:
      'Didukung Kampus Wanaherang (22 ruang kelas, 2 lantai) dan Kampus Cikeas (140 ruang kelas, 5 lantai) lengkap dengan laboratorium, perpustakaan, serta sarana olahraga.',
    image: heroClassroomImg,
    imageAlt:
      'Suasana ruang kelas dan kegiatan belajar siswa Sekolah Bina Bangsa Mandiri',
    objectPositionClass: 'object-[60%_60%] lg:object-[66%_56%]',
    secondaryLabel: 'Lihat Fasilitas',
    secondaryTab: 'kampus',
  },
  {
    index: '03',
    eyebrow: 'BERDIRI SEJAK 1981 · AKREDITASI A',
    line1: 'Wujudkan Prestasi',
    line2: 'Masa Depan Mandiri',
    highlightLine2: true,
    subtitle:
      'Unit SMP, SMA, dan SMK memperoleh Akreditasi A dengan pendekatan pembelajaran aktif, inovatif, disiplin, religius, serta dukungan tenaga pendidik profesional.',
    image: heroPaskibraImg,
    imageAlt:
      'Tim Paskibra Sekolah Bina Bangsa Mandiri berbaris di halaman depan gedung sekolah',
    objectPositionClass: 'object-[56%_44%] lg:object-[62%_42%]',
    secondaryLabel: 'Sejarah Sekolah',
    secondaryTab: 'sejarah',
  },
];

function HighlightIcon({ icon }: { icon: HighlightIconKey }) {
  const cls = 'w-5 h-5 shrink-0';
  switch (icon) {
    case 'book':
      return <BookOpen className={cls} strokeWidth={1.85} />;
    case 'users':
      return <Users className={cls} strokeWidth={1.85} />;
    case 'trophy':
      return <Trophy className={cls} strokeWidth={1.85} />;
    case 'heart':
      return <HeartHandshake className={cls} strokeWidth={1.85} />;
  }
}

const HIGHLIGHT_TONES: Record<HighlightIconKey, string> = {
  book: 'bg-[#F4EEF9] text-[#5B1878] ring-[#5B1878]/12 group-hover:bg-[#5B1878] group-hover:text-white group-hover:ring-[#5B1878]',
  users:
    'bg-[#FDF2F8] text-[#A81263] ring-[#A81263]/14 group-hover:bg-[#A81263] group-hover:text-white group-hover:ring-[#A81263]',
  trophy:
    'bg-[#F9EFF6] text-[#88115B] ring-[#88115B]/14 group-hover:bg-[#88115B] group-hover:text-white group-hover:ring-[#88115B]',
  heart:
    'bg-[#FCEEF6] text-[#C21872] ring-[#C21872]/14 group-hover:bg-[#C21872] group-hover:text-white group-hover:ring-[#C21872]',
};

export default function HeroSection({
  onOpenAbout,
  onOpenPpdb,
  onOpenProfileTab,
}: HeroSectionProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const prefersReducedMotion = useReducedMotion();
  const compactMotion = useCompactMotion();
  const textBlur = prefersReducedMotion ? 0 : compactMotion ? 3 : 6;

  useEffect(() => {
    if (paused || prefersReducedMotion) return;

    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 6500);
    return () => clearInterval(timer);
  }, [paused, prefersReducedMotion, activeIndex]);

  const currentSlide = HERO_SLIDES[activeIndex];

  return (
    <section
      id="beranda"
      className="relative w-full bg-[#140524] overflow-x-clip"
    >
      {/* Full-Screen Cinematic Image Hero */}
      <div
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
        className="relative w-full min-h-[540px] sm:min-h-[570px] lg:min-h-[590px] lg:h-[78svh] lg:max-h-[685px] xl:max-h-[710px] flex flex-col justify-between overflow-hidden"
      >
        {/* Foto latar penuh terpasang bersamaan agar transisi cross-dissolve mulus tanpa jeda */}
        <div className="pointer-events-none absolute inset-0 z-0">
          {HERO_SLIDES.map((slide, idx) => {
            const isActive = idx === activeIndex;
            return (
              <motion.div
                key={slide.index}
                aria-hidden={!isActive}
                initial={false}
                animate={{
                  opacity: isActive ? 1 : 0,
                  scale: prefersReducedMotion ? 1 : isActive ? 1 : 1.06,
                }}
                transition={{
                  opacity: {
                    duration: prefersReducedMotion ? 0.25 : 1.25,
                    ease: isActive
                      ? [0.22, 1, 0.36, 1]
                      : [0.4, 0, 0.6, 1],
                  },
                  scale: prefersReducedMotion
                    ? { duration: 0 }
                    : isActive
                      ? { duration: 7.4, ease: [0.25, 0.1, 0.25, 1] }
                      : { duration: 0.01, delay: 1.3 },
                }}
                className={cn(
                  'absolute inset-0 will-change-[opacity,transform]',
                  isActive ? 'z-[1]' : 'z-0',
                )}
              >
                <Image
                  src={slide.image}
                  alt={slide.imageAlt}
                  fill
                  priority={idx === 0}
                  loading={idx === 0 ? undefined : 'eager'}
                  placeholder="blur"
                  quality={80}
                  sizes="100vw"
                  referrerPolicy="no-referrer"
                  className={cn('object-cover', slide.objectPositionClass)}
                />
              </motion.div>
            );
          })}
        </div>

        {/* Lapisan scrim atmosfer ungu-magenta gelap */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 hidden lg:block hero-cinema-left-scrim"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 lg:hidden hero-cinema-mobile-scrim"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 hero-cinema-top-scrim"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 hero-cinema-glow"
        />

        {/* Spacer untuk fixed transparent navbar */}
        <div aria-hidden="true" className="h-[68px] lg:h-[76px] shrink-0" />

        {/* Blok tipografi editorial sisi kiri */}
        <div className="relative z-10 w-full max-w-[1280px] mx-auto px-5 lg:px-8 my-auto pt-8 pb-4 lg:py-4">
          <div className="max-w-[590px]">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentSlide.index}
                initial={{
                  opacity: 0,
                  y: prefersReducedMotion ? 0 : compactMotion ? 8 : 14,
                  filter: textBlur > 0 ? `blur(${textBlur}px)` : 'blur(0px)',
                }}
                animate={{
                  opacity: 1,
                  y: 0,
                  filter: 'blur(0px)',
                  transitionEnd: { filter: 'none' },
                }}
                exit={{
                  opacity: 0,
                  y: prefersReducedMotion ? 0 : -8,
                  filter:
                    textBlur > 0
                      ? `blur(${Math.max(2, textBlur - 2)}px)`
                      : 'blur(0px)',
                }}
                transition={{
                  duration: prefersReducedMotion ? 0.2 : compactMotion ? 0.45 : 0.62,
                  ease: [0.22, 1, 0.36, 1],
                }}
              >
                <p className="text-[11px] sm:text-[12px] font-medium uppercase tracking-[0.24em] text-white/80">
                  {currentSlide.eyebrow}
                </p>

                <h1 className="mt-3.5 font-editorial italic font-semibold text-[clamp(2.2rem,4.3vw,3.85rem)] leading-[1.06] tracking-[-0.015em] text-white hero-headline-shadow text-balance">
                  <span className="block">{currentSlide.line1}</span>
                  <span
                    className={cn(
                      'block',
                      currentSlide.highlightLine2
                        ? 'text-[#FBCFE8]'
                        : 'text-white',
                    )}
                  >
                    {currentSlide.line2}
                  </span>
                  {currentSlide.line3 && (
                    <span className="block">{currentSlide.line3}</span>
                  )}
                </h1>

                <p className="mt-4 text-[14px] sm:text-[15px] leading-[1.62] text-white/82 max-w-[440px]">
                  {currentSlide.subtitle}
                </p>
              </motion.div>
            </AnimatePresence>

            {/* Tombol CTA pill utama + tombol sekunder ikon lingkaran */}
            <motion.div
              initial={{
                opacity: 0,
                y: prefersReducedMotion ? 0 : 12,
                filter:
                  textBlur > 0
                    ? `blur(${Math.min(4, textBlur)}px)`
                    : 'blur(0px)',
              }}
              animate={{
                opacity: 1,
                y: 0,
                filter: 'blur(0px)',
                transitionEnd: { filter: 'none' },
              }}
              transition={{
                duration: prefersReducedMotion ? 0.2 : 0.56,
                delay: prefersReducedMotion ? 0 : 0.14,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="mt-6 lg:mt-7 flex flex-wrap items-center gap-4 sm:gap-6"
            >
              <button
                type="button"
                onClick={onOpenPpdb}
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full hero-cta-pill text-[13.5px] font-semibold whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-[#140524] focus-visible:ring-white"
              >
                <span>PPDB Siswa Baru</span>
                <ArrowUpRight className="w-4 h-4 shrink-0" strokeWidth={2} />
              </button>

              <button
                type="button"
                onClick={() =>
                  activeIndex === 0
                    ? onOpenAbout()
                    : onOpenProfileTab(currentSlide.secondaryTab)
                }
                className="inline-flex items-center gap-3 text-left group cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F9A8D4] rounded-full pr-2"
              >
                <span
                  aria-hidden="true"
                  className="w-11 h-11 rounded-full border border-white/60 bg-white/[0.06] group-hover:bg-white/15 group-hover:border-white flex items-center justify-center text-white transition-all duration-150 shrink-0"
                >
                  <BookOpen className="w-4 h-4" strokeWidth={1.8} />
                </span>
                <span className="text-[13.5px] font-medium text-white/92 group-hover:text-white whitespace-nowrap transition-colors">
                  {currentSlide.secondaryLabel}
                </span>
              </button>
            </motion.div>
          </div>
        </div>

        {/* Indikator slide 01 02 03 di kiri bawah */}
        <div className="relative z-10 w-full max-w-[1280px] mx-auto px-5 lg:px-8 pb-5 lg:pb-7">
          <div
            role="tablist"
            aria-label="Pilih sorotan utama sekolah"
            className="inline-flex items-center gap-4"
          >
            {HERO_SLIDES.map((slide, idx) => {
              const isActive = idx === activeIndex;
              return (
                <button
                  key={slide.index}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  aria-label={`Tampilkan sorotan ${slide.index}: ${slide.line1}`}
                  onClick={() => {
                    setActiveIndex(idx);
                    setPaused(true);
                  }}
                  className="relative flex flex-col items-start min-w-[40px] py-2 cursor-pointer group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F9A8D4] rounded-xs"
                >
                  <span
                    className={cn(
                      'text-[12.5px] font-medium tabular-nums transition-colors duration-150 mb-2',
                      isActive
                        ? 'text-white font-semibold'
                        : 'text-white/50 group-hover:text-white/85',
                    )}
                  >
                    {slide.index}
                  </span>
                  <span className="relative block w-9 h-[1.5px] bg-white/25 overflow-hidden">
                    {isActive && (
                      <motion.span
                        layoutId="hero-slide-indicator"
                        transition={{
                          type: 'spring',
                          stiffness: 380,
                          damping: 32,
                        }}
                        className="absolute inset-0 bg-white"
                      />
                    )}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Bar indikator keunggulan sekolah dipertahankan tepat di bawah hero */}
      <div
        id="tentang-kami"
        className="relative z-10 w-full bg-gradient-to-b from-white via-white to-[#FAF7FC] border-t border-t-[#C21872]/20 border-b border-b-[#2D0E4E]/[0.08] scroll-mt-[76px]"
      >
        <div className="max-w-[1200px] mx-auto px-4 sm:px-5 lg:px-6 py-2.5 lg:py-0">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2 lg:gap-0 lg:divide-x lg:divide-[#2D0E4E]/[0.08]">
            {HERO_HIGHLIGHTS.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                onClick={() => onOpenProfileTab(item.targetTab)}
                className={cn(
                  'flex items-center justify-between gap-3 text-left px-3 py-3 sm:px-3.5 sm:py-3.5 lg:py-5 rounded-xl lg:rounded-none hover:bg-[#F7F1FA]/85 transition-colors duration-150 group cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#C21872]',
                  idx === 0 && 'lg:pl-3 lg:pr-5',
                  idx > 0 && idx < HERO_HIGHLIGHTS.length - 1 && 'lg:px-5',
                  idx === HERO_HIGHLIGHTS.length - 1 && 'lg:pl-5 lg:pr-3',
                )}
              >
                <Reveal
                  delay={0.05 * idx}
                  y={10}
                  blur={4}
                  duration={0.5}
                  amount="some"
                  className="flex items-center gap-3.5 min-w-0"
                >
                  <span
                    aria-hidden="true"
                    className={cn(
                      'w-11 h-11 rounded-xl ring-1 flex items-center justify-center shrink-0 transition-all duration-200',
                      HIGHLIGHT_TONES[item.icon],
                    )}
                  >
                    <HighlightIcon icon={item.icon} />
                  </span>
                  <div className="min-w-0 leading-[1.3]">
                    <span className="block font-display text-[13.5px] sm:text-[14px] font-bold text-[#171B36] group-hover:text-[#A81263] transition-colors">
                      {item.line1}
                    </span>
                    <span className="block text-[12.5px] font-medium text-[#525A70] mt-0.5">
                      {item.line2}
                    </span>
                  </div>
                </Reveal>
                <ArrowUpRight
                  aria-hidden="true"
                  className="w-4 h-4 text-[#A81263]/75 shrink-0 opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-150 hidden sm:block"
                  strokeWidth={2}
                />
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

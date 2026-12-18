'use client';

import {
  ArrowRight,
  GraduationCap,
  Quote,
  School,
  Trophy,
  Users,
} from 'lucide-react';
import {
  SCHOOL_STATS,
  TESTIMONIAL,
  type StatIconKey,
} from '@/lib/school-data';
import SectionKicker from './SectionKicker';
import { Reveal } from './MotionProvider';

interface AchievementsSectionProps {
  onOpenPpdb: () => void;
}

function StatIcon({ icon }: { icon: StatIconKey }) {
  const cls = 'w-6 h-6 text-[#F9A8D4]';
  switch (icon) {
    case 'experience':
      return <GraduationCap className={cls} strokeWidth={1.7} />;
    case 'students':
      return <Users className={cls} strokeWidth={1.7} />;
    case 'awards':
      return <Trophy className={cls} strokeWidth={1.7} />;
    case 'teachers':
      return <School className={cls} strokeWidth={1.7} />;
  }
}

export default function AchievementsSection({
  onOpenPpdb,
}: AchievementsSectionProps) {
  return (
    <section
      id="ppdb"
      className="relative w-full achievements-banner text-white py-14 lg:py-16 overflow-hidden scroll-mt-[76px]"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 achievements-sheen"
      />

      <div className="relative z-10 max-w-[1200px] mx-auto px-5 lg:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-6 items-center">
          {/* Sisi kiri: Heading, deskripsi, dan CTA */}
          <Reveal className="lg:col-span-4 lg:pr-2">
            <SectionKicker number="05" label="Prestasi & Testimoni" inverted />
            <h2 className="mt-3.5 font-display font-extrabold text-[25px] sm:text-[27px] lg:text-[29px] leading-[1.22] tracking-[-0.015em] text-white text-balance">
              Bersama Kami, Raih Masa Depan Gemilang
            </h2>
            <p className="mt-3 text-[14px] leading-[1.64] text-white/88 max-w-[360px]">
              Berlandaskan IMTAQ, IPTEK, dan Kemandirian, unit SMP, SMA, dan SMK
              memperoleh Akreditasi A dengan lingkungan belajar disiplin,
              religius, serta dukungan tenaga pendidik profesional.
            </p>
            <button
              type="button"
              onClick={onOpenPpdb}
              className="mt-6 inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-[#F9A8D4] hover:bg-[#FBCFE8] active:scale-[0.98] text-[#260A3F] text-[14px] font-bold whitespace-nowrap transition-all duration-150 shadow-sm cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-[#5A146C] focus-visible:ring-white"
            >
              <span>Daftar Sekarang</span>
              <ArrowRight className="w-4 h-4 shrink-0" />
            </button>
          </Reveal>

          {/* Bagian tengah: Statistik sekolah */}
          <Reveal
            delay={0.08}
            className="lg:col-span-5 grid grid-cols-2 sm:grid-cols-4 gap-5 lg:gap-2.5 border-y lg:border-y-0 lg:border-x border-white/15 py-7 lg:py-4 lg:px-5 text-center"
          >
            {SCHOOL_STATS.map((stat) => (
              <div key={stat.id} className="flex flex-col items-center">
                <div
                  aria-hidden="true"
                  className="w-14 h-14 rounded-full border border-[#F9A8D4]/50 bg-white/[0.04] flex items-center justify-center"
                >
                  <StatIcon icon={stat.icon} />
                </div>
                <p className="mt-3.5 font-display text-[28px] xl:text-[31px] font-extrabold leading-none tracking-[-0.02em] text-white tabular-nums">
                  {stat.value}
                </p>
                <p className="mt-2 text-[12px] font-medium leading-[1.35] text-white/88">
                  <span className="block">{stat.labelLine1}</span>
                  <span className="block">{stat.labelLine2}</span>
                </p>
              </div>
            ))}
          </Reveal>

          {/* Sisi kanan: Kartu testimoni putih */}
          <Reveal delay={0.14} className="lg:col-span-3">
            <blockquote className="bg-white text-[#171B36] rounded-xl p-6 shadow-[0_14px_36px_rgba(20,5,36,0.24)]">
              <div
                aria-hidden="true"
                className="w-8 h-8 rounded-md bg-[#FCE7F3] text-[#C21872] flex items-center justify-center mb-3.5"
              >
                <Quote className="w-4 h-4" strokeWidth={2.2} />
              </div>
              <p className="text-[13.5px] leading-[1.68] text-[#353C52] font-medium">
                &ldquo;{TESTIMONIAL.quote}&rdquo;
              </p>
              <footer className="mt-4">
                <cite className="not-italic font-display text-[13px] font-bold text-[#5B1878] block">
                  &mdash; {TESTIMONIAL.author}
                </cite>
                <span className="block text-[11px] text-[#5E667A] mt-0.5">
                  {TESTIMONIAL.note}
                </span>
              </footer>
            </blockquote>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

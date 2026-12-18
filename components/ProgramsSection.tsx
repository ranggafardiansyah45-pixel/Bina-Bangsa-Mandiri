'use client';

import Image from 'next/image';
import {
  ArrowRight,
  ArrowUpRight,
  Code2,
  GraduationCap,
  HeartPulse,
  Music,
} from 'lucide-react';
import {
  PROGRAMS,
  SCHOOL_PROFILE,
  type EducationLevelCode,
  type ProgramIconKey,
  type ProgramItem,
} from '@/lib/school-data';
import SectionKicker from './SectionKicker';
import { PhotoReveal, Reveal } from './MotionProvider';
import { cn } from '@/lib/utils';

interface ProgramsSectionProps {
  onSelectProgram: (program: ProgramItem) => void;
  onViewAllPrograms: () => void;
  onRegisterLevel: (level: EducationLevelCode, major?: string) => void;
}

function ProgramIcon({ icon }: { icon: ProgramIconKey }) {
  const cls = 'w-5 h-5 text-white';
  switch (icon) {
    case 'academic':
      return <GraduationCap className={cls} strokeWidth={2} />;
    case 'digital':
      return <Code2 className={cls} strokeWidth={2} />;
    case 'sports':
      return <HeartPulse className={cls} strokeWidth={2} />;
    case 'arts':
      return <Music className={cls} strokeWidth={2} />;
  }
}

export default function ProgramsSection({
  onSelectProgram,
  onViewAllPrograms,
  onRegisterLevel,
}: ProgramsSectionProps) {
  return (
    <section
      id="akademik"
      className="w-full bg-white py-16 lg:py-22 scroll-mt-[76px]"
    >
      <div className="max-w-[1200px] mx-auto px-5 lg:px-6">
        <Reveal className="flex flex-col lg:flex-row lg:items-end justify-between gap-5 lg:gap-8">
          <div className="max-w-[330px]">
            <SectionKicker number="03" label="Program Pendidikan" />
            <h2 className="mt-3.5 font-display font-extrabold text-[26px] lg:text-[30px] leading-[1.2] tracking-[-0.02em] text-[#171B36] text-balance">
              Program Pendidikan Unggulan Kami
            </h2>
          </div>

          <p className="text-[14px] leading-[1.65] text-[#4A5268] max-w-[390px] lg:pb-1">
            Kami menyediakan program pendidikan yang beragam untuk mengembangkan
            potensi akademik dan non-akademik siswa.
          </p>

          <button
            type="button"
            onClick={onViewAllPrograms}
            className="self-start lg:self-end inline-flex items-center gap-2 px-5 py-2.5 rounded-lg border border-[#5B1878]/30 hover:border-[#A81263] hover:bg-[#FDF2F8] hover:text-[#A81263] text-[#171B36] text-[13.5px] font-semibold whitespace-nowrap shrink-0 transition-colors duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C21872]"
          >
            <span>Lihat Semua Program</span>
            <ArrowRight className="w-4 h-4 shrink-0" />
          </button>
        </Reveal>

        <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {PROGRAMS.map((program, idx) => (
            <Reveal
              key={program.id}
              delay={0.05 * idx}
              blur={0}
              className="h-full"
            >
              <article className="bbm-card h-full overflow-hidden flex flex-col group">
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#F3EEF7]">
                  <PhotoReveal
                    delay={0.05 * idx}
                    className="relative w-full h-full"
                  >
                    <Image
                      src={program.image}
                      alt={program.imageAlt}
                      fill
                      placeholder="blur"
                      sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
                      referrerPolicy="no-referrer"
                      className="object-cover object-center transition-transform duration-500 ease-out group-hover:scale-105"
                    />
                  </PhotoReveal>
                </div>

                <div
                  aria-hidden="true"
                  className={cn(
                    'relative z-10 -mt-6 ml-5 w-12 h-12 rounded-full ring-4 ring-white flex items-center justify-center shadow-sm',
                    program.badgeBgClass,
                  )}
                >
                  <ProgramIcon icon={program.icon} />
                </div>

                <Reveal
                  delay={0.05 * idx + 0.08}
                  y={10}
                  blur={5}
                  duration={0.56}
                  className="px-5 pt-3.5 pb-5 flex-1 flex flex-col"
                >
                  <h3 className="font-display font-bold text-[17px] leading-[1.3] text-[#171B36]">
                    {program.title}
                  </h3>
                  <p className="mt-2 text-[13.5px] leading-[1.62] text-[#4A5268] flex-1">
                    {program.description}
                  </p>
                  <div className="mt-5">
                    <button
                      type="button"
                      onClick={() => onSelectProgram(program)}
                      className="inline-flex items-center gap-1.5 text-[13.5px] font-semibold text-[#880D4F] hover:text-[#5B1878] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C21872] rounded-sm"
                    >
                      <span>Selengkapnya</span>
                      <ArrowRight className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-1" />
                    </button>
                  </div>
                </Reveal>
              </article>
            </Reveal>
          ))}
        </div>

        {/* Ringkasan jurusan SMA & SMK berdasarkan dokumen profil sekolah */}
        <Reveal
          delay={0.08}
          amount="some"
          className="mt-8 rounded-xl bg-[#FAF8FC] border border-[#2D0E4E]/[0.08] p-5 sm:p-6"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 lg:divide-x lg:divide-[#2D0E4E]/[0.09]">
            {/* SMA */}
            <div className="lg:col-span-5 flex flex-col justify-between">
              <div>
                <p className="text-[11.5px] font-semibold text-[#5B1878]">
                  SMA · {SCHOOL_PROFILE.smaMajors.campus}
                </p>
                <h3 className="mt-1 font-display text-[16.5px] font-bold text-[#171B36]">
                  Peminatan &amp; Jurusan SMA
                </h3>
                <p className="mt-2 text-[13px] leading-[1.6] text-[#4A5268]">
                  {SCHOOL_PROFILE.smaMajors.note}
                </p>
                <p className="mt-2 text-[12px] text-[#5E667A]">
                  {SCHOOL_PROFILE.smaMajors.confirmationNote}
                </p>
              </div>
              <div className="mt-4">
                <button
                  type="button"
                  onClick={() => onRegisterLevel('SMA')}
                  className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-[#880D4F] hover:text-[#5B1878] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C21872] rounded-xs"
                >
                  <span>Daftar SMA via WhatsApp</span>
                  <ArrowUpRight className="w-4 h-4 shrink-0" />
                </button>
              </div>
            </div>

            {/* SMK */}
            <div className="lg:col-span-7 lg:pl-8 flex flex-col justify-between">
              <div>
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <div>
                    <p className="text-[11.5px] font-semibold text-[#A81263]">
                      SMK · {SCHOOL_PROFILE.smkMajors.campus} · Kompetensi Awal
                    </p>
                    <h3 className="mt-1 font-display text-[16.5px] font-bold text-[#171B36]">
                      Jurusan / Kompetensi Keahlian SMK
                    </h3>
                  </div>
                  <button
                    type="button"
                    onClick={onViewAllPrograms}
                    className="text-[12.5px] font-semibold text-[#5B1878] hover:text-[#A81263] transition-colors cursor-pointer whitespace-nowrap"
                  >
                    Detail Jenjang
                  </button>
                </div>

                <div className="mt-3.5 grid grid-cols-1 sm:grid-cols-2 gap-x-5 gap-y-2">
                  {SCHOOL_PROFILE.smkMajors.list.map((major, idx) => (
                    <button
                      key={major.id}
                      type="button"
                      onClick={() => onRegisterLevel('SMK', major.name)}
                      className="flex items-center justify-between gap-2 py-2 px-3 rounded-lg bg-white border border-[#2D0E4E]/[0.07] hover:border-[#C21872]/40 hover:bg-[#FDF2F8]/60 text-left group transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C21872]"
                    >
                      <span className="flex items-center gap-2.5 min-w-0">
                        <span className="font-display text-[11px] font-bold text-[#A81263] tabular-nums shrink-0">
                          0{idx + 1}
                        </span>
                        <span className="text-[13px] font-semibold text-[#171B36] group-hover:text-[#A81263] truncate transition-colors">
                          {major.name}
                        </span>
                      </span>
                      <ArrowUpRight className="w-3.5 h-3.5 text-[#880D4F]/65 group-hover:text-[#A81263] shrink-0 transition-colors" />
                    </button>
                  ))}
                </div>

                <p className="mt-3 text-[12px] text-[#5E667A]">
                  {SCHOOL_PROFILE.smkMajors.supportLine}
                </p>
                <p className="mt-1 text-[11.5px] text-[#5E667A]">
                  {SCHOOL_PROFILE.smkMajors.sourceNote}
                </p>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

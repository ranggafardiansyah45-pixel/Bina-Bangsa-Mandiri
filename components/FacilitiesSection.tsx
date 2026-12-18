'use client';

import Image from 'next/image';
import {
  ArrowRight,
  ArrowUpRight,
  BookOpenText,
  Dumbbell,
  FlaskConical,
  Library,
} from 'lucide-react';
import {
  FACILITIES,
  SCHOOL_MEDIA,
  type FacilityIconKey,
  type FacilityItem,
} from '@/lib/school-data';
import SectionKicker from './SectionKicker';
import { PhotoReveal, Reveal } from './MotionProvider';
import { cn } from '@/lib/utils';

interface FacilitiesSectionProps {
  onSelectFacility: (facility: FacilityItem) => void;
  onViewAllFacilities: () => void;
}

const FACILITY_CARD_STYLES: Record<
  FacilityIconKey,
  {
    topBar: string;
    iconBox: string;
    meta: string;
  }
> = {
  classroom: {
    topBar: 'bg-[#5B1878]',
    iconBox:
      'bg-[#F4EEF9] text-[#5B1878] ring-[#5B1878]/12 group-hover:bg-[#5B1878] group-hover:text-white group-hover:ring-[#5B1878]',
    meta: '162 ruang kelas',
  },
  lab: {
    topBar: 'bg-[#A81263]',
    iconBox:
      'bg-[#FDF2F8] text-[#A81263] ring-[#A81263]/14 group-hover:bg-[#A81263] group-hover:text-white group-hover:ring-[#A81263]',
    meta: 'IPA · Bahasa · IT',
  },
  sports: {
    topBar: 'bg-[#DB2777]',
    iconBox:
      'bg-[#FCEEF6] text-[#C21872] ring-[#C21872]/14 group-hover:bg-[#C21872] group-hover:text-white group-hover:ring-[#C21872]',
    meta: '2 kampus utama',
  },
  library: {
    topBar: 'bg-[#7E22CE]',
    iconBox:
      'bg-[#F5EEFC] text-[#7E22CE] ring-[#7E22CE]/12 group-hover:bg-[#7E22CE] group-hover:text-white group-hover:ring-[#7E22CE]',
    meta: 'Literasi digital',
  },
};

function FacilityIcon({ icon }: { icon: FacilityIconKey }) {
  const cls = 'w-6 h-6 shrink-0';
  switch (icon) {
    case 'classroom':
      return <BookOpenText className={cls} strokeWidth={1.75} />;
    case 'lab':
      return <FlaskConical className={cls} strokeWidth={1.75} />;
    case 'sports':
      return <Dumbbell className={cls} strokeWidth={1.75} />;
    case 'library':
      return <Library className={cls} strokeWidth={1.75} />;
  }
}

export default function FacilitiesSection({
  onSelectFacility,
  onViewAllFacilities,
}: FacilitiesSectionProps) {
  return (
    <section
      id="fasilitas"
      className="relative w-full bg-[#F8F6FA] pt-14 lg:pt-18 overflow-hidden scroll-mt-[76px]"
    >
      {/* Nuansa latar lembut agar permukaan off-white tidak datar */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 facilities-ambient-wash"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[360px] facilities-subtle-grid"
      />

      {/* Foto panorama gedung sekolah di bagian bawah yang memudar halus ke atas */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[285px] sm:h-[330px] lg:h-[370px]"
      >
        <PhotoReveal
          blur={7}
          scale={1.04}
          duration={0.85}
          amount={0.05}
          className="relative w-full h-full"
        >
          <Image
            src={SCHOOL_MEDIA.campusExterior}
            alt="Lingkungan dan gedung modern Sekolah Bina Bangsa Mandiri"
            fill
            placeholder="blur"
            sizes="100vw"
            referrerPolicy="no-referrer"
            className="object-cover object-[50%_72%]"
          />
        </PhotoReveal>
        <div className="absolute inset-0 campus-banner-fade" />
      </div>

      {/* Konten intro + 4 kartu fasilitas */}
      <div className="relative z-10 max-w-[1200px] mx-auto px-5 lg:px-6">
        <div className="flex flex-col lg:flex-row lg:items-start gap-8 lg:gap-7">
          <Reveal className="lg:w-[310px] xl:w-[330px] shrink-0">
            <SectionKicker number="02" label="Fasilitas Unggulan" />
            <h2 className="mt-3.5 font-display font-extrabold text-[25px] sm:text-[27px] lg:text-[28px] leading-[1.22] tracking-[-0.02em] text-[#171B36] text-balance">
              Fasilitas Modern untuk Mendukung Potensi Siswa
            </h2>
            <p className="mt-3.5 text-[14px] leading-[1.68] text-[#4A5268]">
              Lingkungan belajar yang nyaman, aman, dan mendukung kegiatan
              belajar mengajar serta pengembangan minat dan bakat siswa.
            </p>

            {/* Ringkasan singkat dua kampus utama dari profil sekolah */}
            <div className="mt-4 pt-3.5 border-t border-[#2D0E4E]/[0.09] flex items-center gap-4 text-[12px] leading-[1.35]">
              <div>
                <span className="block font-display font-bold text-[#171B36]">
                  Wanaherang
                </span>
                <span className="text-[#525A70] tabular-nums">
                  800 m&sup2; · 2 lantai
                </span>
              </div>
              <span
                aria-hidden="true"
                className="w-px h-7 bg-[#2D0E4E]/[0.12] shrink-0"
              />
              <div>
                <span className="block font-display font-bold text-[#171B36]">
                  Cikeas
                </span>
                <span className="text-[#525A70] tabular-nums">
                  16.000 m&sup2; · 5 lantai
                </span>
              </div>
            </div>

            <button
              type="button"
              onClick={onViewAllFacilities}
              className="mt-5 inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#A81263] hover:bg-[#880D4F] active:scale-[0.98] text-white text-[13.5px] font-semibold whitespace-nowrap transition-all duration-150 shadow-sm cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#C21872]"
            >
              <span>Lihat Semua Fasilitas</span>
              <ArrowRight className="w-4 h-4 shrink-0" />
            </button>
          </Reveal>

          <div className="flex-1 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {FACILITIES.map((facility, idx) => {
              const tone = FACILITY_CARD_STYLES[facility.icon];
              return (
                <Reveal
                  key={facility.id}
                  delay={0.05 * idx}
                  blur={0}
                  className="h-full"
                >
                  <button
                    type="button"
                    onClick={() => onSelectFacility(facility)}
                    className="bbm-card relative w-full h-full min-h-[228px] lg:min-h-[258px] overflow-hidden text-left flex flex-col cursor-pointer group border border-[#2D0E4E]/[0.06] bg-white/95 backdrop-blur-xs focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C21872]"
                  >
                    <span
                      aria-hidden="true"
                      className={cn('block w-full h-[3px] shrink-0', tone.topBar)}
                    />

                    <Reveal
                      delay={0.05 * idx + 0.06}
                      y={10}
                      blur={5}
                      duration={0.56}
                      className="p-5 flex-1 flex flex-col"
                    >
                      <div className="flex items-start justify-between gap-2">
                        <span
                          aria-hidden="true"
                          className={cn(
                            'w-12 h-12 rounded-xl ring-1 flex items-center justify-center shrink-0 transition-all duration-200',
                            tone.iconBox,
                          )}
                        >
                          <FacilityIcon icon={facility.icon} />
                        </span>
                        <span
                          aria-hidden="true"
                          className="font-display text-[12px] font-bold tabular-nums text-[#2D0E4E]/30 group-hover:text-[#A81263]/75 transition-colors pt-0.5"
                        >
                          0{idx + 1}
                        </span>
                      </div>

                      <h3 className="mt-4 font-display font-bold text-[15.5px] leading-[1.3] text-[#171B36] group-hover:text-[#A81263] transition-colors">
                        {facility.title}
                      </h3>

                      <p className="mt-2 text-[13px] leading-[1.6] text-[#4A5268] flex-1">
                        {facility.description}
                      </p>

                      <div className="mt-4 pt-3 border-t border-[#2D0E4E]/[0.07] flex items-center justify-between gap-2">
                        <span className="text-[11.5px] font-semibold text-[#525A70] tabular-nums truncate">
                          {tone.meta}
                        </span>
                        <ArrowUpRight
                          aria-hidden="true"
                          className="w-4 h-4 text-[#880D4F]/70 group-hover:text-[#A81263] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all duration-150 shrink-0"
                          strokeWidth={2}
                        />
                      </div>
                    </Reveal>
                  </button>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>

      {/* Ruang bawah agar foto gedung sekolah tampil sebagai pita visual horizontal */}
      <div
        aria-hidden="true"
        className="relative z-0 h-[130px] sm:h-[165px] lg:h-[190px]"
      />
    </section>
  );
}

'use client';

import Image from 'next/image';
import { ArrowRight, Presentation, Trees, Trophy } from 'lucide-react';
import {
  NEWS_ITEMS,
  type NewsIconKey,
  type NewsItem,
} from '@/lib/school-data';
import SectionKicker from './SectionKicker';
import { PhotoReveal, Reveal } from './MotionProvider';
import { cn } from '@/lib/utils';

interface NewsSectionProps {
  onSelectNews: (item: NewsItem) => void;
  onViewAllNews: () => void;
}

function NewsCoverIcon({ icon }: { icon: NewsIconKey }) {
  const cls = 'w-6 h-6 text-[#FBCFE8]';
  switch (icon) {
    case 'trophy':
      return <Trophy className={cls} strokeWidth={1.75} />;
    case 'trees':
      return <Trees className={cls} strokeWidth={1.75} />;
    case 'seminar':
      return <Presentation className={cls} strokeWidth={1.75} />;
  }
}

export default function NewsSection({
  onSelectNews,
  onViewAllNews,
}: NewsSectionProps) {
  return (
    <section
      id="berita"
      className="w-full bg-[#F8F6FA] py-16 lg:py-22 scroll-mt-[76px]"
    >
      <div className="max-w-[1200px] mx-auto px-5 lg:px-6">
        <Reveal className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <SectionKicker number="04" label="Berita & Kegiatan" />
            <h2 className="mt-3.5 font-display font-extrabold text-[26px] lg:text-[30px] leading-[1.2] tracking-[-0.02em] text-[#171B36]">
              Berita dan Kegiatan Terbaru
            </h2>
          </div>

          <button
            type="button"
            onClick={onViewAllNews}
            className="self-start sm:self-end inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-white border border-[#5B1878]/30 hover:border-[#A81263] hover:bg-[#FDF2F8] hover:text-[#A81263] text-[#171B36] text-[13.5px] font-semibold whitespace-nowrap shrink-0 transition-colors duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C21872]"
          >
            <span>Lihat Semua Berita</span>
            <ArrowRight className="w-4 h-4 shrink-0" />
          </button>
        </Reveal>

        <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6">
          {NEWS_ITEMS.map((item, idx) => (
            <Reveal
              key={item.id}
              delay={0.06 * idx}
              blur={0}
              className="h-full"
            >
              <article className="bbm-card h-full overflow-hidden flex flex-col group">
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#2D0E4E]">
                  <PhotoReveal
                    delay={0.06 * idx}
                    className="relative w-full h-full"
                  >
                    {item.image ? (
                    <Image
                      src={item.image}
                      alt={item.imageAlt}
                      fill
                      sizes="(min-width: 768px) 33vw, 100vw"
                      referrerPolicy="no-referrer"
                      className="object-cover object-center transition-transform duration-500 ease-out group-hover:scale-105"
                    />
                  ) : (
                    <div
                      className={cn(
                        'relative w-full h-full flex flex-col items-center justify-center px-6 text-center transition-transform duration-500 ease-out group-hover:scale-105',
                        item.plateClass,
                      )}
                    >
                      <div
                        aria-hidden="true"
                        className={cn('absolute inset-0', item.patternClass)}
                      />
                      <div
                        aria-hidden="true"
                        className="absolute -right-10 -bottom-10 w-36 h-36 rounded-full border border-white/15"
                      />
                      <div className="relative z-10 w-13 h-13 rounded-xl bg-white/10 border border-white/20 backdrop-blur-xs flex items-center justify-center">
                        <NewsCoverIcon icon={item.icon} />
                      </div>
                      <p className="relative z-10 mt-3 text-[12px] font-medium tracking-[0.04em] text-white/90">
                        {item.category}
                      </p>
                      <p className="relative z-10 mt-1 text-[11px] text-white/70">
                        Profil · Yayasan Bina Bangsa Mandiri
                      </p>
                    </div>
                  )}
                  </PhotoReveal>

                  {/* Penanda tanggal/tahun sesuai posisi referensi */}
                  <div className="absolute top-3.5 left-3.5 z-10 min-w-[54px] px-2.5 py-1.5 rounded-lg bg-white/95 text-center shadow-sm backdrop-blur-xs">
                    <span className="block font-display text-[15.5px] font-extrabold leading-none text-[#5B1878] tabular-nums">
                      {item.day}
                    </span>
                    <span className="block text-[10.5px] font-semibold leading-tight text-[#A81263] mt-0.5">
                      {item.month}
                    </span>
                  </div>
                </div>

                <Reveal
                  delay={0.06 * idx + 0.08}
                  y={10}
                  blur={5}
                  duration={0.56}
                  className="p-5 lg:p-6 flex-1 flex flex-col"
                >
                  <h3 className="font-display font-bold text-[17px] lg:text-[17.5px] leading-[1.36] text-[#171B36] group-hover:text-[#A81263] transition-colors">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 text-[13.5px] leading-[1.64] text-[#4A5268] flex-1">
                    {item.excerpt}
                  </p>
                  <div className="mt-5">
                    <button
                      type="button"
                      onClick={() => onSelectNews(item)}
                      className="inline-flex items-center gap-1.5 text-[13.5px] font-semibold text-[#880D4F] hover:text-[#5B1878] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C21872] rounded-sm"
                    >
                      <span>Baca Selengkapnya</span>
                      <ArrowRight className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-1" />
                    </button>
                  </div>
                </Reveal>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

'use client';

import {
  ArrowUpRight,
  CheckCircle2,
  ExternalLink,
  Info,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
} from 'lucide-react';
import {
  CONTACT_INFO,
  PPDB_WHATSAPP,
  SCHOOL_PROFILE,
  type EducationLevelCode,
  type ProfileTabId,
} from '@/lib/school-data';
import { cn } from '@/lib/utils';

export const PROFILE_TABS: { id: ProfileTabId; label: string }[] = [
  { id: 'identitas', label: 'Identitas & Arah' },
  { id: 'visi-misi', label: 'Visi, Misi & Tujuan' },
  { id: 'sejarah', label: 'Sejarah (1981–2016)' },
  { id: 'jenjang', label: 'Jenjang Pendidikan' },
  { id: 'kampus', label: 'Kampus & Fasilitas' },
  { id: 'filosofi', label: 'Filosofi Logo' },
  { id: 'kontak-sumber', label: 'Kontak & Sumber' },
];

interface ProfileContentProps {
  activeTab: ProfileTabId;
  onSelectTab: (tab: ProfileTabId) => void;
  onRegisterLevel?: (level: EducationLevelCode, major?: string) => void;
}

export default function ProfileContent({
  activeTab,
  onSelectTab,
  onRegisterLevel,
}: ProfileContentProps) {
  return (
    <div className="space-y-6">
      {/* Bilah tab navigasi profil */}
      <div
        role="tablist"
        aria-label="Bagian profil sekolah"
        className="flex items-center gap-1.5 overflow-x-auto pb-1 border-b border-[#2D0E4E]/[0.08]"
      >
        {PROFILE_TABS.map((tab) => {
          const active = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => onSelectTab(tab.id)}
              className={cn(
                'px-3 py-2 text-[12.5px] font-semibold rounded-t-md whitespace-nowrap shrink-0 border-b-2 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C21872]',
                active
                  ? 'border-[#C21872] text-[#A81263] bg-[#FDF2F8]/70'
                  : 'border-transparent text-[#4A5268] hover:text-[#171B36] hover:bg-[#F8F6FA]',
              )}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* 1. Identitas, Arah Pendidikan & Kesimpulan */}
      {activeTab === 'identitas' && (
        <div role="tabpanel" className="space-y-6">
          <div className="rounded-xl bg-[#F8F6FA] border border-[#2D0E4E]/[0.08] px-5 py-4 text-center">
            <p className="font-display text-[13px] font-extrabold tracking-[0.06em] text-[#5B1878]">
              {SCHOOL_PROFILE.motto}
            </p>
            <p className="mt-1 text-[14px] font-medium text-[#171B36]">
              {SCHOOL_PROFILE.mottoDescription}
            </p>
            <p className="mt-1.5 text-[12px] text-[#5E667A]">
              {SCHOOL_PROFILE.levelsLabel} · {SCHOOL_PROFILE.locationLabel} ·
              Disusun: {SCHOOL_PROFILE.compiledDate}
            </p>
          </div>

          <section className="space-y-3">
            <h3 className="font-display text-[16.5px] font-bold text-[#171B36]">
              1. Identitas dan Informasi Umum
            </h3>
            <dl className="divide-y divide-[#2D0E4E]/[0.07] border-y border-[#2D0E4E]/[0.07] text-[13.5px]">
              {SCHOOL_PROFILE.identity.fields.map((field) => (
                <div
                  key={field.label}
                  className="py-2.5 grid grid-cols-1 sm:grid-cols-12 gap-1 sm:gap-4"
                >
                  <dt className="sm:col-span-4 font-semibold text-[#171B36]">
                    {field.label}
                  </dt>
                  <dd className="sm:col-span-8 text-[#4A5268]">
                    {field.value}
                  </dd>
                </div>
              ))}
            </dl>
            <p className="text-[14px] leading-[1.68]">
              {SCHOOL_PROFILE.identity.summary}
            </p>
          </section>

          <section className="space-y-3 pt-1">
            <h3 className="font-display text-[16.5px] font-bold text-[#171B36]">
              8. Prestasi, Reputasi, dan Arah Pendidikan
            </h3>
            <p className="text-[14px] leading-[1.68]">
              {SCHOOL_PROFILE.reputationSummary}
            </p>
            <p className="text-[13.5px] font-medium text-[#171B36]">
              Arah pendidikan yang ditampilkan dalam berbagai artikel dapat
              dirangkum dalam tiga landasan:
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {SCHOOL_PROFILE.directionPillars.map((pillar) => (
                <div
                  key={pillar.title}
                  className="rounded-lg bg-[#FDF2F8]/65 border border-[#E5A3C7]/50 p-4"
                >
                  <h4 className="font-display text-[14.5px] font-bold text-[#880D4F]">
                    {pillar.title}
                  </h4>
                  <p className="mt-1.5 text-[13px] leading-[1.55] text-[#4A5268]">
                    {pillar.description}
                  </p>
                </div>
              ))}
            </div>
          </section>

          <section className="space-y-2 pt-1 border-t border-[#2D0E4E]/[0.08]">
            <h3 className="font-display text-[16.5px] font-bold text-[#171B36] pt-4">
              10. Kesimpulan
            </h3>
            <p className="text-[14px] leading-[1.68]">
              {SCHOOL_PROFILE.conclusion}
            </p>
          </section>
        </div>
      )}

      {/* 2. Visi, Misi, dan Tujuan */}
      {activeTab === 'visi-misi' && (
        <div role="tabpanel" className="space-y-6">
          <section className="space-y-2.5">
            <h3 className="font-display text-[16.5px] font-bold text-[#171B36]">
              Visi Sekolah
            </h3>
            <blockquote className="rounded-xl bg-[#FDF2F8] border border-[#E5A3C7]/60 px-5 py-4 text-center font-display text-[16px] sm:text-[17px] font-bold leading-[1.45] text-[#45105D]">
              &ldquo;{SCHOOL_PROFILE.vision}&rdquo;
            </blockquote>
          </section>

          <section className="space-y-3">
            <h3 className="font-display text-[16.5px] font-bold text-[#171B36]">
              Misi Sekolah
            </h3>
            <ol className="space-y-2.5">
              {SCHOOL_PROFILE.missions.map((mission, idx) => (
                <li
                  key={mission}
                  className="flex items-start gap-3 text-[14px] leading-[1.6]"
                >
                  <span className="font-display text-[12px] font-extrabold text-[#A81263] tabular-nums w-6 h-6 rounded-md bg-[#FDF2F8] flex items-center justify-center shrink-0 mt-0.5">
                    0{idx + 1}
                  </span>
                  <span>{mission}</span>
                </li>
              ))}
            </ol>
          </section>

          <section className="space-y-3 pt-4 border-t border-[#2D0E4E]/[0.08]">
            <h3 className="font-display text-[16.5px] font-bold text-[#171B36]">
              Tujuan Pendidikan
            </h3>
            <ol className="space-y-2.5">
              {SCHOOL_PROFILE.objectives.map((objective, idx) => (
                <li
                  key={objective}
                  className="flex items-start gap-3 text-[14px] leading-[1.6]"
                >
                  <span className="font-display text-[12px] font-extrabold text-[#5B1878] tabular-nums w-6 h-6 rounded-md bg-[#F3EEF7] flex items-center justify-center shrink-0 mt-0.5">
                    0{idx + 1}
                  </span>
                  <span>{objective}</span>
                </li>
              ))}
            </ol>
          </section>
        </div>
      )}

      {/* 3. Sejarah dan Perkembangan */}
      {activeTab === 'sejarah' && (
        <div role="tabpanel" className="space-y-4">
          <h3 className="font-display text-[16.5px] font-bold text-[#171B36]">
            3. Sejarah dan Perkembangan
          </h3>
          <p className="text-[14px] leading-[1.68]">
            {SCHOOL_PROFILE.historyIntro}
          </p>
          <div className="overflow-x-auto rounded-xl border border-[#2D0E4E]/[0.1]">
            <table className="w-full text-left border-collapse text-[13.5px]">
              <thead>
                <tr className="bg-[#5B1878] text-white">
                  <th className="py-2.5 px-4 font-display font-bold w-[112px] whitespace-nowrap">
                    Tahun
                  </th>
                  <th className="py-2.5 px-4 font-display font-bold">
                    Tonggak perjalanan
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#2D0E4E]/[0.08]">
                {SCHOOL_PROFILE.historyTimeline.map((row, idx) => (
                  <tr
                    key={row.year}
                    className={idx % 2 === 1 ? 'bg-[#F8F6FA]' : 'bg-white'}
                  >
                    <td className="py-2.5 px-4 font-display font-bold text-[#880D4F] tabular-nums align-top whitespace-nowrap">
                      {row.year}
                    </td>
                    <td className="py-2.5 px-4 text-[#353C52] leading-[1.55]">
                      {row.event}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* 4. Jenjang Pendidikan */}
      {activeTab === 'jenjang' && (
        <div role="tabpanel" className="space-y-4">
          <h3 className="font-display text-[16.5px] font-bold text-[#171B36]">
            4. Jenjang Pendidikan &amp; Jurusan
          </h3>
          <div className="divide-y divide-[#2D0E4E]/[0.08]">
            {SCHOOL_PROFILE.educationLevels.map((level) => (
              <article key={level.id} className="py-4 first:pt-1 last:pb-0">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h4 className="font-display text-[16px] font-bold text-[#5B1878]">
                    {level.name}
                  </h4>
                  <span className="text-[12px] font-medium text-[#5E667A]">
                    {level.campus}
                  </span>
                </div>
                <p className="mt-2 text-[14px] leading-[1.68] text-[#4A5268]">
                  {level.description}
                </p>

                {level.id === 'smp' && onRegisterLevel && (
                  <button
                    type="button"
                    onClick={() => onRegisterLevel('SMP')}
                    className="mt-3 inline-flex items-center gap-1.5 text-[13px] font-semibold text-[#880D4F] hover:text-[#5B1878] cursor-pointer"
                  >
                    <span>Daftar SMP (Wanaherang / Cikeas)</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </button>
                )}

                {level.id === 'sma' && (
                  <div className="mt-3.5 rounded-xl bg-[#F8F6FA] border border-[#2D0E4E]/[0.08] p-4 space-y-2">
                    <p className="text-[12.5px] font-bold text-[#171B36]">
                      Informasi Jurusan / Peminatan SMA (dari dokumen profil)
                    </p>
                    <p className="text-[13px] leading-[1.6] text-[#4A5268]">
                      {SCHOOL_PROFILE.smaMajors.note}{' '}
                      {SCHOOL_PROFILE.smaMajors.confirmationNote}
                    </p>
                    {onRegisterLevel && (
                      <button
                        type="button"
                        onClick={() => onRegisterLevel('SMA')}
                        className="pt-1 inline-flex items-center gap-1.5 text-[13px] font-semibold text-[#880D4F] hover:text-[#5B1878] cursor-pointer"
                      >
                        <span>Daftar SMA via WhatsApp</span>
                        <ArrowUpRight className="w-4 h-4" />
                      </button>
                    )}
                  </div>
                )}

                {level.id === 'smk' && (
                  <div className="mt-3.5 rounded-xl bg-[#F8F6FA] border border-[#2D0E4E]/[0.08] p-4 space-y-3">
                    <div>
                      <p className="text-[12.5px] font-bold text-[#171B36]">
                        Kompetensi Awal / Jurusan SMK (dari dokumen profil)
                      </p>
                      <p className="text-[12px] text-[#5E667A] mt-0.5">
                        {SCHOOL_PROFILE.smkMajors.supportLine}
                      </p>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {SCHOOL_PROFILE.smkMajors.list.map((major, idx) => (
                        <button
                          key={major.id}
                          type="button"
                          onClick={() => onRegisterLevel?.('SMK', major.name)}
                          className="flex items-center justify-between gap-2 px-3 py-2 rounded-lg bg-white border border-[#2D0E4E]/[0.08] hover:border-[#C21872]/40 hover:bg-[#FDF2F8]/60 text-left group transition-colors cursor-pointer"
                        >
                          <span className="flex items-center gap-2.5 min-w-0">
                            <span className="font-display text-[11px] font-bold text-[#A81263] tabular-nums shrink-0">
                              0{idx + 1}
                            </span>
                            <span className="min-w-0">
                              <span className="block text-[13px] font-semibold text-[#171B36] group-hover:text-[#A81263] truncate">
                                {major.name}
                              </span>
                              <span className="block text-[11px] text-[#5E667A]">
                                {major.group}
                              </span>
                            </span>
                          </span>
                          <ArrowUpRight className="w-3.5 h-3.5 text-[#880D4F]/70 shrink-0" />
                        </button>
                      ))}
                    </div>
                    <p className="text-[11.5px] text-[#5E667A]">
                      {SCHOOL_PROFILE.smkMajors.sourceNote}
                    </p>
                  </div>
                )}
              </article>
            ))}
          </div>
        </div>
      )}

      {/* 5. Kampus, Sarana, Prasarana & Pengembangan Peserta Didik */}
      {activeTab === 'kampus' && (
        <div role="tabpanel" className="space-y-6">
          <section className="space-y-3.5">
            <h3 className="font-display text-[16.5px] font-bold text-[#171B36]">
              5. Kampus, Sarana, dan Prasarana
            </h3>
            <p className="text-[14px] leading-[1.65]">
              {SCHOOL_PROFILE.campusIntro}
            </p>
            <div className="overflow-x-auto rounded-xl border border-[#2D0E4E]/[0.1]">
              <table className="w-full text-left border-collapse text-[13.5px]">
                <thead>
                  <tr className="bg-[#5B1878] text-white">
                    <th className="py-2.5 px-4 font-display font-bold w-[130px] whitespace-nowrap">
                      Kampus
                    </th>
                    <th className="py-2.5 px-4 font-display font-bold">
                      Informasi yang dipublikasikan
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#2D0E4E]/[0.08]">
                  {SCHOOL_PROFILE.campuses.map((campus, idx) => (
                    <tr
                      key={campus.name}
                      className={idx % 2 === 1 ? 'bg-[#F8F6FA]' : 'bg-white'}
                    >
                      <td className="py-3 px-4 font-display font-bold text-[#880D4F] align-top whitespace-nowrap">
                        {campus.name}
                      </td>
                      <td className="py-3 px-4 text-[#353C52] leading-[1.6]">
                        {campus.publishedInfo}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="pt-1 space-y-2.5">
              <p className="text-[13.5px] font-semibold text-[#171B36]">
                Fasilitas dan dukungan pembelajaran yang juga disebut di
                berbagai profil unit meliputi:
              </p>
              <ul className="space-y-2 text-[14px]">
                {SCHOOL_PROFILE.facilityBullets.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-[#A81263] shrink-0 mt-1" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </section>

          <section className="space-y-2 pt-4 border-t border-[#2D0E4E]/[0.08]">
            <h3 className="font-display text-[16.5px] font-bold text-[#171B36]">
              6. Program Pengembangan Peserta Didik
            </h3>
            <p className="text-[14px] leading-[1.68]">
              {SCHOOL_PROFILE.studentDevelopment}
            </p>
          </section>
        </div>
      )}

      {/* 7. Nilai dan Filosofi Logo */}
      {activeTab === 'filosofi' && (
        <div role="tabpanel" className="space-y-4">
          <h3 className="font-display text-[16.5px] font-bold text-[#171B36]">
            7. Nilai dan Filosofi Logo
          </h3>
          <p className="text-[14px] leading-[1.68]">
            {SCHOOL_PROFILE.logoPhilosophyIntro}
          </p>
          <div className="divide-y divide-[#2D0E4E]/[0.08] border-y border-[#2D0E4E]/[0.08]">
            {SCHOOL_PROFILE.logoPhilosophy.map((item, idx) => (
              <div key={item.title} className="py-4 flex items-start gap-3.5">
                <span className="font-display text-[12px] font-extrabold text-white tabular-nums w-7 h-7 rounded-md bg-[#A81263] flex items-center justify-center shrink-0 mt-0.5">
                  0{idx + 1}
                </span>
                <div>
                  <h4 className="font-display text-[15.5px] font-bold text-[#171B36]">
                    {item.title}
                  </h4>
                  <p className="mt-1 text-[14px] leading-[1.6] text-[#4A5268] first-letter:uppercase">
                    {item.meaning}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 9 & 11. Alamat, Kontak, Catatan Penting & Sumber Informasi */}
      {activeTab === 'kontak-sumber' && (
        <div role="tabpanel" className="space-y-6">
          <section className="space-y-3.5">
            <h3 className="font-display text-[16.5px] font-bold text-[#171B36]">
              9. Alamat dan Kontak
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-[13.5px]">
              {CONTACT_INFO.campuses.map((campus) => (
                <div
                  key={campus.name}
                  className="rounded-xl bg-[#F8F6FA] border border-[#2D0E4E]/[0.08] p-4 flex items-start gap-2.5"
                >
                  <MapPin className="w-4 h-4 text-[#A81263] shrink-0 mt-0.5" />
                  <div>
                    <p className="font-display font-bold text-[#171B36]">
                      {campus.unitLabel}
                    </p>
                    <p className="mt-1 leading-[1.55] text-[#4A5268]">
                      {campus.address}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-[13.5px] pt-1">
              <div className="space-y-2">
                <p className="font-display font-bold text-[#171B36] flex items-center gap-2">
                  <Phone className="w-4 h-4 text-[#A81263]" />
                  <span>Telepon</span>
                </p>
                <ul className="space-y-1.5 tabular-nums">
                  {CONTACT_INFO.phones.map((p) => (
                    <li key={p.label}>
                      <span className="text-[#5E667A]">{p.label}:</span>{' '}
                      <a
                        href={`tel:${p.tel}`}
                        className="font-semibold text-[#171B36] hover:text-[#A81263]"
                      >
                        {p.number}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="space-y-2">
                <p className="font-display font-bold text-[#171B36]">
                  Kontak digital
                </p>
                <ul className="space-y-2">
                  <li className="flex items-center gap-2">
                    <MessageCircle className="w-4 h-4 text-[#A81263] shrink-0" />
                    <span>
                      WhatsApp Panitia PPDB:{' '}
                      <a
                        href={PPDB_WHATSAPP.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-semibold text-[#171B36] hover:text-[#A81263] tabular-nums"
                      >
                        {PPDB_WHATSAPP.display}
                      </a>
                    </span>
                  </li>
                  <li className="flex items-center gap-2">
                    <MessageCircle className="w-4 h-4 text-[#A81263] shrink-0" />
                    <span>
                      WhatsApp Center (Profil):{' '}
                      <a
                        href={CONTACT_INFO.whatsapp.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-semibold text-[#171B36] hover:text-[#A81263] tabular-nums"
                      >
                        {CONTACT_INFO.whatsapp.display}
                      </a>
                    </span>
                  </li>
                  <li className="flex items-center gap-2">
                    <Mail className="w-4 h-4 text-[#A81263] shrink-0" />
                    <span>
                      Email:{' '}
                      <a
                        href={`mailto:${CONTACT_INFO.email}`}
                        className="font-semibold text-[#171B36] hover:text-[#A81263] break-all"
                      >
                        {CONTACT_INFO.email}
                      </a>
                    </span>
                  </li>
                </ul>
              </div>
            </div>
          </section>

          <section className="rounded-xl bg-[#FDF2F8] border border-[#E5A3C7]/60 p-4 text-[13px] leading-[1.6] text-[#581038] flex items-start gap-2.5">
            <Info className="w-4 h-4 text-[#A81263] shrink-0 mt-0.5" />
            <div className="space-y-1">
              <p>{SCHOOL_PROFILE.disclaimer}</p>
              <p className="text-[12px] text-[#6E1A49]">
                {SCHOOL_PROFILE.documentSubtitle} Disusun:{' '}
                {SCHOOL_PROFILE.compiledDate}.
              </p>
            </div>
          </section>

          <section className="space-y-2.5 pt-1">
            <h3 className="font-display text-[16.5px] font-bold text-[#171B36]">
              11. Sumber Informasi
            </h3>
            <p className="text-[13.5px] text-[#4A5268]">
              {SCHOOL_PROFILE.sourcesIntro}
            </p>
            <ul className="space-y-2 text-[13px]">
              {SCHOOL_PROFILE.sources.map((src) => (
                <li key={src.label} className="leading-[1.5]">
                  <span className="font-semibold text-[#171B36]">
                    {src.label}:
                  </span>{' '}
                  <a
                    href={src.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#880D4F] hover:text-[#5B1878] underline underline-offset-2 break-all inline-flex items-baseline gap-1"
                  >
                    <span>{src.url}</span>
                    <ExternalLink className="w-3 h-3 shrink-0 inline self-center" />
                  </a>
                </li>
              ))}
            </ul>
          </section>
        </div>
      )}
    </div>
  );
}

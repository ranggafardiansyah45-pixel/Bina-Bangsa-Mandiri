'use client';

import {
  ArrowUpRight,
  Facebook,
  Globe,
  Headset,
  Instagram,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Youtube,
} from 'lucide-react';
import SchoolLogo from './SchoolLogo';
import { Reveal } from './MotionProvider';
import {
  CONTACT_INFO,
  FOOTER_INFO_LINKS,
  FOOTER_PROGRAMS,
  PPDB_WHATSAPP,
  SCHOOL_PROFILE,
  type ProfileTabId,
} from '@/lib/school-data';

interface FooterProps {
  onNavigate: (sectionId: string) => void;
  onOpenProfileTab: (tab: ProfileTabId) => void;
  onOpenInfo: (infoId: string) => void;
  onSocialClick: (platform: string) => void;
}

const FOOTER_NAV = [
  { label: 'Beranda', sectionId: 'beranda' },
  { label: 'Tentang Kami', sectionId: 'tentang-kami' },
  { label: 'Akademik', sectionId: 'akademik' },
  { label: 'Fasilitas', sectionId: 'fasilitas' },
  { label: 'PPDB', sectionId: 'ppdb' },
];

export default function Footer({
  onNavigate,
  onOpenProfileTab,
  onOpenInfo,
  onSocialClick,
}: FooterProps) {
  return (
    <footer
      id="kontak"
      className="w-full bg-white text-[#4A5268] scroll-mt-[76px]"
    >
      <div className="max-w-[1200px] mx-auto px-5 lg:px-6 pt-14 lg:pt-16 pb-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-9 lg:gap-6">
          {/* Kolom 1: Identitas sekolah & media sosial */}
          <Reveal
            y={14}
            blur={5}
            duration={0.56}
            amount="some"
            className="sm:col-span-2 lg:col-span-3 lg:pr-3"
          >
            <a
              href="#beranda"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('beranda');
              }}
              className="inline-flex focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C21872] rounded-md"
              aria-label="Kembali ke atas — Sekolah Bina Bangsa Mandiri"
            >
              <SchoolLogo />
            </a>
            <p className="mt-4 text-[13.5px] leading-[1.68] text-[#4A5268] max-w-[300px]">
              Yayasan Bina Bangsa Mandiri menaungi {SCHOOL_PROFILE.levelsLabel}{' '}
              di {SCHOOL_PROFILE.locationLabel}.{' '}
              {SCHOOL_PROFILE.mottoDescription}
            </p>
            <div className="mt-5 flex items-center gap-2.5">
              {[
                { name: 'Facebook', Icon: Facebook },
                { name: 'Instagram', Icon: Instagram },
                { name: 'YouTube', Icon: Youtube },
              ].map(({ name, Icon }) => (
                <button
                  key={name}
                  type="button"
                  onClick={() => onSocialClick(name)}
                  aria-label={`${name} Sekolah Bina Bangsa Mandiri`}
                  className="w-9 h-9 rounded-full bg-[#5B1878] hover:bg-[#A81263] active:scale-95 text-white flex items-center justify-center transition-all duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#C21872]"
                >
                  <Icon className="w-4 h-4" strokeWidth={1.9} />
                </button>
              ))}
              <a
                href={CONTACT_INFO.blogUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Blog / Situs Sekolah Bina Bangsa Mandiri"
                className="w-9 h-9 rounded-full bg-[#5B1878] hover:bg-[#A81263] active:scale-95 text-white flex items-center justify-center transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#C21872]"
              >
                <Globe className="w-4 h-4" strokeWidth={1.9} />
              </a>
            </div>
          </Reveal>

          {/* Kolom 2: Navigasi */}
          <Reveal
            delay={0.04}
            y={14}
            blur={5}
            duration={0.56}
            amount="some"
            className="lg:col-span-2"
          >
            <h3 className="font-display text-[14.5px] font-bold text-[#171B36]">
              Navigasi
            </h3>
            <ul className="mt-4 space-y-2.5">
              {FOOTER_NAV.map((item) => (
                <li key={item.sectionId}>
                  <a
                    href={`#${item.sectionId}`}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(item.sectionId);
                    }}
                    className="text-[13.5px] text-[#4A5268] hover:text-[#A81263] transition-colors inline-block py-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C21872] rounded-xs"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </Reveal>

          {/* Kolom 3: Program */}
          <Reveal
            delay={0.08}
            y={14}
            blur={5}
            duration={0.56}
            amount="some"
            className="lg:col-span-2"
          >
            <h3 className="font-display text-[14.5px] font-bold text-[#171B36]">
              Program
            </h3>
            <ul className="mt-4 space-y-2.5">
              {FOOTER_PROGRAMS.map((item) => (
                <li key={item.label}>
                  <button
                    type="button"
                    onClick={() => onOpenProfileTab(item.tab)}
                    className="text-[13.5px] text-[#4A5268] hover:text-[#A81263] transition-colors text-left py-0.5 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C21872] rounded-xs"
                  >
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
          </Reveal>

          {/* Kolom 4: Informasi */}
          <Reveal
            delay={0.12}
            y={14}
            blur={5}
            duration={0.56}
            amount="some"
            className="lg:col-span-2"
          >
            <h3 className="font-display text-[14.5px] font-bold text-[#171B36]">
              Informasi
            </h3>
            <ul className="mt-4 space-y-2.5">
              {FOOTER_INFO_LINKS.map((item) => (
                <li key={item.label}>
                  <button
                    type="button"
                    onClick={() => onOpenProfileTab(item.tab)}
                    className="text-[13.5px] text-[#4A5268] hover:text-[#A81263] transition-colors text-left py-0.5 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C21872] rounded-xs"
                  >
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
          </Reveal>

          {/* Kolom 5: Kontak */}
          <Reveal
            delay={0.16}
            y={14}
            blur={5}
            duration={0.56}
            amount="some"
            className="sm:col-span-2 lg:col-span-3"
          >
            <h3 className="font-display text-[14.5px] font-bold text-[#171B36]">
              Kontak
            </h3>
            <ul className="mt-4 space-y-2.5 text-[13px] leading-[1.52]">
              {CONTACT_INFO.campuses.map((campus) => (
                <li key={campus.name} className="flex items-start gap-2.5">
                  <MapPin
                    className="w-4 h-4 text-[#A81263] shrink-0 mt-0.5"
                    strokeWidth={2}
                  />
                  <span>
                    <strong className="font-semibold text-[#171B36] block">
                      {campus.unitLabel}
                    </strong>
                    {campus.address}
                  </span>
                </li>
              ))}

              <li className="flex items-start gap-2.5 pt-0.5">
                <Phone
                  className="w-4 h-4 text-[#A81263] shrink-0 mt-0.5"
                  strokeWidth={2}
                />
                <span className="space-y-0.5 tabular-nums">
                  {CONTACT_INFO.phones.map((p) => (
                    <span key={p.label} className="block">
                      <span className="text-[#5E667A]">{p.label}:</span>{' '}
                      <a
                        href={`tel:${p.tel}`}
                        className="font-medium text-[#171B36] hover:text-[#A81263] transition-colors whitespace-nowrap"
                      >
                        {p.number}
                      </a>
                    </span>
                  ))}
                </span>
              </li>

              <li className="flex items-center gap-2.5">
                <MessageCircle
                  className="w-4 h-4 text-[#A81263] shrink-0"
                  strokeWidth={2}
                />
                <span>
                  <span className="text-[#5E667A]">WhatsApp:</span>{' '}
                  <a
                    href={CONTACT_INFO.whatsapp.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-medium text-[#171B36] hover:text-[#A81263] transition-colors tabular-nums"
                  >
                    {CONTACT_INFO.whatsapp.display}
                  </a>
                </span>
              </li>

              <li className="flex items-center gap-2.5">
                <Mail
                  className="w-4 h-4 text-[#A81263] shrink-0"
                  strokeWidth={2}
                />
                <a
                  href={`mailto:${CONTACT_INFO.email}`}
                  className="break-all font-medium text-[#171B36] hover:text-[#A81263] transition-colors"
                >
                  {CONTACT_INFO.email}
                </a>
              </li>
            </ul>
            <a
              href={`${PPDB_WHATSAPP.href}?text=${encodeURIComponent(
                'Halo Customer Service Sekolah Bina Bangsa Mandiri, saya ingin menanyakan informasi mengenai sekolah.',
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Hubungi Customer Service Sekolah Bina Bangsa Mandiri melalui WhatsApp di ${PPDB_WHATSAPP.display}`}
              className="mt-4 inline-flex items-center gap-2.5 px-4 py-2.5 rounded-lg bg-[#A81263] hover:bg-[#5B1878] active:scale-[0.99] text-white shadow-sm transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#C21872]"
            >
              <Headset className="w-4 h-4 shrink-0" strokeWidth={2} />
              <span className="leading-tight text-left">
                <span className="block text-[12px] font-semibold tracking-[0.01em]">
                  Customer Service
                </span>
                <span className="block text-[11.5px] font-medium text-white/90 tabular-nums mt-0.5">
                  {PPDB_WHATSAPP.display}
                </span>
              </span>
              <ArrowUpRight className="w-4 h-4 shrink-0 ml-1" strokeWidth={2} />
            </a>
            <button
              type="button"
              onClick={() => onOpenProfileTab('kontak-sumber')}
              className="block mt-3 text-[11.5px] font-medium text-[#880D4F] hover:text-[#5B1878] underline underline-offset-2 text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C21872] rounded-xs"
            >
              Catatan penting &amp; sumber informasi ({SCHOOL_PROFILE.compiledDate})
            </button>
          </Reveal>
        </div>
      </div>

      {/* Bar hak cipta bawah */}
      <div className="w-full footer-bottom-bar text-white/90 text-[12.5px]">
        <div className="max-w-[1200px] mx-auto px-5 lg:px-6 py-4 flex flex-col sm:flex-row items-center justify-between gap-2.5 text-center sm:text-left">
          <p>
            &copy; 2026 Yayasan Bina Bangsa Mandiri. Seluruh hak cipta
            dilindungi.
          </p>
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => onOpenInfo('kebijakan-privasi')}
              className="hover:text-[#FBCFE8] transition-colors cursor-pointer focus-visible:outline-none focus-visible:underline"
            >
              Kebijakan Privasi
            </button>
            <span aria-hidden="true" className="text-white/40">
              |
            </span>
            <button
              type="button"
              onClick={() => onOpenInfo('syarat-ketentuan')}
              className="hover:text-[#FBCFE8] transition-colors cursor-pointer focus-visible:outline-none focus-visible:underline"
            >
              Syarat dan Ketentuan
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}

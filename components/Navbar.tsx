'use client';

import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import SchoolLogo from './SchoolLogo';
import { NAV_ITEMS } from '@/lib/school-data';
import { cn } from '@/lib/utils';

interface NavbarProps {
  activeSection: string;
  onNavigate: (sectionId: string) => void;
  onOpenPpdb: () => void;
}

export default function Navbar({
  activeSection,
  onNavigate,
  onOpenPpdb,
}: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 32);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLinkClick = (sectionId: string) => {
    setMobileOpen(false);
    onNavigate(sectionId);
  };

  return (
    <header
      className={cn(
        'fixed top-0 inset-x-0 z-40 w-full transition-all duration-300',
        scrolled || mobileOpen
          ? 'bg-[#1C0730]/92 backdrop-blur-md border-b border-white/10 shadow-[0_8px_28px_rgba(14,4,26,0.24)]'
          : 'bg-transparent border-b border-transparent',
      )}
    >
      <div className="max-w-[1280px] mx-auto px-5 lg:px-8 h-[68px] lg:h-[78px] flex items-center justify-between gap-4 xl:gap-8">
        {/* Kiri: Logo & nama sekolah */}
        <a
          href="#beranda"
          onClick={(e) => {
            e.preventDefault();
            handleLinkClick('beranda');
          }}
          className="focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F9A8D4] rounded-md shrink-0"
          aria-label="Beranda Sekolah Bina Bangsa Mandiri"
        >
          <SchoolLogo compact inverted />
        </a>

        {/* Tengah: Menu navigasi horizontal ringan */}
        <nav
          aria-label="Navigasi utama"
          className="hidden lg:flex items-center justify-center gap-4 xl:gap-7"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={item.href}
                onClick={(e) => {
                  e.preventDefault();
                  handleLinkClick(item.id);
                }}
                aria-current={isActive ? 'page' : undefined}
                className={cn(
                  'relative py-2 text-[13.5px] font-medium whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F9A8D4] rounded-sm',
                  isActive
                    ? 'text-white font-semibold'
                    : 'text-white/78 hover:text-white',
                )}
              >
                {item.label}
                {isActive && (
                  <motion.span
                    layoutId="active-nav-underline"
                    transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                    className="absolute left-0 right-0 bottom-0 h-[1.5px] rounded-full bg-[#F9A8D4]"
                  />
                )}
              </a>
            );
          })}
        </nav>

        {/* Kanan: Tombol pill CTA terang dengan panah diagonal */}
        <div className="flex items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={() => {
              setMobileOpen(false);
              onOpenPpdb();
            }}
            className="hidden sm:inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full hero-cta-pill text-[13px] font-semibold whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-[#1C0730] focus-visible:ring-white"
          >
            <span>Daftar Sekarang</span>
            <ArrowUpRight className="w-4 h-4 shrink-0" strokeWidth={2} />
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation"
            aria-label={mobileOpen ? 'Tutup menu navigasi' : 'Buka menu navigasi'}
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-full text-white hover:bg-white/10 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F9A8D4]"
          >
            {mobileOpen ? (
              <X className="w-5 h-5" />
            ) : (
              <Menu className="w-5 h-5" />
            )}
          </button>
        </div>
      </div>

      <AnimatePresence initial={false}>
        {mobileOpen && (
          <motion.div
            id="mobile-navigation"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="lg:hidden bg-[#1C0730]/98 border-t border-white/10 shadow-2xl"
          >
            <nav
              aria-label="Navigasi seluler"
              className="max-w-[1280px] mx-auto px-5 py-4 flex flex-col gap-1"
            >
              {NAV_ITEMS.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <a
                    key={item.id}
                    href={item.href}
                    onClick={(e) => {
                      e.preventDefault();
                      handleLinkClick(item.id);
                    }}
                    className={cn(
                      'px-3.5 py-3 rounded-lg text-[15px] font-medium transition-colors flex items-center justify-between',
                      isActive
                        ? 'bg-white/10 text-white font-semibold'
                        : 'text-white/80 hover:bg-white/[0.06] hover:text-white',
                    )}
                  >
                    <span>{item.label}</span>
                    {isActive && (
                      <span
                        aria-hidden="true"
                        className="w-5 h-[2px] rounded-full bg-[#F9A8D4]"
                      />
                    )}
                  </a>
                );
              })}

              <div className="pt-3 mt-2 border-t border-white/10 sm:hidden">
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    onOpenPpdb();
                  }}
                  className="w-full inline-flex items-center justify-center gap-1.5 px-5 py-3 rounded-full hero-cta-pill text-[14px] font-semibold cursor-pointer"
                >
                  <span>Daftar Sekarang</span>
                  <ArrowUpRight className="w-4 h-4" strokeWidth={2} />
                </button>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

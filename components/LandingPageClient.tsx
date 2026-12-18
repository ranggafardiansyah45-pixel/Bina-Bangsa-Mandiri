'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import Navbar from './Navbar';
import HeroSection from './HeroSection';
import FacilitiesSection from './FacilitiesSection';
import ProgramsSection from './ProgramsSection';
import NewsSection from './NewsSection';
import AchievementsSection from './AchievementsSection';
import Footer from './Footer';
import SchoolModals, { type ModalState } from './SchoolModals';
import { useSmoothScroll } from './MotionProvider';
import {
  INFO_ENTRIES,
  type EducationLevelCode,
  type ProfileTabId,
} from '@/lib/school-data';

const SECTION_ORDER = [
  'beranda',
  'tentang-kami',
  'fasilitas',
  'akademik',
  'berita',
  'ppdb',
  'kontak',
];

export default function LandingPageClient() {
  const [activeSection, setActiveSection] = useState<string>('beranda');
  const [modal, setModal] = useState<ModalState>({ type: 'none' });
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const toastTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const scrollTo = useSmoothScroll();

  useEffect(() => {
    let rafId = 0;

    const updateActiveSection = () => {
      rafId = 0;
      const scrollY = window.scrollY;
      const nearBottom =
        window.innerHeight + scrollY >=
        document.documentElement.scrollHeight - 80;

      if (nearBottom) {
        setActiveSection('kontak');
        return;
      }

      if (scrollY < 160) {
        setActiveSection('beranda');
        return;
      }

      let current = 'beranda';
      for (const id of SECTION_ORDER) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= 130) {
          current = id;
        }
      }
      setActiveSection(current);
    };

    const onScroll = () => {
      if (rafId === 0) {
        rafId = window.requestAnimationFrame(updateActiveSection);
      }
    };

    updateActiveSection();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      if (rafId !== 0) window.cancelAnimationFrame(rafId);
    };
  }, []);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    };
  }, []);

  const showToast = useCallback((message: string) => {
    setToastMessage(message);
    if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    toastTimerRef.current = setTimeout(() => {
      setToastMessage(null);
    }, 3600);
  }, []);

  const openProfileTab = useCallback((tab: ProfileTabId) => {
    setModal({ type: 'profile', tab });
  }, []);

  const handleNavigate = useCallback(
    (sectionId: string) => {
      setActiveSection(sectionId);
      if (sectionId === 'beranda') {
        scrollTo(0);
        return;
      }
      if (sectionId === 'tentang-kami') {
        setModal({ type: 'profile', tab: 'identitas' });
        return;
      }
      scrollTo(sectionId, -76);
    },
    [scrollTo],
  );

  const handleOpenInfo = useCallback((infoId: string) => {
    const entry = INFO_ENTRIES[infoId];
    if (entry) {
      setModal({ type: 'info', entry });
    }
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#4A5268]">
      <Navbar
        activeSection={activeSection}
        onNavigate={handleNavigate}
        onOpenPpdb={() => setModal({ type: 'ppdb' })}
      />

      <main className="flex-1">
        <HeroSection
          onOpenAbout={() => openProfileTab('identitas')}
          onOpenPpdb={() => setModal({ type: 'ppdb' })}
          onOpenProfileTab={openProfileTab}
        />

        <FacilitiesSection
          onSelectFacility={(item) => setModal({ type: 'facility', item })}
          onViewAllFacilities={() => openProfileTab('kampus')}
        />

        <ProgramsSection
          onSelectProgram={(item) => setModal({ type: 'program', item })}
          onViewAllPrograms={() => openProfileTab('jenjang')}
          onRegisterLevel={(initialLevel: EducationLevelCode, initialMajor?: string) =>
            setModal({ type: 'ppdb', initialLevel, initialMajor })
          }
        />

        <NewsSection
          onSelectNews={(item) => setModal({ type: 'news', item })}
          onViewAllNews={() => setModal({ type: 'all-news' })}
        />

        <AchievementsSection onOpenPpdb={() => setModal({ type: 'ppdb' })} />
      </main>

      <Footer
        onNavigate={handleNavigate}
        onOpenProfileTab={openProfileTab}
        onOpenInfo={handleOpenInfo}
        onSocialClick={(platform) =>
          showToast(
            `Tautan ${platform} belum tercantum di dokumen profil. Gunakan blog resmi atau WhatsApp 0812-1000-2558.`,
          )
        }
      />

      <SchoolModals
        modal={modal}
        onClose={() => setModal({ type: 'none' })}
        onChangeModal={setModal}
        toastMessage={toastMessage}
        onDismissToast={() => setToastMessage(null)}
      />
    </div>
  );
}

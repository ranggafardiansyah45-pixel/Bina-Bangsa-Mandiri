'use client';

import { useEffect, useState, type FormEvent } from 'react';
import Image from 'next/image';
import { AnimatePresence, motion } from 'motion/react';
import {
  AlertCircle,
  ArrowUpRight,
  Check,
  CheckCircle2,
  ChevronRight,
  Copy,
  FileText,
  Info,
  MessageCircle,
  X,
} from 'lucide-react';
import {
  NEWS_ITEMS,
  PPDB_SMA_OPTIONS,
  PPDB_SMK_OPTIONS,
  PPDB_SMP_CAMPUSES,
  PPDB_WHATSAPP,
  SCHOOL_PDF_PATH,
  SCHOOL_PROFILE,
  type EducationLevelCode,
  type FacilityItem,
  type InfoEntry,
  type NewsItem,
  type ProfileTabId,
  type ProgramItem,
} from '@/lib/school-data';
import ProfileContent, { PROFILE_TABS } from './ProfileContent';
import { cn } from '@/lib/utils';

export type ModalState =
  | { type: 'none' }
  | {
      type: 'ppdb';
      initialLevel?: EducationLevelCode;
      initialMajor?: string;
    }
  | { type: 'profile'; tab: ProfileTabId }
  | { type: 'facility'; item: FacilityItem }
  | { type: 'program'; item: ProgramItem }
  | { type: 'news'; item: NewsItem }
  | { type: 'all-news' }
  | { type: 'info'; entry: InfoEntry };

interface SchoolModalsProps {
  modal: ModalState;
  onClose: () => void;
  onChangeModal: (next: ModalState) => void;
  toastMessage: string | null;
  onDismissToast: () => void;
}

interface PpdbFormValues {
  studentName: string;
  level: EducationLevelCode;
  smpCampus: string;
  smaMajor: string;
  smkMajor: string;
  previousSchool: string;
  parentName: string;
  phone: string;
  email: string;
  notes: string;
}

function buildInitialValues(
  initialLevel?: EducationLevelCode,
  initialMajor?: string,
): PpdbFormValues {
  const level: EducationLevelCode = initialLevel ?? 'SMP';
  return {
    studentName: '',
    level,
    smpCampus: PPDB_SMP_CAMPUSES[0].value,
    smaMajor:
      level === 'SMA' && initialMajor && PPDB_SMA_OPTIONS.includes(initialMajor)
        ? initialMajor
        : PPDB_SMA_OPTIONS[0],
    smkMajor:
      level === 'SMK' && initialMajor && PPDB_SMK_OPTIONS.includes(initialMajor)
        ? initialMajor
        : PPDB_SMK_OPTIONS[0],
    previousSchool: '',
    parentName: '',
    phone: '',
    email: '',
    notes: '',
  };
}

function getSelectedUnitLabel(values: PpdbFormValues): string {
  if (values.level === 'SMP') return values.smpCampus;
  if (values.level === 'SMA') return 'SMA Bina Bangsa Mandiri — Kampus Cikeas';
  return 'SMK Bina Bangsa Mandiri — Kampus Cikeas';
}

function getSelectedMajorLabel(values: PpdbFormValues): string | null {
  if (values.level === 'SMA') return values.smaMajor;
  if (values.level === 'SMK') return values.smkMajor;
  return null;
}

function buildWhatsappMessage(values: PpdbFormValues): string {
  const lines = [
    'Halo Panitia PPDB Sekolah Bina Bangsa Mandiri,',
    '',
    'Saya ingin mendaftar sebagai calon peserta didik baru dengan data berikut:',
    `- Nama Calon Siswa: ${values.studentName.trim()}`,
    `- Jenjang Pendidikan: ${values.level}`,
    `- Unit / Kampus: ${getSelectedUnitLabel(values)}`,
  ];

  const major = getSelectedMajorLabel(values);
  if (major) {
    lines.push(
      values.level === 'SMK'
        ? `- Jurusan / Kompetensi SMK: ${major}`
        : `- Peminatan / Jurusan SMA: ${major}`,
    );
  }

  if (values.previousSchool.trim()) {
    lines.push(`- Asal Sekolah: ${values.previousSchool.trim()}`);
  }

  lines.push(`- Nama Orang Tua / Wali: ${values.parentName.trim()}`);
  lines.push(`- No. HP / WhatsApp: ${values.phone.trim()}`);

  if (values.email.trim()) {
    lines.push(`- Email: ${values.email.trim()}`);
  }

  if (values.notes.trim()) {
    lines.push(`- Catatan: ${values.notes.trim()}`);
  }

  lines.push(
    '',
    'Mohon informasi lebih lanjut mengenai jadwal dan persyaratan pendaftaran. Terima kasih.',
  );

  return lines.join('\n');
}

function PpdbFormContent({
  initialLevel,
  initialMajor,
  onClose,
}: {
  initialLevel?: EducationLevelCode;
  initialMajor?: string;
  onClose: () => void;
}) {
  const [values, setValues] = useState<PpdbFormValues>(() =>
    buildInitialValues(initialLevel, initialMajor),
  );
  const [error, setError] = useState<string | null>(null);
  const [submittedPayload, setSubmittedPayload] = useState<{
    message: string;
    url: string;
  } | null>(null);
  const [copied, setCopied] = useState(false);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!values.studentName.trim() || !values.parentName.trim()) {
      setError('Mohon lengkapi nama calon siswa dan nama orang tua atau wali.');
      return;
    }
    const cleanPhone = values.phone.replace(/[^\d+]/g, '');
    if (cleanPhone.length < 9) {
      setError('Mohon masukkan nomor telepon atau WhatsApp yang valid.');
      return;
    }
    if (values.email.trim()) {
      const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailPattern.test(values.email.trim())) {
        setError('Mohon masukkan alamat email yang valid atau kosongkan.');
        return;
      }
    }

    setError(null);
    const message = buildWhatsappMessage(values);
    const url = `https://wa.me/${PPDB_WHATSAPP.international}?text=${encodeURIComponent(message)}`;
    setSubmittedPayload({ message, url });

    // Buka WhatsApp melalui elemen tautan di dalam event submit pengguna (tanpa window.open)
    const link = document.createElement('a');
    link.href = url;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleCopyMessage = async () => {
    if (!submittedPayload) return;
    try {
      await navigator.clipboard.writeText(submittedPayload.message);
      setCopied(true);
      setTimeout(() => setCopied(false), 2400);
    } catch {
      setCopied(false);
    }
  };

  if (submittedPayload) {
    const selectedMajor = getSelectedMajorLabel(values);
    return (
      <div className="py-2 space-y-4">
        <div className="text-center">
          <div className="w-13 h-13 rounded-full bg-[#FDF2F8] text-[#A81263] mx-auto flex items-center justify-center">
            <CheckCircle2 className="w-7 h-7" strokeWidth={1.9} />
          </div>
          <h3 className="mt-3 font-display text-[19px] font-bold text-[#171B36]">
            Pesan Pendaftaran Siap Dikirim
          </h3>
          <p className="mt-1.5 text-[13.5px] leading-[1.6] text-[#4A5268] max-w-[440px] mx-auto">
            Data atas nama{' '}
            <strong className="text-[#171B36]">{values.studentName}</strong> (
            {values.level}
            {selectedMajor ? ` · ${selectedMajor}` : ''}) telah diarahkan ke
            WhatsApp Panitia PPDB{' '}
            <strong className="text-[#171B36] tabular-nums">
              {PPDB_WHATSAPP.display}
            </strong>
            . Jika tab WhatsApp belum terbuka otomatis, klik tombol di bawah.
          </p>
        </div>

        <pre className="rounded-xl bg-[#F8F6FA] border border-[#2D0E4E]/[0.08] p-3.5 text-[12px] leading-[1.55] text-[#2B3148] whitespace-pre-wrap font-sans max-h-[190px] overflow-y-auto">
          {submittedPayload.message}
        </pre>

        <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-2.5 pt-1">
          <a
            href={submittedPayload.url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg bg-[#A81263] hover:bg-[#880D4F] text-white text-[13.5px] font-semibold transition-colors shadow-sm"
          >
            <MessageCircle className="w-4 h-4 shrink-0" />
            <span>Buka WhatsApp Panitia</span>
            <ArrowUpRight className="w-4 h-4 shrink-0" />
          </a>

          <button
            type="button"
            onClick={handleCopyMessage}
            className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-lg border border-[#2D0E4E]/15 text-[13px] font-semibold text-[#171B36] hover:bg-[#F8F6FA] transition-colors cursor-pointer"
          >
            {copied ? (
              <>
                <Check className="w-4 h-4 text-[#A81263]" />
                <span>Tersalin</span>
              </>
            ) : (
              <>
                <Copy className="w-4 h-4" />
                <span>Salin Pesan</span>
              </>
            )}
          </button>
        </div>

        <div className="flex items-center justify-center gap-4 pt-1 text-[12.5px]">
          <button
            type="button"
            onClick={() => {
              setValues(buildInitialValues(initialLevel, initialMajor));
              setSubmittedPayload(null);
            }}
            className="font-semibold text-[#5B1878] hover:text-[#A81263] cursor-pointer"
          >
            Ubah / Isi Baru
          </button>
          <span aria-hidden="true" className="text-[#2D0E4E]/20">
            ·
          </span>
          <button
            type="button"
            onClick={onClose}
            className="font-medium text-[#5E667A] hover:text-[#171B36] cursor-pointer"
          >
            Tutup
          </button>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-4">
      <div className="rounded-lg bg-[#FDF2F8] border border-[#E5A3C7]/60 px-3.5 py-2.5 text-[12.5px] leading-[1.55] text-[#6E1045] flex items-start gap-2">
        <MessageCircle className="w-4 h-4 shrink-0 mt-0.5 text-[#A81263]" />
        <span>
          Data formulir akan langsung dikirimkan sebagai pesan WhatsApp ke{' '}
          <strong className="font-semibold">Panitia PPDB</strong> di nomor{' '}
          <a
            href={PPDB_WHATSAPP.href}
            target="_blank"
            rel="noopener noreferrer"
            className="font-bold underline tabular-nums"
          >
            {PPDB_WHATSAPP.display}
          </a>
          .
        </span>
      </div>

      {error && (
        <div
          role="alert"
          className="rounded-lg bg-rose-50 border border-rose-200 px-3.5 py-2.5 text-[13px] text-rose-800 flex items-start gap-2"
        >
          <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
          <span>{error}</span>
        </div>
      )}

      {/* Pilihan jenjang: SMP / SMA / SMK */}
      <div>
        <span className="block text-[13px] font-semibold text-[#171B36] mb-1.5">
          Pilih Jenjang Pendidikan
        </span>
        <div
          role="radiogroup"
          aria-label="Pilih jenjang pendidikan"
          className="grid grid-cols-3 gap-2 p-1 rounded-xl bg-[#F3EEF7]"
        >
          {(['SMP', 'SMA', 'SMK'] as const).map((lvl) => {
            const active = values.level === lvl;
            const sub =
              lvl === 'SMP'
                ? '2 Kampus'
                : lvl === 'SMA'
                  ? 'Cikeas'
                  : '5 Jurusan';
            return (
              <button
                key={lvl}
                type="button"
                role="radio"
                aria-checked={active}
                onClick={() => setValues((prev) => ({ ...prev, level: lvl }))}
                className={cn(
                  'py-2 px-3 rounded-lg text-center transition-all duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C21872]',
                  active
                    ? 'bg-[#5B1878] text-white shadow-sm'
                    : 'text-[#353C52] hover:bg-white/70',
                )}
              >
                <span className="block font-display text-[14px] font-extrabold leading-tight">
                  {lvl}
                </span>
                <span
                  className={cn(
                    'block text-[11px] font-medium mt-0.5',
                    active ? 'text-[#FBCFE8]' : 'text-[#5E667A]',
                  )}
                >
                  {sub}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Pilihan kampus (SMP) atau jurusan/peminatan (SMA / SMK) */}
      {values.level === 'SMP' && (
        <div>
          <label
            htmlFor="ppdb-smp-campus"
            className="block text-[13px] font-semibold text-[#171B36] mb-1.5"
          >
            Pilih Kampus / Unit SMP
          </label>
          <select
            id="ppdb-smp-campus"
            value={values.smpCampus}
            onChange={(e) =>
              setValues((prev) => ({ ...prev, smpCampus: e.target.value }))
            }
            className="w-full rounded-lg border border-[#2D0E4E]/15 bg-white px-3.5 py-2.5 text-[14px] text-[#171B36] focus:outline-none focus:ring-2 focus:ring-[#C21872] focus:border-transparent"
          >
            {PPDB_SMP_CAMPUSES.map((unit) => (
              <option key={unit.value} value={unit.value}>
                {unit.label}
              </option>
            ))}
          </select>
        </div>
      )}

      {values.level === 'SMA' && (
        <div>
          <label
            htmlFor="ppdb-sma-major"
            className="block text-[13px] font-semibold text-[#171B36] mb-1.5"
          >
            Peminatan / Jurusan SMA (Kampus Cikeas)
          </label>
          <select
            id="ppdb-sma-major"
            value={values.smaMajor}
            onChange={(e) =>
              setValues((prev) => ({ ...prev, smaMajor: e.target.value }))
            }
            className="w-full rounded-lg border border-[#2D0E4E]/15 bg-white px-3.5 py-2.5 text-[14px] text-[#171B36] focus:outline-none focus:ring-2 focus:ring-[#C21872] focus:border-transparent"
          >
            {PPDB_SMA_OPTIONS.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
          <p className="mt-1.5 text-[11.5px] leading-[1.45] text-[#5E667A]">
            {SCHOOL_PROFILE.smaMajors.confirmationNote}
          </p>
        </div>
      )}

      {values.level === 'SMK' && (
        <div>
          <label
            htmlFor="ppdb-smk-major"
            className="block text-[13px] font-semibold text-[#171B36] mb-1.5"
          >
            Pilih Jurusan / Kompetensi SMK (Kampus Cikeas)
          </label>
          <select
            id="ppdb-smk-major"
            value={values.smkMajor}
            onChange={(e) =>
              setValues((prev) => ({ ...prev, smkMajor: e.target.value }))
            }
            className="w-full rounded-lg border border-[#2D0E4E]/15 bg-white px-3.5 py-2.5 text-[14px] text-[#171B36] focus:outline-none focus:ring-2 focus:ring-[#C21872] focus:border-transparent"
          >
            {PPDB_SMK_OPTIONS.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
          <p className="mt-1.5 text-[11.5px] leading-[1.45] text-[#5E667A]">
            {SCHOOL_PROFILE.smkMajors.sourceNote}
          </p>
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label
            htmlFor="ppdb-student"
            className="block text-[13px] font-semibold text-[#171B36] mb-1.5"
          >
            Nama Calon Siswa
          </label>
          <input
            id="ppdb-student"
            type="text"
            required
            value={values.studentName}
            onChange={(e) =>
              setValues((prev) => ({ ...prev, studentName: e.target.value }))
            }
            placeholder="Masukkan nama lengkap"
            className="w-full rounded-lg border border-[#2D0E4E]/15 bg-white px-3.5 py-2.5 text-[14px] text-[#171B36] placeholder:text-[#7A8194] focus:outline-none focus:ring-2 focus:ring-[#C21872] focus:border-transparent"
          />
        </div>

        <div>
          <label
            htmlFor="ppdb-school"
            className="block text-[13px] font-semibold text-[#171B36] mb-1.5"
          >
            Asal Sekolah (Opsional)
          </label>
          <input
            id="ppdb-school"
            type="text"
            value={values.previousSchool}
            onChange={(e) =>
              setValues((prev) => ({ ...prev, previousSchool: e.target.value }))
            }
            placeholder={
              values.level === 'SMP' ? 'Contoh: SDN 01 ...' : 'Contoh: SMPN 01 ...'
            }
            className="w-full rounded-lg border border-[#2D0E4E]/15 bg-white px-3.5 py-2.5 text-[14px] text-[#171B36] placeholder:text-[#7A8194] focus:outline-none focus:ring-2 focus:ring-[#C21872] focus:border-transparent"
          />
        </div>
      </div>

      <div>
        <label
          htmlFor="ppdb-parent"
          className="block text-[13px] font-semibold text-[#171B36] mb-1.5"
        >
          Nama Orang Tua / Wali
        </label>
        <input
          id="ppdb-parent"
          type="text"
          required
          value={values.parentName}
          onChange={(e) =>
            setValues((prev) => ({ ...prev, parentName: e.target.value }))
          }
          placeholder="Masukkan nama orang tua atau wali"
          className="w-full rounded-lg border border-[#2D0E4E]/15 bg-white px-3.5 py-2.5 text-[14px] text-[#171B36] placeholder:text-[#7A8194] focus:outline-none focus:ring-2 focus:ring-[#C21872] focus:border-transparent"
        />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label
            htmlFor="ppdb-phone"
            className="block text-[13px] font-semibold text-[#171B36] mb-1.5"
          >
            Nomor Telepon / WhatsApp
          </label>
          <input
            id="ppdb-phone"
            type="tel"
            required
            value={values.phone}
            onChange={(e) =>
              setValues((prev) => ({ ...prev, phone: e.target.value }))
            }
            placeholder="0812-0000-0000"
            className="w-full rounded-lg border border-[#2D0E4E]/15 bg-white px-3.5 py-2.5 text-[14px] text-[#171B36] placeholder:text-[#7A8194] focus:outline-none focus:ring-2 focus:ring-[#C21872] focus:border-transparent"
          />
        </div>

        <div>
          <label
            htmlFor="ppdb-email"
            className="block text-[13px] font-semibold text-[#171B36] mb-1.5"
          >
            Email (Opsional)
          </label>
          <input
            id="ppdb-email"
            type="email"
            value={values.email}
            onChange={(e) =>
              setValues((prev) => ({ ...prev, email: e.target.value }))
            }
            placeholder="nama@email.com"
            className="w-full rounded-lg border border-[#2D0E4E]/15 bg-white px-3.5 py-2.5 text-[14px] text-[#171B36] placeholder:text-[#7A8194] focus:outline-none focus:ring-2 focus:ring-[#C21872] focus:border-transparent"
          />
        </div>
      </div>

      <div>
        <label
          htmlFor="ppdb-notes"
          className="block text-[13px] font-semibold text-[#171B36] mb-1.5"
        >
          Catatan / Pertanyaan (Opsional)
        </label>
        <textarea
          id="ppdb-notes"
          rows={2}
          value={values.notes}
          onChange={(e) =>
            setValues((prev) => ({ ...prev, notes: e.target.value }))
          }
          placeholder="Contoh: jadwal kunjungan kampus atau pertanyaan biaya pendaftaran"
          className="w-full rounded-lg border border-[#2D0E4E]/15 bg-white px-3.5 py-2.5 text-[14px] text-[#171B36] placeholder:text-[#7A8194] focus:outline-none focus:ring-2 focus:ring-[#C21872] focus:border-transparent resize-none"
        />
      </div>

      <div className="pt-2 flex flex-wrap items-center justify-end gap-3">
        <button
          type="button"
          onClick={onClose}
          className="px-4 py-2.5 rounded-lg text-[13.5px] font-semibold text-[#4A5268] hover:bg-[#F8F6FA] transition-colors cursor-pointer"
        >
          Batal
        </button>
        <button
          type="submit"
          className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg bg-[#A81263] hover:bg-[#880D4F] text-white text-[13.5px] font-semibold transition-colors cursor-pointer shadow-sm whitespace-nowrap"
        >
          <MessageCircle className="w-4 h-4 shrink-0" />
          <span>Kirim ke WhatsApp Panitia</span>
        </button>
      </div>
    </form>
  );
}

export default function SchoolModals({
  modal,
  onClose,
  onChangeModal,
  toastMessage,
  onDismissToast,
}: SchoolModalsProps) {
  const isOpen = modal.type !== 'none';
  const isWide = modal.type === 'profile';

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  const getHeader = () => {
    switch (modal.type) {
      case 'ppdb':
        return {
          kicker: `Pendaftaran Siswa Baru · WhatsApp ${PPDB_WHATSAPP.display}`,
          title: 'Formulir PPDB Bina Bangsa Mandiri',
        };
      case 'profile':
        return {
          kicker: `${SCHOOL_PROFILE.levelsLabel} · ${SCHOOL_PROFILE.locationLabel}`,
          title: 'Profil Lengkap Sekolah Bina Bangsa Mandiri',
        };
      case 'facility':
        return { kicker: 'Fasilitas Unggulan', title: modal.item.title };
      case 'program':
        return { kicker: 'Program Pendidikan', title: modal.item.title };
      case 'news':
        return {
          kicker: `${modal.item.category} · ${modal.item.fullDateLabel}`,
          title: modal.item.title,
        };
      case 'all-news':
        return {
          kicker: 'Berita, Arsip & Profil',
          title: 'Informasi & Ringkasan Sekolah',
        };
      case 'info':
        return { kicker: modal.entry.kicker, title: modal.entry.title };
      default:
        return { kicker: '', title: '' };
    }
  };

  const header = getHeader();

  return (
    <>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            onClick={onClose}
            className="fixed inset-0 z-50 bg-[#1B092E]/55 backdrop-blur-xs flex items-center justify-center p-4 sm:p-6 overflow-y-auto"
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-labelledby="bbm-modal-title"
              initial={{ opacity: 0, y: 16, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.98 }}
              transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className={cn(
                'w-full max-h-[90vh] bg-white rounded-2xl shadow-2xl flex flex-col overflow-hidden',
                isWide ? 'max-w-[840px]' : 'max-w-[620px]',
              )}
            >
              <div className="px-6 py-5 border-b border-[#2D0E4E]/[0.08] flex items-start justify-between gap-4 shrink-0">
                <div>
                  <p className="text-[12px] font-semibold text-[#A81263]">
                    {header.kicker}
                  </p>
                  <h2
                    id="bbm-modal-title"
                    className="mt-1 font-display text-[19px] sm:text-[22px] font-extrabold leading-snug text-[#171B36]"
                  >
                    {header.title}
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Tutup jendela"
                  className="w-9 h-9 rounded-lg text-[#4A5268] hover:bg-[#F8F6FA] hover:text-[#171B36] flex items-center justify-center shrink-0 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C21872]"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="px-6 py-5 overflow-y-auto text-[14.5px] leading-[1.68] text-[#4A5268]">
                {modal.type === 'ppdb' && (
                  <PpdbFormContent
                    key={`${modal.initialLevel ?? 'SMP'}-${modal.initialMajor ?? ''}`}
                    initialLevel={modal.initialLevel}
                    initialMajor={modal.initialMajor}
                    onClose={onClose}
                  />
                )}

                {modal.type === 'profile' && (
                  <ProfileContent
                    activeTab={modal.tab}
                    onSelectTab={(tab) => onChangeModal({ type: 'profile', tab })}
                    onRegisterLevel={(initialLevel, initialMajor) =>
                      onChangeModal({ type: 'ppdb', initialLevel, initialMajor })
                    }
                  />
                )}

                {modal.type === 'facility' && (
                  <div className="space-y-4">
                    <p>{modal.item.detail}</p>
                    <ul className="space-y-2.5 pt-1">
                      {modal.item.highlights.map((line) => (
                        <li key={line} className="flex items-start gap-2.5">
                          <CheckCircle2 className="w-4 h-4 text-[#A81263] shrink-0 mt-1" />
                          <span>{line}</span>
                        </li>
                      ))}
                    </ul>
                    <button
                      type="button"
                      onClick={() =>
                        onChangeModal({ type: 'profile', tab: 'kampus' })
                      }
                      className="mt-2 inline-flex items-center gap-1.5 text-[13.5px] font-semibold text-[#880D4F] hover:text-[#5B1878] cursor-pointer"
                    >
                      <span>Lihat tabel lengkap Kampus Wanaherang &amp; Cikeas</span>
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </div>
                )}

                {modal.type === 'program' && (
                  <div className="space-y-4">
                    <div className="relative aspect-[16/9] w-full rounded-xl overflow-hidden bg-[#F3EEF7]">
                      <Image
                        src={modal.item.image}
                        alt={modal.item.imageAlt}
                        fill
                        sizes="(max-width: 640px) 100vw, 580px"
                        referrerPolicy="no-referrer"
                        className="object-cover"
                      />
                    </div>
                    <p>{modal.item.detail}</p>
                    <ul className="space-y-2 pt-1">
                      {modal.item.focusAreas.map((area) => (
                        <li key={area} className="flex items-start gap-2.5">
                          <CheckCircle2 className="w-4 h-4 text-[#A81263] shrink-0 mt-1" />
                          <span>{area}</span>
                        </li>
                      ))}
                    </ul>
                    <button
                      type="button"
                      onClick={() =>
                        onChangeModal({ type: 'profile', tab: 'jenjang' })
                      }
                      className="mt-2 inline-flex items-center gap-1.5 text-[13.5px] font-semibold text-[#880D4F] hover:text-[#5B1878] cursor-pointer"
                    >
                      <span>Lihat profil lengkap SMP, SMA, SMK &amp; Jurusan</span>
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </div>
                )}

                {modal.type === 'news' && (
                  <div className="space-y-4">
                    {modal.item.paragraphs.map((text, idx) => (
                      <p key={idx}>{text}</p>
                    ))}
                    {modal.item.bullets && modal.item.bullets.length > 0 && (
                      <ul className="space-y-2 pt-1">
                        {modal.item.bullets.map((line) => (
                          <li key={line} className="flex items-start gap-2.5">
                            <CheckCircle2 className="w-4 h-4 text-[#A81263] shrink-0 mt-1" />
                            <span>{line}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                    {modal.item.targetProfileTab && (
                      <button
                        type="button"
                        onClick={() =>
                          onChangeModal({
                            type: 'profile',
                            tab: modal.item.targetProfileTab!,
                          })
                        }
                        className="mt-2 inline-flex items-center gap-1.5 text-[13.5px] font-semibold text-[#880D4F] hover:text-[#5B1878] cursor-pointer"
                      >
                        <span>Baca rincian lengkap di Profil Sekolah</span>
                        <ChevronRight className="w-4 h-4" />
                      </button>
                    )}
                  </div>
                )}

                {modal.type === 'all-news' && (
                  <div className="space-y-5">
                    <div className="divide-y divide-[#2D0E4E]/[0.08]">
                      {NEWS_ITEMS.map((item) => (
                        <button
                          key={item.id}
                          type="button"
                          onClick={() => onChangeModal({ type: 'news', item })}
                          className="w-full py-4 first:pt-0 last:pb-0 flex items-start justify-between gap-4 text-left group cursor-pointer"
                        >
                          <div>
                            <p className="text-[12px] font-medium text-[#5E667A]">
                              {item.day} {item.month} · {item.category}
                            </p>
                            <h3 className="mt-1 font-display text-[16px] font-bold text-[#171B36] group-hover:text-[#A81263] transition-colors">
                              {item.title}
                            </h3>
                            <p className="mt-1 text-[13.5px] text-[#4A5268]">
                              {item.excerpt}
                            </p>
                          </div>
                          <ChevronRight className="w-5 h-5 text-[#A81263] shrink-0 mt-1" />
                        </button>
                      ))}
                    </div>

                    <div className="pt-4 border-t border-[#2D0E4E]/[0.08]">
                      <p className="text-[12.5px] font-semibold text-[#171B36] mb-2.5">
                        Akses cepat dokumen profil lengkap:
                      </p>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                        {PROFILE_TABS.map((tab) => (
                          <button
                            key={tab.id}
                            type="button"
                            onClick={() =>
                              onChangeModal({ type: 'profile', tab: tab.id })
                            }
                            className="px-3.5 py-2.5 rounded-lg bg-[#F8F6FA] hover:bg-[#FDF2F8] text-[13px] font-semibold text-[#171B36] hover:text-[#A81263] flex items-center justify-between transition-colors cursor-pointer"
                          >
                            <span>{tab.label}</span>
                            <ChevronRight className="w-4 h-4 shrink-0" />
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                )}

                {modal.type === 'info' && (
                  <div className="space-y-4">
                    <p>{modal.entry.summary}</p>
                    <ul className="space-y-2.5 pt-1">
                      {modal.entry.bullets.map((line) => (
                        <li key={line} className="flex items-start gap-2.5">
                          <CheckCircle2 className="w-4 h-4 text-[#A81263] shrink-0 mt-1" />
                          <span>{line}</span>
                        </li>
                      ))}
                    </ul>
                    {modal.entry.targetProfileTab && (
                      <button
                        type="button"
                        onClick={() =>
                          onChangeModal({
                            type: 'profile',
                            tab: modal.entry.targetProfileTab!,
                          })
                        }
                        className="mt-2 inline-flex items-center gap-1.5 text-[13.5px] font-semibold text-[#880D4F] hover:text-[#5B1878] cursor-pointer"
                      >
                        <span>Lihat daftar sumber informasi resmi</span>
                        <ChevronRight className="w-4 h-4" />
                      </button>
                    )}
                  </div>
                )}
              </div>

              {modal.type !== 'ppdb' && (
                <div className="px-6 py-4 bg-[#F8F6FA] border-t border-[#2D0E4E]/[0.06] flex flex-wrap items-center justify-between gap-3 shrink-0">
                  {modal.type === 'profile' ? (
                    <a
                      href={SCHOOL_PDF_PATH}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-[#5B1878] hover:text-[#A81263] transition-colors whitespace-nowrap"
                    >
                      <FileText className="w-4 h-4 shrink-0" />
                      <span>Buka Dokumen PDF Profil</span>
                    </a>
                  ) : (
                    <button
                      type="button"
                      onClick={() =>
                        onChangeModal({ type: 'profile', tab: 'identitas' })
                      }
                      className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-[#5B1878] hover:text-[#A81263] transition-colors cursor-pointer whitespace-nowrap"
                    >
                      <FileText className="w-4 h-4 shrink-0" />
                      <span>Profil Lengkap</span>
                    </button>
                  )}

                  <div className="flex items-center gap-2.5 ml-auto">
                    <button
                      type="button"
                      onClick={onClose}
                      className="px-4 py-2 rounded-lg text-[13.5px] font-semibold text-[#171B36] hover:bg-white border border-[#2D0E4E]/12 transition-colors cursor-pointer"
                    >
                      Tutup
                    </button>
                    <button
                      type="button"
                      onClick={() => onChangeModal({ type: 'ppdb' })}
                      className="px-4 py-2 rounded-lg bg-[#A81263] hover:bg-[#880D4F] text-white text-[13.5px] font-semibold transition-colors cursor-pointer whitespace-nowrap"
                    >
                      Daftar Sekarang
                    </button>
                  </div>
                </div>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Notifikasi singkat non-intrusif */}
      <AnimatePresence>
        {toastMessage && (
          <motion.div
            role="status"
            aria-live="polite"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 12 }}
            transition={{ duration: 0.2 }}
            className="fixed bottom-5 right-5 z-50 max-w-[340px] rounded-xl bg-[#2B0D4C] text-white px-4 py-3 shadow-xl flex items-start gap-3 text-[13px] leading-[1.45]"
          >
            <Info className="w-4 h-4 text-[#F9A8D4] shrink-0 mt-0.5" />
            <span className="flex-1">{toastMessage}</span>
            <button
              type="button"
              onClick={onDismissToast}
              aria-label="Tutup notifikasi"
              className="text-white/75 hover:text-white cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

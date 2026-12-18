import type { Metadata } from 'next';
import { DM_Sans, Playfair_Display, Plus_Jakarta_Sans } from 'next/font/google';
import './globals.css';
import MotionProvider from '@/components/MotionProvider';

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['500', '600', '700', '800'],
  variable: '--font-jakarta',
  display: 'swap',
});

const dmSans = DM_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-dm-sans',
  display: 'swap',
});

const playfairDisplay = Playfair_Display({
  subsets: ['latin'],
  weight: ['500', '600', '700'],
  style: ['italic', 'normal'],
  variable: '--font-playfair',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Sekolah Bina Bangsa Mandiri — Membentuk Generasi Cerdas & Berkarakter',
  description:
    'Profil Sekolah Yayasan Bina Bangsa Mandiri (SMP, SMA, dan SMK) di Cikeas & Wanaherang, Gunung Putri, Kabupaten Bogor — IMTAQ, IPTEK, MANDIRI.',
  icons: {
    icon: '/assets/aistudio/Screenshot_20261216-122400_e6ff2441_e6ff2441.jpg',
    apple: '/assets/aistudio/Screenshot_20261216-122400_e6ff2441_e6ff2441.jpg',
  },
  openGraph: {
    title: 'Sekolah Bina Bangsa Mandiri',
    description:
      'Profil Sekolah Yayasan Bina Bangsa Mandiri (SMP, SMA, dan SMK) di Cikeas & Wanaherang, Gunung Putri, Kabupaten Bogor — IMTAQ, IPTEK, MANDIRI.',
    type: 'website',
    locale: 'id_ID',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Sekolah Bina Bangsa Mandiri',
    description:
      'Profil Sekolah Yayasan Bina Bangsa Mandiri (SMP, SMA, dan SMK) di Cikeas & Wanaherang, Gunung Putri, Kabupaten Bogor — IMTAQ, IPTEK, MANDIRI.',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="id"
      className={`${plusJakartaSans.variable} ${dmSans.variable} ${playfairDisplay.variable}`}
    >
      <body suppressHydrationWarning>
        <MotionProvider>{children}</MotionProvider>
      </body>
    </html>
  );
}

import type { StaticImageData } from 'next/image';
import heroStudentsImg from '@/public/images/hero-students.jpg';
import campusExteriorImg from '@/public/images/campus-exterior.jpg';
import programAkademikImg from '@/public/images/program-akademik.jpg';
import programDigitalImg from '@/public/images/program-digital.jpg';
import programOlahragaImg from '@/public/images/program-olahraga.jpg';
import programSeniImg from '@/public/images/program-seni.jpg';

export const SCHOOL_PDF_PATH =
  '/assets/aistudio/Profil_Sekolah_Bina_Bangsa_Mandiri_1__f9a783dd.pdf';

export const SCHOOL_MEDIA = {
  heroStudents: heroStudentsImg,
  campusExterior: campusExteriorImg,
  programAkademik: programAkademikImg,
};

export interface NavItem {
  id: string;
  label: string;
  href: string;
}

export const NAV_ITEMS: NavItem[] = [
  { id: 'beranda', label: 'Beranda', href: '#beranda' },
  { id: 'tentang-kami', label: 'Tentang Kami', href: '#tentang-kami' },
  { id: 'akademik', label: 'Akademik', href: '#akademik' },
  { id: 'fasilitas', label: 'Fasilitas', href: '#fasilitas' },
  { id: 'ppdb', label: 'PPDB', href: '#ppdb' },
  { id: 'berita', label: 'Berita', href: '#berita' },
  { id: 'kontak', label: 'Kontak', href: '#kontak' },
];

export type ProfileTabId =
  | 'identitas'
  | 'visi-misi'
  | 'sejarah'
  | 'jenjang'
  | 'kampus'
  | 'filosofi'
  | 'kontak-sumber';

export type HighlightIconKey = 'book' | 'users' | 'trophy' | 'heart';

export interface HeroHighlight {
  id: string;
  line1: string;
  line2: string;
  icon: HighlightIconKey;
  targetTab: ProfileTabId;
}

export const HERO_HIGHLIGHTS: HeroHighlight[] = [
  {
    id: 'kurikulum',
    line1: 'Kurikulum',
    line2: 'Berkualitas',
    icon: 'book',
    targetTab: 'visi-misi',
  },
  {
    id: 'guru',
    line1: 'Guru Profesional',
    line2: 'dan Inspiratif',
    icon: 'users',
    targetTab: 'visi-misi',
  },
  {
    id: 'prestasi',
    line1: 'Akreditasi A',
    line2: 'SMP · SMA · SMK',
    icon: 'trophy',
    targetTab: 'identitas',
  },
  {
    id: 'karakter',
    line1: 'Karakter dan Akhlak',
    line2: 'Mulia (IMTAQ)',
    icon: 'heart',
    targetTab: 'filosofi',
  },
];

/* ============================================================================
 * DATA LENGKAP PROFIL SEKOLAH (SUMBER: Profil_Sekolah_Bina_Bangsa_Mandiri.pdf)
 * ============================================================================ */

export const SCHOOL_PROFILE = {
  documentTitle: 'PROFIL SEKOLAH BINA BANGSA MANDIRI',
  levelsLabel: 'SMP · SMA · SMK',
  locationLabel: 'Cikeas & Wanaherang, Gunung Putri, Kabupaten Bogor',
  motto: 'IMTAQ · IPTEK · MANDIRI',
  mottoDescription:
    'Membangun peserta didik yang berilmu, berkarakter, kreatif, dan siap menghadapi masa depan.',
  documentSubtitle:
    'Dokumen ringkasan informasi sekolah yang disusun dari artikel pada situs resmi/blog sekolah yang diberikan pengguna.',
  compiledDate: 'Desember 2026',

  identity: {
    fields: [
      { label: 'Nama lembaga', value: 'Yayasan Bina Bangsa Mandiri' },
      {
        label: 'Nama sekolah/unit pendidikan',
        value:
          'SMP Bina Bangsa Mandiri, SMA Bina Bangsa Mandiri, dan SMK Bina Bangsa Mandiri',
      },
      {
        label: 'Wilayah',
        value: 'Kecamatan Gunung Putri, Kabupaten Bogor, Jawa Barat',
      },
      { label: 'Kampus', value: 'Wanaherang dan Cikeas' },
      {
        label: 'Bidang pendidikan',
        value: 'Pendidikan menengah pertama, menengah atas, dan kejuruan.',
      },
    ],
    summary:
      'Yayasan Bina Bangsa Mandiri merupakan lembaga pendidikan swasta yang menaungi beberapa jenjang pendidikan formal di wilayah Gunung Putri dan Cikeas, Kabupaten Bogor. Informasi pada situs menggambarkan pendekatan pendidikan yang memadukan prestasi akademik, pembinaan karakter, kedisiplinan, dan nilai keimanan.',
  },

  vision:
    'Terwujudnya peserta didik yang mandiri, cerdas, berprestasi, inovatif, kreatif, berwawasan global, serta berakhlak mulia.',

  missions: [
    'Menghasilkan lulusan yang memiliki ketakwaan tinggi kepada Tuhan Yang Maha Esa.',
    'Menumbuhkan kesadaran serta keharmonisan peserta didik terhadap lingkungan.',
    'Membekali peserta didik dengan kompetensi tinggi agar mampu bersaing di dunia global.',
    'Mengembangkan kemampuan ilmu pengetahuan dan teknologi sebagai bekal pengembangan diri.',
    'Menyelenggarakan pendidikan dan pelatihan di bidang teknologi bagi masyarakat.',
  ],

  objectives: [
    'Mewujudkan pembelajaran aktif, inovatif, dan menyenangkan dengan pendekatan berpusat pada peserta didik.',
    'Mendorong penguasaan kompetensi sesuai kurikulum dan meningkatkan mutu pembelajaran secara berkelanjutan.',
    'Menyempurnakan sistem kelembagaan melalui perencanaan, pelaksanaan, dan evaluasi.',
    'Meningkatkan kualitas serta profesionalisme tenaga pendidik dan tenaga kependidikan.',
  ],

  historyIntro:
    'Riwayat Bina Bangsa Mandiri pada situs sekolah menyebutkan akar perjalanan pendidikan bermula dari pendirian Sekolah Bina Bangsa di Bandung pada 1981. Pengembangan di wilayah Bogor kemudian berlangsung secara bertahap melalui pembukaan unit pendidikan di Wanaherang dan Cikeas.',

  historyTimeline: [
    {
      year: '1981',
      event:
        'Sekolah Bina Bangsa didirikan di Bandung untuk jenjang SMP dan SMA.',
    },
    {
      year: '1990',
      event:
        'SMA Bina Bangsa diresmikan di Jl. Melati No. 45, Wanaherang, Gunung Putri.',
    },
    {
      year: '1999',
      event:
        'SMA memperoleh status akreditasi “Disamakan”, menurut artikel sejarah.',
    },
    {
      year: '2000',
      event: 'SMP Bina Bangsa dibuka di lokasi yang sama.',
    },
    {
      year: '2005',
      event:
        'Nama yayasan resmi menjadi Yayasan Bina Bangsa Mandiri melalui pengesahan Kemenkum-HAM No. C-2095.HT.01.02.TH 2005.',
    },
    {
      year: '2006',
      event:
        'SMK Bina Bangsa Mandiri didirikan di Jl. Letda Natsir No. 28, Cikeas.',
    },
    {
      year: '2007',
      event: 'SMP disebut mencapai Akreditasi A.',
    },
    {
      year: '2008',
      event:
        'Artikel sejarah menyebut SMP, SMA, dan SMK sama-sama mengukuhkan Akreditasi A; SMA juga ditetapkan sebagai Sekolah Rintisan Kategori Mandiri.',
    },
    {
      year: '2010–2011',
      event:
        'Pembangunan kampus baru di Jl. Letda Natsir No. 28 dan mulai beroperasi pada 2011.',
    },
    {
      year: '2012',
      event: 'SMP Bina Bangsa Mandiri 2 berdiri di kompleks kampus Cikeas.',
    },
    {
      year: '2016',
      event:
        'Yayasan mematangkan rencana pendirian perguruan tinggi di area kampus Cikeas.',
    },
  ],

  educationLevels: [
    {
      id: 'smp',
      name: 'SMP Bina Bangsa Mandiri',
      campus: 'Kampus Wanaherang & SMP BBM 2 di Kampus Cikeas',
      description:
        'Jenjang SMP menekankan penguatan dasar akademik, pembinaan karakter, disiplin, dan kemandirian. Artikel SMP menyebut fasilitas seperti ruang kelas, laboratorium komputer, IPA dan bahasa, perpustakaan digital, kantin, sarana olahraga, tempat ibadah, UKS/klinik, serta aula serbaguna. Kegiatan ekstrakurikuler yang disebut antara lain futsal, basket, pencak silat, karate, taekwondo, Merpati Putih, Paskibra, Pramuka, OSIS, hadroh, dan kaligrafi.',
    },
    {
      id: 'sma',
      name: 'SMA Bina Bangsa Mandiri',
      campus: 'Kampus Cikeas',
      description:
        'Jenjang SMA diarahkan pada prestasi akademik, pembentukan akhlak, disiplin, dan persiapan melanjutkan pendidikan ke perguruan tinggi. Artikel SMA menyebut laboratorium MIPA dan komputer, perpustakaan, koperasi, kantin, sarana olahraga dan ibadah, serta klinik kesehatan sekolah.',
    },
    {
      id: 'smk',
      name: 'SMK Bina Bangsa Mandiri',
      campus: 'Kampus Cikeas',
      description:
        'Jenjang SMK berorientasi pada keterampilan praktis dan kesiapan lulusan untuk bekerja, melanjutkan pendidikan, atau berwirausaha. Artikel sejarah menyebut kompetensi awal seperti Administrasi Perkantoran, Akuntansi, Teknik Kendaraan Ringan, Teknik Sepeda Motor, dan Tata Boga. Artikel profil SMK juga menyoroti praktik, magang, Bursa Kerja Khusus (BKK), dan hubungan dengan dunia usaha/industri.',
    },
  ],

  smaMajors: {
    campus: 'Kampus Cikeas',
    note: 'Dokumen profil sekolah tidak merinci daftar jurusan/peminatan SMA secara terpisah. Artikel SMA menekankan prestasi akademik, pembentukan akhlak, disiplin, persiapan melanjutkan pendidikan ke perguruan tinggi, serta menyebut dukungan laboratorium MIPA dan komputer.',
    confirmationNote:
      'Pilihan peminatan/jurusan SMA terbaru dikonfirmasi langsung kepada panitia PPDB.',
    highlights: [
      {
        name: 'Fokus Akademik & Laboratorium MIPA',
        detail:
          'Disebut pada artikel SMA bersama laboratorium komputer, perpustakaan, dan persiapan perguruan tinggi.',
      },
    ],
  },

  smkMajors: {
    campus: 'Kampus Cikeas',
    sourceNote:
      'Kompetensi awal yang disebut pada artikel sejarah dalam dokumen profil. Silakan konfirmasi ketersediaan jurusan terbaru kepada panitia PPDB.',
    supportLine:
      'Praktik · Magang · Bursa Kerja Khusus (BKK) · Hubungan Dunia Usaha/Industri',
    list: [
      {
        id: 'administrasi-perkantoran',
        name: 'Administrasi Perkantoran',
        group: 'Bisnis & Manajemen',
      },
      {
        id: 'akuntansi',
        name: 'Akuntansi',
        group: 'Bisnis & Manajemen',
      },
      {
        id: 'teknik-kendaraan-ringan',
        name: 'Teknik Kendaraan Ringan',
        group: 'Teknologi & Otomotif',
      },
      {
        id: 'teknik-sepeda-motor',
        name: 'Teknik Sepeda Motor',
        group: 'Teknologi & Otomotif',
      },
      {
        id: 'tata-boga',
        name: 'Tata Boga',
        group: 'Kuliner & Jasa',
      },
    ],
  },

  campusIntro:
    'Situs sekolah menyebut dua kampus utama yang mendukung kegiatan akademik dan non-akademik:',

  campuses: [
    {
      name: 'Wanaherang',
      unitLabel: 'Kampus Wanaherang – SMP Bina Bangsa Mandiri',
      address:
        'Jl. Melati No. 45, Desa Wanaherang, Kecamatan Gunung Putri, Kabupaten Bogor 16965, Jawa Barat.',
      publishedInfo:
        'Jl. Melati No. 45, Desa Wanaherang, Kecamatan Gunung Putri, Kabupaten Bogor. Artikel fasilitas menyebut luas sekitar 800 m², gedung 2 lantai, 22 ruang kelas, laboratorium bahasa, perpustakaan, kantin, perangkat multimedia, mushola, dan sarana olahraga.',
    },
    {
      name: 'Cikeas',
      unitLabel: 'Kampus Cikeas – SMP BBM 2, SMA, dan SMK Bina Bangsa Mandiri',
      address:
        'Jl. Letda Natsir No. 28, Desa Cikeas, Kecamatan Gunung Putri, Kabupaten Bogor 16966, Jawa Barat.',
      publishedInfo:
        'Jl. Letda Natsir No. 28, Desa Cikeas, Kecamatan Gunung Putri, Kabupaten Bogor. Artikel fasilitas menyebut luas sekitar 16.000 m², gedung 5 lantai, 140 ruang kelas, laboratorium bahasa dan komputer, perpustakaan, kantin, klinik kesehatan, mushola, serta sarana olahraga.',
    },
  ],

  facilityBullets: [
    'Ruang kelas yang nyaman dan gedung sekolah.',
    'Laboratorium komputer, bahasa, IPA/MIPA, serta laboratorium atau bengkel praktik kejuruan.',
    'Perpustakaan, termasuk dukungan literasi digital.',
    'Kantin, koperasi, area parkir, halaman, dan ruang kegiatan.',
    'Sarana ibadah, olahraga, serta layanan kesehatan sekolah.',
    'Perangkat multimedia dan dukungan teknologi informasi untuk pembelajaran.',
  ],

  studentDevelopment:
    'Kegiatan pengembangan diri diarahkan untuk mengasah minat, bakat, kepemimpinan, sportivitas, kreativitas, dan keterampilan sosial. Contoh kegiatan yang disebut dalam profil SMP mencakup futsal, basket, bela diri, Paskibra, Pramuka, OSIS, hadroh, dan kaligrafi. Pada profil SMK, pengembangan soft skill juga dikaitkan dengan kegiatan olahraga, seni, bahasa, kepemimpinan, dan kewirausahaan.',

  logoPhilosophyIntro:
    'Filosofi logo menggunakan unsur bunga melati sebagai gambaran proses pendidikan:',

  logoPhilosophy: [
    {
      title: 'Kuncup bunga melati',
      meaning:
        'pencarian ilmu melalui guru yang baik, proses belajar yang baik, dan lingkungan pendidikan yang layak.',
    },
    {
      title: 'Mekar bunga melati',
      meaning:
        'pengembangan dan pengamalan pengetahuan untuk kemajuan diri, masyarakat, bangsa, dan negara.',
    },
    {
      title: 'Makara bunga melati',
      meaning:
        'perpaduan kecerdasan, keterampilan, ketakwaan, budi pekerti luhur, kepribadian, dan sikap terbuka terhadap perubahan zaman.',
    },
  ],

  reputationSummary:
    'Artikel sejarah yayasan menyatakan bahwa unit SMP, SMA, dan SMK memperoleh Akreditasi A serta menyebut capaian kelulusan dan dukungan tenaga pendidik profesional. Artikel profil SMA dan SMK juga menekankan lingkungan belajar yang disiplin, religius, dan berorientasi pada prestasi serta kesiapan masa depan.',

  directionPillars: [
    {
      title: 'IMTAQ',
      description: 'penguatan keimanan, ketakwaan, akhlak, dan karakter.',
    },
    {
      title: 'IPTEK',
      description:
        'pengembangan ilmu pengetahuan, teknologi, literasi, dan kompetensi.',
    },
    {
      title: 'Kemandirian',
      description:
        'membangun tanggung jawab, kreativitas, keterampilan, dan kesiapan menghadapi dunia kerja maupun pendidikan lanjutan.',
    },
  ],

  conclusion:
    'Bina Bangsa Mandiri merupakan yayasan pendidikan yang menaungi jenjang SMP, SMA, dan SMK di kawasan Gunung Putri, Kabupaten Bogor. Informasi pada situs menampilkan fokus pada pengembangan akademik, karakter, keimanan, teknologi, kedisiplinan, dan kemandirian. Keberadaan kampus Wanaherang dan Cikeas serta fasilitas akademik dan praktik mendukung kesinambungan layanan pendidikan pada berbagai jenjang.',

  disclaimer:
    'Catatan penting: dokumen ini merupakan rangkuman dari konten website yang diberikan, bukan hasil verifikasi independen. Informasi akreditasi, fasilitas, alamat, nomor telepon, program, dan data historis sebaiknya dikonfirmasi langsung kepada pihak sekolah sebelum digunakan untuk kepentingan resmi. Situs sumber juga memuat disclaimer bahwa klaim artikel perlu dipertimbangkan dengan bijak.',

  sourcesIntro:
    'Seluruh ringkasan disusun berdasarkan halaman-halaman berikut pada situs Sekolah Bina Bangsa Mandiri:',

  sources: [
    {
      label: 'Beranda',
      url: 'https://sekolahkubinabangsamandiri.blogspot.com/',
    },
    {
      label: 'Sejarah Yayasan dan Sekolah',
      url: 'https://sekolahkubinabangsamandiri.blogspot.com/2025/05/sejarah-yayasan-dan-sekolah-bina-bangsa.html',
    },
    {
      label: 'Visi dan Misi',
      url: 'https://sekolahkubinabangsamandiri.blogspot.com/2025/06/visi-dan-misi-sekolah-bina-bangsa-mandiri.html',
    },
    {
      label: 'Sarana dan Prasarana',
      url: 'https://sekolahkubinabangsamandiri.blogspot.com/2025/06/Sarana-sekolah-bina-bangsa-mandiri.html',
    },
    {
      label: 'Arti Logo',
      url: 'https://sekolahkubinabangsamandiri.blogspot.com/2025/06/logo-sekolah-bina-bangsa-mandiri.binabangsamandiri.binabangsacikeas.rumanulhidayat.html',
    },
    {
      label: 'Profil SMP',
      url: 'https://sekolahkubinabangsamandiri.blogspot.com/2025/05/smp-bina-bangsa-mandiri.html',
    },
    {
      label: 'Profil SMA',
      url: 'https://sekolahkubinabangsamandiri.blogspot.com/2025/05/sma-bina-bangsa-mandiri_01387083580.html',
    },
    {
      label: 'Profil SMK',
      url: 'https://sekolahkubinabangsamandiri.blogspot.com/2025/05/smk-bina-bangsa-mandiri.html',
    },
    {
      label: 'Alamat dan Kontak',
      url: 'https://sekolahkubinabangsamandiri.blogspot.com/2025/05/alamat-dan-kontak-resmi-sekolah-bina.html',
    },
  ],
};

/* ============================================================================
 * SECTION 02: FASILITAS UNGGULAN
 * ============================================================================ */

export type FacilityIconKey = 'classroom' | 'lab' | 'sports' | 'library';

export interface FacilityItem {
  id: string;
  title: string;
  description: string;
  detail: string;
  highlights: string[];
  icon: FacilityIconKey;
  iconColorClass: string;
}

export const FACILITIES: FacilityItem[] = [
  {
    id: 'ruang-kelas',
    title: 'Ruang Kelas Nyaman',
    description:
      'Ruang kelas nyaman di Kampus Cikeas (140 kelas, 5 lantai) dan Wanaherang (22 kelas, 2 lantai).',
    detail:
      'Ruang kelas yang nyaman dan gedung sekolah tersebar di dua kampus utama Yayasan Bina Bangsa Mandiri untuk mendukung kegiatan akademik dan non-akademik.',
    highlights: [
      'Kampus Wanaherang: luas sekitar 800 m², gedung 2 lantai, 22 ruang kelas.',
      'Kampus Cikeas: luas sekitar 16.000 m², gedung 5 lantai, 140 ruang kelas.',
      'Didukung aula serbaguna, halaman, area parkir, kantin, koperasi, dan ruang kegiatan.',
    ],
    icon: 'classroom',
    iconColorClass: 'text-[#5B1878]',
  },
  {
    id: 'laboratorium',
    title: 'Laboratorium',
    description:
      'Lab komputer, bahasa, IPA/MIPA, serta laboratorium atau bengkel praktik kejuruan.',
    detail:
      'Fasilitas praktikum untuk menunjang pembelajaran sains, bahasa, teknologi informasi, dan keterampilan kejuruan pada jenjang SMP, SMA, serta SMK.',
    highlights: [
      'Laboratorium komputer, bahasa, IPA/MIPA, serta laboratorium atau bengkel praktik kejuruan.',
      'Kampus Wanaherang dilengkapi laboratorium bahasa dan perangkat multimedia.',
      'Kampus Cikeas dilengkapi laboratorium bahasa, laboratorium komputer, serta fasilitas praktik kejuruan.',
    ],
    icon: 'lab',
    iconColorClass: 'text-[#A81263]',
  },
  {
    id: 'sarana-olahraga',
    title: 'Sarana Olahraga',
    description:
      'Sarana olahraga, mushola/tempat ibadah, UKS/klinik kesehatan, kantin, dan koperasi.',
    detail:
      'Fasilitas olahraga, ibadah, serta layanan kesehatan sekolah tersedia untuk mendukung kebugaran, kedisiplinan, dan pembinaan karakter siswa.',
    highlights: [
      'Sarana olahraga tersedia di Kampus Wanaherang maupun Kampus Cikeas.',
      'Sarana ibadah berupa mushola/tempat ibadah untuk pembinaan IMTAQ.',
      'Layanan kesehatan sekolah berupa UKS/klinik kesehatan, ditambah kantin dan koperasi.',
    ],
    icon: 'sports',
    iconColorClass: 'text-[#DB2777]',
  },
  {
    id: 'perpustakaan',
    title: 'Perpustakaan',
    description:
      'Perpustakaan termasuk dukungan literasi digital dan perangkat multimedia pembelajaran.',
    detail:
      'Perpustakaan hadir di kedua kampus utama untuk mendukung budaya literasi, riset belajar, serta akses sumber belajar berbasis digital.',
    highlights: [
      'Perpustakaan, termasuk dukungan literasi digital.',
      'Perangkat multimedia dan dukungan teknologi informasi untuk pembelajaran.',
      'Tersedia di lingkungan Kampus Wanaherang dan Kampus Cikeas.',
    ],
    icon: 'library',
    iconColorClass: 'text-[#6D28A8]',
  },
];

/* ============================================================================
 * SECTION 03: PROGRAM PENDIDIKAN
 * ============================================================================ */

export type ProgramIconKey = 'academic' | 'digital' | 'sports' | 'arts';

export interface ProgramItem {
  id: string;
  title: string;
  description: string;
  detail: string;
  focusAreas: string[];
  icon: ProgramIconKey;
  badgeBgClass: string;
  image: StaticImageData;
  imageAlt: string;
}

export const PROGRAMS: ProgramItem[] = [
  {
    id: 'akademik-unggul',
    title: 'Akademik Unggul',
    description:
      'Menaungi SMP, SMA, dan SMK berakreditasi A dengan fokus penguatan akademik, akhlak, dan kesiapan masa depan.',
    detail:
      'Yayasan Bina Bangsa Mandiri menyelenggarakan pendidikan formal jenjang menengah pertama (SMP), menengah atas (SMA), dan kejuruan (SMK) dengan pendekatan aktif, inovatif, dan menyenangkan berpusat pada peserta didik.',
    focusAreas: [
      'SMP Bina Bangsa Mandiri: penguatan dasar akademik, pembinaan karakter, disiplin, dan kemandirian.',
      'SMA Bina Bangsa Mandiri: prestasi akademik, pembentukan akhlak, disiplin, dan persiapan perguruan tinggi.',
      'SMK Bina Bangsa Mandiri: kesiapan bekerja, melanjutkan pendidikan, atau berwirausaha.',
    ],
    icon: 'academic',
    badgeBgClass: 'bg-[#A81263]',
    image: programAkademikImg,
    imageAlt:
      'Siswa Sekolah Bina Bangsa Mandiri melakukan praktikum sains di laboratorium sekolah',
  },
  {
    id: 'digital-teknologi',
    title: 'Digital dan Teknologi',
    description:
      'Pengembangan IPTEK, lab komputer, multimedia, kejuruan SMK, serta pelatihan teknologi bagi masyarakat.',
    detail:
      'Berlandaskan pilar IPTEK, sekolah mengembangkan kemampuan ilmu pengetahuan dan teknologi, literasi digital, serta kompetensi praktis kejuruan yang terhubung dengan dunia usaha dan industri.',
    focusAreas: [
      'Perangkat multimedia, laboratorium komputer, dan dukungan perpustakaan digital.',
      'Kompetensi awal SMK: Administrasi Perkantoran, Akuntansi, Teknik Kendaraan Ringan, Teknik Sepeda Motor, dan Tata Boga.',
      'Dukungan praktik, magang, Bursa Kerja Khusus (BKK), hubungan dunia usaha/industri, serta pelatihan teknologi bagi masyarakat.',
    ],
    icon: 'digital',
    badgeBgClass: 'bg-[#5B1878]',
    image: programDigitalImg,
    imageAlt:
      'Siswa berkolaborasi menggunakan laptop dalam pembelajaran teknologi digital',
  },
  {
    id: 'olahraga-kesehatan',
    title: 'Olahraga dan Kesehatan',
    description:
      'Ekstrakurikuler futsal, basket, pencak silat, karate, taekwondo, Merpati Putih, Paskibra, dan Pramuka.',
    detail:
      'Kegiatan pengembangan diri di bidang olahraga, bela diri, dan kepanduan diarahkan untuk mengasah sportivitas, kebugaran, kedisiplinan, dan kerja sama tim.',
    focusAreas: [
      'Olahraga dan bela diri: futsal, basket, pencak silat, karate, taekwondo, dan Merpati Putih.',
      'Kepanduan dan kedisiplinan: Paskibra dan Pramuka.',
      'Didukung sarana olahraga serta layanan UKS/klinik kesehatan sekolah.',
    ],
    icon: 'sports',
    badgeBgClass: 'bg-[#DB2777]',
    image: programOlahragaImg,
    imageAlt:
      'Tim olahraga siswa Sekolah Bina Bangsa Mandiri di lapangan hijau sekolah',
  },
  {
    id: 'seni-budaya',
    title: 'Seni dan Budaya',
    description:
      'Pengembangan kreativitas dan soft skill melalui hadroh, kaligrafi, OSIS, seni, bahasa, dan kewirausahaan.',
    detail:
      'Program pengembangan peserta didik memberi ruang tumbuhnya kreativitas, nilai religius, keterampilan sosial, kepemimpinan, serta jiwa kewirausahaan.',
    focusAreas: [
      'Seni, keagamaan, dan organisasi: hadroh, kaligrafi, serta OSIS.',
      'Pada profil SMK, pengembangan soft skill dikaitkan dengan olahraga, seni, bahasa, kepemimpinan, dan kewirausahaan.',
      'Menumbuhkan peserta didik yang inovatif, kreatif, berwawasan global, dan berakhlak mulia.',
    ],
    icon: 'arts',
    badgeBgClass: 'bg-[#7E22CE]',
    image: programSeniImg,
    imageAlt:
      'Siswi bermain biola bersama di ruang musik Sekolah Bina Bangsa Mandiri',
  },
];

/* ============================================================================
 * SECTION 04: BERITA & KEGIATAN (DIISI DARI ARSIP & PROFIL RESMI PDF)
 * ============================================================================ */

export type NewsIconKey = 'trophy' | 'trees' | 'seminar';

export interface NewsItem {
  id: string;
  day: string;
  month: string;
  fullDateLabel: string;
  category: string;
  title: string;
  excerpt: string;
  paragraphs: string[];
  bullets?: string[];
  icon: NewsIconKey;
  plateClass: string;
  patternClass: string;
  targetProfileTab?: ProfileTabId;
  image?: string;
  imageAlt: string;
}

export const NEWS_ITEMS: NewsItem[] = [
  {
    id: 'prestasi-akreditasi',
    day: '2008',
    month: 'Arsip',
    fullDateLabel: 'Arsip Profil · Akreditasi & Reputasi',
    category: 'Prestasi · Akreditasi',
    title: 'Prestasi, Reputasi, dan Akreditasi A Sekolah',
    excerpt:
      'Artikel sejarah yayasan menyatakan unit SMP, SMA, dan SMK memperoleh Akreditasi A dengan dukungan tenaga pendidik profesional.',
    paragraphs: [
      SCHOOL_PROFILE.reputationSummary,
      'Pada 2007 SMP disebut mencapai Akreditasi A, dan pada 2008 SMP, SMA, dan SMK sama-sama mengukuhkan Akreditasi A; SMA juga ditetapkan sebagai Sekolah Rintisan Kategori Mandiri.',
    ],
    bullets: SCHOOL_PROFILE.directionPillars.map(
      (p) => `${p.title}: ${p.description}`,
    ),
    icon: 'trophy',
    plateClass: 'news-plate-prestasi',
    patternClass: 'news-plate-grid',
    targetProfileTab: 'identitas',
    imageAlt: 'Prestasi dan akreditasi Sekolah Bina Bangsa Mandiri',
  },
  {
    id: 'sejarah-kampus',
    day: '1981',
    month: 'Sejarah',
    fullDateLabel: 'Tonggak Perjalanan · 1981–2016',
    category: 'Sejarah · Yayasan',
    title: 'Sejarah dan Perkembangan Dua Kampus Utama',
    excerpt:
      'Berawal dari pendirian Sekolah Bina Bangsa di Bandung pada 1981 hingga berkembang menjadi Kampus Wanaherang dan Kampus Cikeas.',
    paragraphs: [
      SCHOOL_PROFILE.historyIntro,
      'Pada 2005 nama yayasan resmi menjadi Yayasan Bina Bangsa Mandiri melalui pengesahan Kemenkum-HAM No. C-2095.HT.01.02.TH 2005, disusul pembangunan kampus baru Cikeas (2010–2011) dan berdirinya SMP Bina Bangsa Mandiri 2 pada 2012.',
    ],
    bullets: SCHOOL_PROFILE.campuses.map(
      (c) => `Kampus ${c.name}: ${c.publishedInfo}`,
    ),
    icon: 'trees',
    plateClass: 'news-plate-lingkungan',
    patternClass: 'news-plate-diagonal',
    targetProfileTab: 'sejarah',
    imageAlt: 'Sejarah dan perkembangan Sekolah Bina Bangsa Mandiri',
  },
  {
    id: 'pengembangan-peserta-didik',
    day: 'Des',
    month: '2026',
    fullDateLabel: 'Disusun: Desember 2026',
    category: 'Karakter · Kegiatan',
    title: 'Program Pengembangan Peserta Didik & Soft Skill',
    excerpt:
      'Kegiatan pengembangan diri diarahkan untuk mengasah minat, bakat, kepemimpinan, sportivitas, kreativitas, dan keterampilan sosial.',
    paragraphs: [
      SCHOOL_PROFILE.studentDevelopment,
      SCHOOL_PROFILE.conclusion,
    ],
    bullets: [
      'Profil SMP: futsal, basket, pencak silat, karate, taekwondo, Merpati Putih, Paskibra, Pramuka, OSIS, hadroh, dan kaligrafi.',
      'Profil SMK: praktik, magang, Bursa Kerja Khusus (BKK), hubungan dunia usaha/industri, serta soft skill olahraga, seni, bahasa, kepemimpinan, dan kewirausahaan.',
    ],
    icon: 'seminar',
    plateClass: 'news-plate-seminar',
    patternClass: 'news-plate-grid',
    targetProfileTab: 'jenjang',
    imageAlt: 'Program pengembangan peserta didik Sekolah Bina Bangsa Mandiri',
  },
];

/* ============================================================================
 * SECTION 05: PRESTASI, STATISTIK & VISI
 * ============================================================================ */

export type StatIconKey = 'experience' | 'students' | 'awards' | 'teachers';

export interface SchoolStat {
  id: string;
  value: string;
  labelLine1: string;
  labelLine2: string;
  icon: StatIconKey;
}

export const SCHOOL_STATS: SchoolStat[] = [
  {
    id: 'berdiri',
    value: '1981',
    labelLine1: 'Berdiri Sejak',
    labelLine2: 'Bandung–Bogor',
    icon: 'experience',
  },
  {
    id: 'ruang-kelas',
    value: '162',
    labelLine1: 'Ruang Kelas',
    labelLine2: '2 Kampus',
    icon: 'students',
  },
  {
    id: 'akreditasi',
    value: 'A',
    labelLine1: 'Akreditasi',
    labelLine2: 'SMP · SMA · SMK',
    icon: 'awards',
  },
  {
    id: 'jenjang',
    value: '3',
    labelLine1: 'Jenjang Resmi',
    labelLine2: 'SMP · SMA · SMK',
    icon: 'teachers',
  },
];

export const TESTIMONIAL = {
  quote: SCHOOL_PROFILE.vision,
  author: 'Visi Sekolah Bina Bangsa Mandiri',
  note: SCHOOL_PROFILE.motto,
};

/* ============================================================================
 * FOOTER & KONTAK RESMI (DARI PDF HALAMAN 6)
 * ============================================================================ */

export type EducationLevelCode = 'SMP' | 'SMA' | 'SMK';

export const PPDB_WHATSAPP = {
  raw: '085117122528',
  display: '0851-1712-2528',
  international: '6285117122528',
  href: 'https://wa.me/6285117122528',
};

export const PPDB_SMP_CAMPUSES = [
  {
    value: 'SMP Bina Bangsa Mandiri — Kampus Wanaherang',
    label: 'SMP Bina Bangsa Mandiri (Kampus Wanaherang)',
  },
  {
    value: 'SMP Bina Bangsa Mandiri 2 — Kampus Cikeas',
    label: 'SMP Bina Bangsa Mandiri 2 (Kampus Cikeas)',
  },
];

export const PPDB_SMA_OPTIONS = [
  'MIPA (sesuai fasilitas lab MIPA di profil)',
  'Peminatan Lainnya (konfirmasi panitia)',
  'Belum Menentukan / Konsultasi Panitia',
];

export const PPDB_SMK_OPTIONS = [
  ...SCHOOL_PROFILE.smkMajors.list.map((m) => m.name),
  'Belum Menentukan / Konsultasi Panitia',
];

export const PPDB_UNITS = [
  {
    value: 'SMP Bina Bangsa Mandiri (Wanaherang)',
    label: 'SMP Bina Bangsa Mandiri — Kampus Wanaherang',
  },
  {
    value: 'SMP Bina Bangsa Mandiri 2 (Cikeas)',
    label: 'SMP Bina Bangsa Mandiri 2 — Kampus Cikeas',
  },
  {
    value: 'SMA Bina Bangsa Mandiri (Cikeas)',
    label: 'SMA Bina Bangsa Mandiri — Kampus Cikeas',
  },
  {
    value: 'SMK Bina Bangsa Mandiri (Cikeas)',
    label: 'SMK Bina Bangsa Mandiri — Kampus Cikeas',
  },
];

export interface InfoEntry {
  id: string;
  kicker: string;
  title: string;
  summary: string;
  bullets: string[];
  targetProfileTab?: ProfileTabId;
}

export const INFO_ENTRIES: Record<string, InfoEntry> = {
  'kebijakan-privasi': {
    id: 'kebijakan-privasi',
    kicker: 'Ketentuan Legal',
    title: 'Kebijakan Privasi',
    summary:
      'Pada website ini, data yang diisikan melalui formulir pendaftaran siswa tidak disimpan di server eksternal, melainkan disusun langsung menjadi pesan WhatsApp menuju panitia PPDB (0851-1712-2528) saat Anda mengirimkan formulir.',
    bullets: [
      'Formulir pendaftaran diteruskan ke WhatsApp Panitia PPDB 0851-1712-2528. Untuk informasi umum lainnya, hubungi kontak sekolah atau WhatsApp Center (Profil) 0812-1000-2558.',
      SCHOOL_PROFILE.disclaimer,
    ],
    targetProfileTab: 'kontak-sumber',
  },
  'syarat-ketentuan': {
    id: 'syarat-ketentuan',
    kicker: 'Ketentuan Legal',
    title: 'Syarat dan Ketentuan',
    summary: SCHOOL_PROFILE.documentSubtitle,
    bullets: [
      SCHOOL_PROFILE.disclaimer,
      `Dokumen disusun: ${SCHOOL_PROFILE.compiledDate}.`,
    ],
    targetProfileTab: 'kontak-sumber',
  },
};

export const FOOTER_PROGRAMS: { label: string; tab: ProfileTabId }[] = [
  { label: 'SMP Bina Bangsa Mandiri', tab: 'jenjang' },
  { label: 'SMP BBM 2 (Cikeas)', tab: 'jenjang' },
  { label: 'SMA Bina Bangsa Mandiri', tab: 'jenjang' },
  { label: 'SMK Bina Bangsa Mandiri', tab: 'jenjang' },
  { label: 'Ekstrakurikuler', tab: 'kampus' },
];

export const FOOTER_INFO_LINKS: { label: string; tab: ProfileTabId }[] = [
  { label: 'Identitas & Arah', tab: 'identitas' },
  { label: 'Visi, Misi & Tujuan', tab: 'visi-misi' },
  { label: 'Sejarah (1981–2016)', tab: 'sejarah' },
  { label: 'Filosofi Logo', tab: 'filosofi' },
  { label: 'Sumber Informasi', tab: 'kontak-sumber' },
];

export const CONTACT_INFO = {
  campuses: SCHOOL_PROFILE.campuses,
  phones: [
    { label: 'SMP Bina Bangsa Mandiri 2', number: '(021) 2909 8557', tel: '+622129098557' },
    { label: 'SMA Bina Bangsa Mandiri', number: '(021) 2909 8560', tel: '+622129098560' },
    { label: 'SMK Bina Bangsa Mandiri', number: '(021) 2909 8561', tel: '+622129098561' },
    { label: 'Kantor Yayasan', number: '(021) 2909 8399', tel: '+622129098399' },
  ],
  whatsapp: {
    display: '0812-1000-2558',
    href: 'https://wa.me/6281210002558',
  },
  email: 'binabangsamandiri28@gmail.com',
  blogUrl: 'https://sekolahkubinabangsamandiri.blogspot.com/',
};

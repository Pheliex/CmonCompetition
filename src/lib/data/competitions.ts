import type { Competition, CompetitionPhase } from "@/types";
import { formatCount } from "@/lib/format";

/**
 * Data dummy untuk Fase 1. Saat Supabase masuk (Fase 2+), fungsi di file ini
 * diganti oleh query ke database dengan kontrak yang sama.
 *
 * Tanggal referensi tetap digunakan agar prerender deterministik — bukan
 * `new Date()` tanpa argumen yang dilarang oleh Cache Components.
 */
export const CATALOG_REFERENCE_DATE = "2026-11-26T00:00:00.000Z";

export const competitions: Competition[] = [
  {
    slug: "nusantara-mobile-championship",
    title: "Nusantara Mobile Championship 2026",
    summary:
      "Turnamen MOBA mobile 5v5 dengan format grup dan knockout, terbuka untuk tim regional.",
    description:
      "Nusantara Mobile Championship menghadirkan tim-tim terbaik dari berbagai kota dalam format grup dan knockout. Setiap tim wajib memiliki lima pemain utama dan satu cadangan. Pertandingan berlangsung secara online dengan sistem bracket terverifikasi dan siaran langsung di kanal resmi penyelenggara.",
    category: "game",
    organizer: "Nusantara Esports Guild",
    location: "Online",
    isOnline: true,
    registrationStart: "2026-11-01T00:00:00.000Z",
    registrationEnd: "2026-12-10T00:00:00.000Z",
    eventStart: "2026-12-18T00:00:00.000Z",
    eventEnd: "2026-12-20T00:00:00.000Z",
    maxParticipants: 128,
    registeredCount: 96,
    registrationFee: 0,
    currency: "IDR",
    tags: ["MOBA", "Mobile", "5v5", "Tim"],
    requirements: [
      "Tim terdiri dari 5 pemain utama dan maksimal 1 cadangan",
      "Usia minimal 16 tahun pada hari pertandingan",
      "Akun game dalam kondisi aktif dan tidak sedang dalam penalti",
    ],
    featured: true,
  },
  {
    slug: "speedrun-retro-rewind",
    title: "Speedrun Marathon: Retro Rewind",
    summary:
      "Maraton speedrun klasik dengan kategori any% dan 100%, dibuka untuk pemain solo.",
    description:
      "Retro Rewind adalah maraton speedrun yang memperlombakan judul-judul klasik dalam dua kategori: any% dan 100%. Peserta mengirimkan rekaman run terverifikasi melalui platform streaming. Pengumuman hasil dilakukan langsung pada sesi final maraton.",
    category: "game",
    organizer: "Pixel Sprint Community",
    location: "Online",
    isOnline: true,
    registrationStart: "2026-11-10T00:00:00.000Z",
    registrationEnd: "2026-12-05T00:00:00.000Z",
    eventStart: "2026-12-21T00:00:00.000Z",
    eventEnd: "2026-12-21T00:00:00.000Z",
    maxParticipants: 64,
    registeredCount: 41,
    registrationFee: 25000,
    currency: "IDR",
    tags: ["Speedrun", "Solo", "Retro"],
    requirements: [
      "Rekaman run harus menampilkan timer dan input secara simultan",
      "Satu peserta hanya boleh mendaftar di dua kategori",
      "Run dikirimkan maksimal 24 jam setelah sesi berakhir",
    ],
    featured: true,
  },
  {
    slug: "jakarta-lan-party-open-2027",
    title: "Jakarta LAN Party Open 2027",
    summary:
      "Turnamen PC on-site dengan atmosfer LAN party, termasuk sesi open play dan workshop.",
    description:
      "Jakarta LAN Party Open 2027 menggabungkan kompetisi PC dengan sesi open play dan workshop singkat bersama komunitas. Peserta membawa perangkat sendiri atau menyewa stasiun yang disediakan panitia. Kuota terbatas sesuai kapasitas venue.",
    category: "game",
    organizer: "Jakarta LAN Collective",
    location: "Jakarta Selatan",
    isOnline: false,
    registrationStart: "2026-12-01T00:00:00.000Z",
    registrationEnd: "2027-01-15T00:00:00.000Z",
    eventStart: "2027-01-23T00:00:00.000Z",
    eventEnd: "2027-01-24T00:00:00.000Z",
    maxParticipants: 80,
    registeredCount: 22,
    registrationFee: 150000,
    currency: "IDR",
    tags: ["PC", "LAN", "On-site"],
    requirements: [
      "Membawa perangkat dan periferal sendiri",
      "Konfirmasi kehadiran maksimal 3 hari sebelum acara",
      "Batas usia minimal 15 tahun",
    ],
  },
  {
    slug: "indie-arena-showdown",
    title: "Indie Arena Showdown",
    summary:
      "Turnamen game indie pilihan dengan babak kualifikasi online dan grand final terbuka.",
    description:
      "Indie Arena Showdown menyoroti judul-judul game indie melalui babak kualifikasi online dan grand final yang terbuka untuk penonton. Peserta dapat mendaftar secara individu maupun tim kecil sesuai aturan masing-masing judul.",
    category: "game",
    organizer: "Indie Arena Studio",
    location: "Online",
    isOnline: true,
    registrationStart: "2026-10-15T00:00:00.000Z",
    registrationEnd: "2026-11-20T00:00:00.000Z",
    eventStart: "2026-11-28T00:00:00.000Z",
    eventEnd: "2026-11-29T00:00:00.000Z",
    maxParticipants: 200,
    registeredCount: 173,
    registrationFee: 0,
    currency: "IDR",
    tags: ["Indie", "Online", "Kualifikasi"],
    requirements: [
      "Pendaftaran ditutup otomatis saat kuota terpenuhi",
      "Peserta wajib mengikuti briefing teknis sebelum babak pertama",
    ],
  },
  {
    slug: "hackathon-karya-digital-2026",
    title: "Hackathon Karya Digital 2026",
    summary:
      "Hackathon 36 jam di Bandung dengan tema inklusi digital dan pendampingan mentor.",
    description:
      "Hackathon Karya Digital 2026 mengajak tim-tim kecil membangun prototipe produk yang menjawab tantangan inklusi digital. Panitia menyediakan mentor pendamping, sesi review tengah jalan, dan ruang kerja bersama selama 36 jam. Hasil karya dipresentasikan di hadapan juri dari industri dan akademi.",
    category: "developer",
    organizer: "Karya Digital Foundation",
    location: "Bandung",
    isOnline: false,
    registrationStart: "2026-11-05T00:00:00.000Z",
    registrationEnd: "2026-12-12T00:00:00.000Z",
    eventStart: "2026-12-19T00:00:00.000Z",
    eventEnd: "2026-12-20T00:00:00.000Z",
    maxParticipants: 120,
    registeredCount: 88,
    registrationFee: 0,
    currency: "IDR",
    tags: ["Hackathon", "Inklusi", "Tim"],
    requirements: [
      "Tim berisi 2–4 orang dengan salah satu anggota berusia minimal 17 tahun",
      "Prototipe wajib menggunakan teknologi open source",
      "Kode sumber dikumpulkan maksimal 1 jam setelah presentasi",
    ],
    featured: true,
  },
  {
    slug: "game-jam-48-jam-legacy",
    title: "Game Jam 48 Jam: Legacy",
    summary:
      "Game jam online 48 jam dengan tema Legacy dan kategori pemula serta profesional.",
    description:
      "Game Jam 48 Jam: Legacy menantang peserta membuat game yang dapat dimainkan dalam waktu 48 jam. Tema diumumkan saat pembukaan dan peserta dapat memilih kategori pemula atau profesional. Penilaian menitikberatkan pada originalitas, gameplay, dan kelengkapan dokumentasi.",
    category: "developer",
    organizer: "Game Jam Indonesia",
    location: "Online",
    isOnline: true,
    registrationStart: "2026-11-15T00:00:00.000Z",
    registrationEnd: "2026-12-14T00:00:00.000Z",
    eventStart: "2026-12-19T00:00:00.000Z",
    eventEnd: "2026-12-21T00:00:00.000Z",
    maxParticipants: 150,
    registeredCount: 132,
    registrationFee: 50000,
    currency: "IDR",
    tags: ["Game Jam", "48 Jam", "Online"],
    requirements: [
      "Game wajib dapat dijalankan melalui browser atau build yang dibagikan panitia",
      "Seluruh aset dibuat selama masa acara",
      "Sertakan catatan pengembangan singkat",
    ],
    featured: true,
  },
  {
    slug: "ui-ux-challenge-product-reset",
    title: "UI/UX Challenge: Product Reset",
    summary:
      "Tantangan desain produk berbasis studi kasus nyata dengan prototype interaktif.",
    description:
      "UI/UX Challenge: Product Reset memberikan studi kasus produk nyata yang perlu didesain ulang dalam bentuk prototype interaktif. Peserta mengirimkan research ringkas, user flow, dan prototype. Penjuri menilai kejelasan proses, konsistensi sistem desain, dan hasil akhir.",
    category: "developer",
    organizer: "Design Assembly",
    location: "Online",
    isOnline: true,
    registrationStart: "2026-11-20T00:00:00.000Z",
    registrationEnd: "2027-01-05T00:00:00.000Z",
    eventStart: "2027-01-16T00:00:00.000Z",
    eventEnd: "2027-01-17T00:00:00.000Z",
    maxParticipants: 100,
    registeredCount: 47,
    registrationFee: 75000,
    currency: "IDR",
    tags: ["UI/UX", "Desain", "Prototype"],
    requirements: [
      "Prototype interaktif wajib dapat dibuka tanpa instalasi khusus",
      "Sertakan minimal tiga artefact research",
      "Peserta bekerja secara individu",
    ],
  },
  {
    slug: "open-web-build-sprint",
    title: "Open Web Build Sprint",
    summary:
      "Sprint pengembangan web open source dengan fokus pada aksesibilitas dan performa.",
    description:
      "Open Web Build Sprint berlangsung selama lima hari dan mengajak pengembang menyempurnakan proyek open source pilihan panitia. Fokus penilaian ada pada aksesibilitas, performa, dan kualitas dokumentasi. Sesi berlangsung online dengan pendampingan mentor.",
    category: "developer",
    organizer: "Open Web Community",
    location: "Online",
    isOnline: true,
    registrationStart: "2026-09-01T00:00:00.000Z",
    registrationEnd: "2026-11-15T00:00:00.000Z",
    eventStart: "2026-11-25T00:00:00.000Z",
    eventEnd: "2026-11-29T00:00:00.000Z",
    maxParticipants: 300,
    registeredCount: 256,
    registrationFee: 0,
    currency: "IDR",
    tags: ["Web", "Open Source", "Aksesibilitas"],
    requirements: [
      "Peserta memiliki akun GitHub aktif",
      "Kontribusi dikirimkan melalui pull request sebelum batas waktu",
    ],
  },
  {
    slug: "badminton-open-circuit-yogyakarta",
    title: "Badminton Open Circuit Yogyakarta",
    summary:
      "Circuit badminton terbuka untuk kategori tunggal dan ganda dengan sistem knockout.",
    description:
      "Badminton Open Circuit Yogyakarta membuka kelas tunggal putra, tunggal putri, ganda putra, dan ganda campuran. Pertandingan menggunakan sistem knockout dengan pertandingan penyisihan untuk menentukan unggulan. Jadwal lengkap dibagikan setelah konfirmasi pendaftaran.",
    category: "fisik",
    organizer: "Yogya Badminton Circuit",
    location: "Yogyakarta",
    isOnline: false,
    registrationStart: "2026-11-01T00:00:00.000Z",
    registrationEnd: "2026-12-08T00:00:00.000Z",
    eventStart: "2026-12-19T00:00:00.000Z",
    eventEnd: "2026-12-20T00:00:00.000Z",
    maxParticipants: 64,
    registeredCount: 51,
    registrationFee: 100000,
    currency: "IDR",
    tags: ["Badminton", "Tunggal", "Ganda"],
    requirements: [
      "Peserta membawa raket dan sepatu olahraga sendiri",
      "Konfirmasi kelas minimal 3 hari sebelum pertandingan",
      "Peserta wajib hadir 30 menit sebelum jadwal",
    ],
    featured: true,
  },
  {
    slug: "tour-de-kota-bandung-2027",
    title: "Tour de Kota Bandung 2027",
    summary:
      "Balap sepeda perkotaan dengan kelas menengah dan terbuka untuk peserta amatir.",
    description:
      "Tour de Kota Bandung 2027 menyajikan rute perkotaan dengan kelas menengah untuk peserta amatir maupun semi-profesional. Rute dan titik start diumumkan melalui briefing teknis. Peserta wajib menggunakan helm dan kendaraan yang layak jalan.",
    category: "fisik",
    organizer: "Bandung Cycling Union",
    location: "Bandung",
    isOnline: false,
    registrationStart: "2026-12-05T00:00:00.000Z",
    registrationEnd: "2027-01-20T00:00:00.000Z",
    eventStart: "2027-02-07T00:00:00.000Z",
    eventEnd: "2027-02-07T00:00:00.000Z",
    maxParticipants: 250,
    registeredCount: 63,
    registrationFee: 175000,
    currency: "IDR",
    tags: ["Sepeda", "Balap", "Perkotaan"],
    requirements: [
      "Wajib menggunakan helm dan perlengkapan keselamatan",
      "Peserta mengikuti briefing teknis sehari sebelum acara",
      "Usia minimal 17 tahun",
    ],
  },
  {
    slug: "jakarta-10k-night-run",
    title: "Jakarta 10K Night Run",
    summary:
      "Lari malam 10 km di jantung kota dengan kategori individu dan tim",
    description:
      "Jakarta 10K Night Run adalah event lari malam dengan rute 10 km melalui area perkotaan. Peserta dapat memilih kategori individu atau tim estafet. Perlengkapan pendukung dan titik air station disiapkan sepanjang rute.",
    category: "fisik",
    organizer: "Urban Run Jakarta",
    location: "Jakarta Pusat",
    isOnline: false,
    registrationStart: "2026-10-20T00:00:00.000Z",
    registrationEnd: "2026-11-30T00:00:00.000Z",
    eventStart: "2026-12-13T00:00:00.000Z",
    eventEnd: "2026-12-13T00:00:00.000Z",
    maxParticipants: 500,
    registeredCount: 412,
    registrationFee: 125000,
    currency: "IDR",
    tags: ["Lari", "10K", "Malam"],
    requirements: [
      "Peserta wajib mengikuti pemanasan yang disiapkan panitia",
      "Bib diambil maksimal 1 jam sebelum start",
      "Kategori tim terdiri dari 4 pelari",
    ],
    featured: true,
  },
  {
    slug: "atletik-nasional-sprint-series",
    title: "Atletik Nasional Sprint Series",
    summary:
      "Seri sprint nasional untuk jarak 100 m dan 200 m di Surabaya.",
    description:
      "Atletik Nasional Sprint Series mengumpulkan pelari sprint dari berbagai klub untuk nomor 100 m dan 200 m. Setiap peserta dapat mengikuti maksimal dua nomor. Hasil pertandingan menjadi bagian dari ranking nasional musim ini.",
    category: "fisik",
    organizer: "Surabaya Athletics Club",
    location: "Surabaya",
    isOnline: false,
    registrationStart: "2026-09-15T00:00:00.000Z",
    registrationEnd: "2026-10-31T00:00:00.000Z",
    eventStart: "2026-11-14T00:00:00.000Z",
    eventEnd: "2026-11-15T00:00:00.000Z",
    maxParticipants: 120,
    registeredCount: 118,
    registrationFee: 90000,
    currency: "IDR",
    tags: ["Atletik", "Sprint", "Nasional"],
    requirements: [
      "Peserta terdaftar pada klub atau komunitas atletik",
      "Maksimal dua nomor per peserta",
      "Wajib melapor ke area call room sesuai jadwal",
    ],
  },
];

export const PHASE_LABEL: Record<CompetitionPhase, string> = {
  open: "Pendaftaran dibuka",
  upcoming: "Segera dibuka",
  closed: "Pendaftaran ditutup",
  ongoing: "Berlangsung",
  finished: "Selesai",
};

export function getPhase(
  competition: Competition,
  referenceDate = CATALOG_REFERENCE_DATE,
): CompetitionPhase {
  const now = Date.parse(referenceDate);

  if (Date.parse(competition.eventEnd) < now) return "finished";
  if (Date.parse(competition.eventStart) <= now) return "ongoing";
  if (Date.parse(competition.registrationEnd) < now) return "closed";
  if (Date.parse(competition.registrationStart) <= now) return "open";
  return "upcoming";
}

export function getAllCompetitions() {
  return competitions;
}

export function getFeaturedCompetitions(limit = 6) {
  return competitions.filter((competition) => competition.featured).slice(0, limit);
}

export function getCompetitionBySlug(slug: string) {
  return competitions.find((competition) => competition.slug === slug);
}

export function getCompetitionsByCategory(category: string) {
  return competitions.filter((competition) => competition.category === category);
}

export function getRelatedCompetitions(slug: string, limit = 2) {
  const current = getCompetitionBySlug(slug);
  if (!current) return [];

  return competitions
    .filter(
      (competition) =>
        competition.category === current.category && competition.slug !== slug,
    )
    .slice(0, limit);
}

export function countCompetitionsByCategory(category: string) {
  return getCompetitionsByCategory(category).length;
}

export function getTotalRegistered() {
  return competitions.reduce((total, competition) => total + competition.registeredCount, 0);
}

export function getTotalQuota() {
  return competitions.reduce(
    (total, competition) => total + (competition.maxParticipants ?? 0),
    0,
  );
}

export function getOpenCompetitions(referenceDate = CATALOG_REFERENCE_DATE) {
  return competitions.filter(
    (competition) => getPhase(competition, referenceDate) === "open",
  );
}

export function getUpcomingDeadlines(
  limit = 5,
  referenceDate = CATALOG_REFERENCE_DATE,
) {
  return [...competitions]
    .filter((competition) => {
      const phase = getPhase(competition, referenceDate);
      return phase === "open" || phase === "upcoming";
    })
    .sort(
      (a, b) => Date.parse(a.registrationEnd) - Date.parse(b.registrationEnd),
    )
    .slice(0, limit);
}

export function getNextDeadline(referenceDate = CATALOG_REFERENCE_DATE) {
  return getUpcomingDeadlines(1, referenceDate)[0];
}

export function getOpenCount(referenceDate = CATALOG_REFERENCE_DATE) {
  return getOpenCompetitions(referenceDate).length;
}

export function filterCompetitions({
  q = "",
  category = "all",
  status = "all",
}: {
  q?: string;
  category?: string;
  status?: string;
}) {
  const needle = q.trim().toLocaleLowerCase("id-ID");
  const validCategory = ["game", "developer", "fisik"].includes(category);
  const validStatus = ["open", "upcoming", "closed", "ongoing", "finished"].includes(
    status,
  );

  return competitions.filter((competition) => {
    if (validCategory && competition.category !== category) return false;
    if (validStatus && getPhase(competition) !== status) return false;
    if (!needle) return true;

    const haystack = [
      competition.title,
      competition.summary,
      competition.organizer,
      competition.location,
      ...competition.tags,
    ]
      .join(" ")
      .toLocaleLowerCase("id-ID");

    return haystack.includes(needle);
  });
}

export function describeCatalogCount(count: number) {
  return `${formatCount(count)} kompetisi`;
}

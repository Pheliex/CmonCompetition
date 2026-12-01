export const siteConfig = {
  name: "Cmon Competition!",
  // Nilai statis agar footer dapat diprerender bersama Cache Components.
  copyrightYear: 2026,
  description:
    "Platform terpusat untuk menemukan, mempublikasikan, dan mendaftar perlombaan.",
  nav: [
    { label: "Beranda", href: "/" },
    { label: "Kompetisi", href: "/competitions" },
    { label: "Game", href: "/categories/game" },
    { label: "Developer", href: "/categories/developer" },
    { label: "Fisik", href: "/categories/fisik" },
    { label: "Tentang", href: "/tentang" },
  ],
  school: {
    name: "SMK Telekomunikasi Tunas Harapan",
    foundation: "Yayasan Tunas Harapan Semarang",
    address:
      "Jl. Umbul Senjoyo I No. 3, Bener, Tengaran, Kabupaten Semarang 50775",
    website: "https://www.tunasharapan.info",
    logo: "/logo-smk-tunas-harapan.png",
  },
  team: [
    { name: "Felix Sutikno", className: "XI C", role: "Ketua & Front-end Developer" },
    { name: "Roiyan Felix", className: "XI C", role: "UI/UX Designer" },
    { name: "Abraham", className: "XI C", role: "Content & Data Researcher" },
    { name: "M. Rizal", className: "XI C", role: "Quality Assurance & Dokumentasi" },
  ],
} as const;

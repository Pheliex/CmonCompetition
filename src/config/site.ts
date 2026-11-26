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
  ],
} as const;

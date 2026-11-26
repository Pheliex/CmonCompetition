import type { CategorySlug } from "@/types";

/** Konten presentasi per kategori. Palet/visual tetap sama untuk ketiganya. */
export const CATEGORY_CONTENT: Record<
  CategorySlug,
  {
    tagline: string;
    description: string;
    highlights: string[];
  }
> = {
  game: {
    tagline: "Bertanding di level berikutnya.",
    description:
      "Turnamen e-sports, kompetisi PC dan mobile, hingga speedrun. Temukan lawan tanding dan buktikan konsistensi Anda di arena digital.",
    highlights: [
      "Turnamen e-sports tim dan individu",
      "Turnamen game PC dan mobile",
      "Speedrun dengan kategori dan aturan jelas",
    ],
  },
  developer: {
    tagline: "Bangun sesuatu yang berarti.",
    description:
      "Hackathon, game jam, dan kompetisi pengembangan web, mobile, serta UI/UX. Uji ide Anda bersama tim lintas disiplin.",
    highlights: [
      "Hackathon dan game jam dengan tenggat nyata",
      "Kompetisi web dan mobile development",
      "Tantangan UI/UX berbasis studi kasus",
    ],
  },
  fisik: {
    tagline: "Gerak, usaha, dan garis finish.",
    description:
      "Badminton, balap sepeda, lari, atletik, dan cabang olahraga lainnya. Temukan lomba yang sesuai dengan ritme latihan Anda.",
    highlights: [
      "Kompetisi badminton dan olahraga raket",
      "Balap sepeda dan event lari perkotaan",
      "Atletik dan cabang olahraga fisik lainnya",
    ],
  },
};

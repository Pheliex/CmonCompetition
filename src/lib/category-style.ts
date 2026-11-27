import type { CategorySlug } from "@/types";

/**
 * Aksen visual per kategori. Lime tetap menjadi warna utama brand;
 * mint dan amber hanya dipakai sebagai pembeda artwork.
 */
export const CATEGORY_STYLE: Record<
  CategorySlug,
  {
    text: string;
    bg: string;
    border: string;
    glow: string;
    soft: string;
  }
> = {
  game: {
    text: "text-lime",
    bg: "bg-lime",
    border: "border-lime/40",
    glow: "bg-lime/25",
    soft: "bg-lime/10",
  },
  developer: {
    text: "text-mint",
    bg: "bg-mint",
    border: "border-mint/40",
    glow: "bg-mint/25",
    soft: "bg-mint/10",
  },
  fisik: {
    text: "text-amber",
    bg: "bg-amber",
    border: "border-amber/40",
    glow: "bg-amber/25",
    soft: "bg-amber/10",
  },
};

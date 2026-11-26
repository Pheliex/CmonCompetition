import type { Metadata } from "next";
import { CategoryLanding } from "@/components/features/competitions/category-landing";

export const metadata: Metadata = {
  title: "Kompetisi Fisik",
  description:
    "Badminton, balap sepeda, lari, atletik, dan olahraga lainnya di Cmon Competition!.",
};

export default function FisikCategoryPage() {
  return <CategoryLanding category="fisik" />;
}

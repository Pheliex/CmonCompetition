import type { Metadata } from "next";
import { CategoryLanding } from "@/components/features/competitions/category-landing";

export const metadata: Metadata = {
  title: "Kompetisi Game",
  description:
    "E-sports, turnamen game PC dan mobile, serta speedrun di Cmon Competition!.",
};

export default function GameCategoryPage() {
  return <CategoryLanding category="game" />;
}

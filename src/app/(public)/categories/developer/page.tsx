import type { Metadata } from "next";
import { CategoryLanding } from "@/components/features/competitions/category-landing";

export const metadata: Metadata = {
  title: "Kompetisi Developer",
  description:
    "Hackathon, game jam, kompetisi web/mobile, dan UI/UX di Cmon Competition!.",
};

export default function DeveloperCategoryPage() {
  return <CategoryLanding category="developer" />;
}

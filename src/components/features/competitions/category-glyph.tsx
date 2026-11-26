import type { ReactNode } from "react";
import type { CategorySlug } from "@/types";

const paths: Record<CategorySlug, ReactNode> = {
  game: (
    <>
      <rect x="2.5" y="7" width="19" height="10" rx="4" />
      <path d="M7 10v4M5 12h4M15.5 11.5h.01M18 13.5h.01" />
    </>
  ),
  developer: (
    <>
      <path d="m8 7-5 5 5 5M16 7l5 5-5 5M14 5l-4 14" />
    </>
  ),
  fisik: (
    <>
      <circle cx="12" cy="6.5" r="2.5" />
      <path d="M12 9v6M12 15l-4 5M12 15l4 5M5 5.5 8 7M19 5.5 16 7" />
    </>
  ),
};

export function CategoryGlyph({
  category,
  className,
}: {
  category: CategorySlug;
  className?: string;
}) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      {paths[category]}
    </svg>
  );
}

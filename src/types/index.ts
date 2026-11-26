import type { CATEGORIES, ROLES } from "@/lib/constants";

export type Role = (typeof ROLES)[keyof typeof ROLES];
export type CategorySlug = (typeof CATEGORIES)[number]["slug"];

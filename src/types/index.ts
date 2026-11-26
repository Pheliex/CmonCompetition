import type { CATEGORIES, ROLES } from "@/lib/constants";

export type Role = (typeof ROLES)[keyof typeof ROLES];
export type CategorySlug = (typeof CATEGORIES)[number]["slug"];

export type CompetitionPhase =
  | "open"
  | "upcoming"
  | "closed"
  | "ongoing"
  | "finished";

export type Competition = {
  slug: string;
  title: string;
  summary: string;
  description: string;
  category: CategorySlug;
  organizer: string;
  location: string;
  isOnline: boolean;
  registrationStart: string;
  registrationEnd: string;
  eventStart: string;
  eventEnd: string;
  maxParticipants: number | null;
  registeredCount: number;
  registrationFee: number;
  currency: "IDR";
  tags: string[];
  requirements: string[];
  featured?: boolean;
};

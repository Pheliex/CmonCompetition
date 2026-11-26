/** Enum/konstanta domain. Warna & tipografi berada di globals.css (@theme). */
export const ROLES = {
  participant: "participant",
  organizer: "organizer",
  admin: "admin",
} as const;

export const CATEGORIES = [
  {
    slug: "game",
    label: "Game",
    description: "E-sports, turnamen game PC/mobile, dan speedrun.",
  },
  {
    slug: "developer",
    label: "Developer",
    description: "Hackathon, game jam, kompetisi web/mobile, dan UI/UX.",
  },
  {
    slug: "fisik",
    label: "Fisik",
    description: "Badminton, balap sepeda, lari, atletik, dan olahraga lainnya.",
  },
] as const;

/** Status publikasi kompetisi. Status pendaftaran ditunda sampai Keputusan D1 dikonfirmasi. */
export const COMPETITION_STATUS = {
  draft: "draft",
  published: "published",
} as const;

import type { ThemeMeta, ThemeId } from "../types/lesson";

export const THEMES: Record<ThemeId, ThemeMeta> = {
  people_culture: {
    id: "people_culture",
    title: "People and Culture",
    titleBm: "Masyarakat dan Budaya",
    color: "#2563EB", // Blue 600
    badgeBg: "bg-blue-50 text-blue-700 border-blue-200",
    badgeBorder: "border-blue-300",
    badgeText: "text-blue-700",
    iconName: "Users",
  },
  science_tech: {
    id: "science_tech",
    title: "Science and Technology",
    titleBm: "Sains dan Teknologi",
    color: "#059669", // Emerald 600
    badgeBg: "bg-emerald-50 text-emerald-700 border-emerald-200",
    badgeBorder: "border-emerald-300",
    badgeText: "text-emerald-700",
    iconName: "Cpu",
  },
  health_env: {
    id: "health_env",
    title: "Health and Environment",
    titleBm: "Kesihatan dan Alam Sekitar",
    color: "#D97706", // Amber 600
    badgeBg: "bg-amber-50 text-amber-800 border-amber-200",
    badgeBorder: "border-amber-300",
    badgeText: "text-amber-800",
    iconName: "HeartPulse",
  },
  consumerism_finance: {
    id: "consumerism_finance",
    title: "Consumerism and Financial Awareness",
    titleBm: "Kepenggunaan dan Kesedaran Kewangan",
    color: "#7C3AED", // Violet 600
    badgeBg: "bg-purple-50 text-purple-700 border-purple-200",
    badgeBorder: "border-purple-300",
    badgeText: "text-purple-700",
    iconName: "Wallet",
  },
};

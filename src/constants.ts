export const BRAND_NAME = "Smart Growth";
export const BRAND_TAGLINE = "Data-driven experiments for product growth";

export const NAV_ITEMS = [
  { label: "Dashboard", href: "#dashboard", icon: "House" },
  { label: "Experiments", href: "#experiments", icon: "Flask" },
  { label: "Analytics", href: "#analytics", icon: "ChartLine" },
  { label: "Design System", href: "#design-system", icon: "SquaresFour" },
  { label: "Settings", href: "#settings", icon: "Gear" },
] as const;

export const STATUS_LABELS: Record<string, string> = {
  ideation: "Ideation",
  testing: "Testing",
  scaling: "Scaling",
  winner: "Winner",
  archived: "Archived",
};

export const IMPACT_LABELS: Record<string, string> = {
  high: "High Impact",
  medium: "Medium Impact",
  low: "Low Impact",
};

import type { LucideIcon } from "lucide-react";
import { LayoutDashboard, ListOrdered, BarChart3, Trophy, Settings } from "lucide-react";

export type NavItem = {
  label: string;
  href: string;
  icon: LucideIcon;
};

export const NAV_ITEMS: NavItem[] = [
  { label: "Dashboard", href: "/", icon: LayoutDashboard },
  { label: "Matches", href: "/matches", icon: ListOrdered },
  { label: "Statistics", href: "/statistics", icon: BarChart3 },
  { label: "Tournaments", href: "/tournaments", icon: Trophy },
  { label: "Settings", href: "/settings", icon: Settings },
];

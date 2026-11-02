// navigation.ts
import { SITE_LINKS } from "@/components/shared/config/links";

export type NavItemConfig = {
  key: "home" | "projects" | "howIWork" | "resume";
  href: string;
  external?: boolean;
};

export const navigation: NavItemConfig[] = [
  { key: "home", href: "/home" },
  { key: "projects", href: "/projects" },
  { key: "howIWork", href: "/how-i-work" }, // ajuste para a rota real
  { key: "resume", href: SITE_LINKS.resume, external: true },
];

"use client";

import Link from "next/link";
import { navigation } from "../config/navigation";
import { SITE_LINKS } from "../config/links";
import { useLanguage } from "@/lib/i18n/LanguageContext";
import { translations } from "@/lib/i18n/translations";
import { TemporaryLogo } from "./Logo/TemporaryLogo";

export function Header1() {
  const { language } = useLanguage();
  const t = translations[language].shared.header;

  return (
    <header className="w-full flex justify-between">
      <TemporaryLogo />

      <nav aria-label={t.accessibility.mainNavigation}>
        <ul className="flex gap-4">
          {navigation.map((item) => (
            <li key={item.href}>
              {item.external ? (
                <a href={item.href} target="_blank" rel="noopener noreferrer">
                  {t.navigation[item.key]}
                </a>
              ) : (
                <Link href={item.href}>{t.navigation[item.key]}</Link>
              )}
            </li>
          ))}
        </ul>
      </nav>

      <a href={SITE_LINKS.contact} target="_blank" rel="noopener noreferrer">
        {t.navigation.letsChat}
      </a>
    </header>
  );
}

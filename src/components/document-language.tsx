"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

import { defaultLocale, getLocaleFromPathname } from "@/i18n/config";

export function DocumentLanguage() {
  const pathname = usePathname();

  useEffect(() => {
    document.documentElement.lang = getLocaleFromPathname(pathname) ?? defaultLocale;
  }, [pathname]);

  return null;
}

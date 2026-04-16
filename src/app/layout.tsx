import type { ReactNode } from "react";

import { DocumentLanguage } from "@/components/document-language";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { getRequestLocale } from "@/i18n/server";
import { defaultMetadata } from "@/lib/metadata";

import "./globals.css";

export const metadata = defaultMetadata;

export default async function RootLayout({ children }: { children: ReactNode }) {
  const locale = await getRequestLocale();

  return (
    <html lang={locale}>
      <body>
        <DocumentLanguage />
        <SiteHeader />
        {children}
        <SiteFooter />
      </body>
    </html>
  );
}

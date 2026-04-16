import type { NextRequest } from "next/server";
import { NextResponse } from "next/server";

import { defaultLocale, getLocaleFromPathname, getPreferredLocale, localizePath } from "@/i18n/config";
import { updateSession } from "@/lib/supabase/middleware";

export async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const redirectToLocale = (localePath: string) => {
    const nextUrl = request.nextUrl.clone();
    nextUrl.pathname = localePath;
    return NextResponse.redirect(nextUrl);
  };

  if (pathname === "/") {
    const locale = getPreferredLocale(request.headers.get("accept-language"));
    return redirectToLocale(localizePath(locale, "/"));
  }

  const locale = getLocaleFromPathname(pathname);

  if (!locale && !pathname.startsWith("/api")) {
    return redirectToLocale(localizePath(defaultLocale, pathname));
  }

  return updateSession(request, locale ?? defaultLocale, pathname);
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)"],
};

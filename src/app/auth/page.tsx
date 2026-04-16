import { getRequestLocale } from "@/i18n/server";
import { buildMetadata } from "@/lib/metadata";
import { AuthPageContent } from "@/views/auth-page-content";

export const metadata = buildMetadata({
  title: "Sign in",
  description: "Create a private account with a passwordless magic link.",
  path: "/auth",
});

export default async function AuthPage() {
  const locale = await getRequestLocale();

  return <AuthPageContent locale={locale} />;
}

import { isLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import { buildMetadata } from "@/lib/metadata";
import { AuthPageContent } from "@/views/auth-page-content";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;

  if (!isLocale(locale)) {
    return buildMetadata({
      title: "Sign in",
      description: "Create a private account with a magic link.",
    });
  }

  const copy = getDictionary(locale);

  return buildMetadata({
    title: copy.auth.title,
    description: copy.auth.description,
    path: `/${locale}/auth`,
    locale,
  });
}

export default async function LocalizedAuthPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;

  return <AuthPageContent locale={isLocale(locale) ? locale : "en"} />;
}

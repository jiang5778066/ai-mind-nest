import { isLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import { buildMetadata } from "@/lib/metadata";
import { BlogPageContent } from "@/views/blog-page-content";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;

  if (!isLocale(locale)) {
    return buildMetadata({
      title: "Blog",
      description: "Editorial content for guided reflection.",
    });
  }

  const copy = getDictionary(locale);

  return buildMetadata({
    title: copy.nav.blog,
    description: copy.blog.pageDescription,
    path: `/${locale}/blog`,
    locale,
  });
}

export default async function LocalizedBlogPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;

  return <BlogPageContent locale={isLocale(locale) ? locale : "en"} />;
}

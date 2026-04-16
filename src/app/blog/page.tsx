import { getRequestLocale } from "@/i18n/server";
import { buildMetadata } from "@/lib/metadata";
import { BlogPageContent } from "@/views/blog-page-content";

export const metadata = buildMetadata({
  title: "Blog",
  description:
    "Editorial content for night anxiety, breakup recovery, and emotional reflection.",
  path: "/blog",
});

export default async function BlogPage() {
  const locale = await getRequestLocale();

  return <BlogPageContent locale={locale} />;
}

import { isLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import { getBlogPost } from "@/lib/content";
import { buildMetadata } from "@/lib/metadata";
import { generateStaticParams } from "@/app/blog/[slug]/page";
import { BlogDetailPageContent } from "@/views/blog-detail-page-content";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;

  if (!isLocale(locale)) {
    return buildMetadata({
      title: "Article not found",
      description: "The requested article could not be found.",
    });
  }

  const post = getBlogPost(slug, locale);
  const copy = getDictionary(locale);

  if (!post) {
    return buildMetadata({
      title: copy.blog.notFoundTitle,
      description: copy.blog.notFoundDescription,
      path: `/${locale}/blog/${slug}`,
      locale,
    });
  }

  return buildMetadata({
    title: post.title,
    description: post.description,
    path: `/${locale}/blog/${post.slug}`,
    locale,
  });
}

export { generateStaticParams };

export default async function LocalizedBlogDetailPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;

  return <BlogDetailPageContent slug={slug} locale={isLocale(locale) ? locale : "en"} />;
}

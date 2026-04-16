import { getRequestLocale } from "@/i18n/server";
import { blogPosts, getBlogPost } from "@/lib/content";
import { buildMetadata } from "@/lib/metadata";
import { BlogDetailPageContent } from "@/views/blog-detail-page-content";

export function generateStaticParams() {
  return blogPosts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getBlogPost(slug);

  if (!post) {
    return buildMetadata({
      title: "Article not found",
      description: "The requested article could not be found.",
    });
  }

  return buildMetadata({
    title: post.title,
    description: post.description,
    path: `/blog/${post.slug}`,
  });
}

export default async function BlogDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const locale = await getRequestLocale();
  const { slug } = await params;

  return <BlogDetailPageContent slug={slug} locale={locale} />;
}

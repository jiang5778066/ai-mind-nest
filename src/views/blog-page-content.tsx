import { BlogCard } from "@/components/blog-card";
import { Container, SectionTitle } from "@/components/ui";
import { AppLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import { getBlogPosts } from "@/lib/content";

export async function BlogPageContent({ locale }: { locale: AppLocale }) {
  const copy = getDictionary(locale);
  const blogPosts = getBlogPosts(locale);

  return (
    <main className="marketing-main pb-24 pt-12">
      <Container>
        <SectionTitle
          environment="marketing"
          eyebrow={copy.blog.pageEyebrow}
          title={copy.blog.pageTitle}
          description={copy.blog.pageDescription}
          scale="hero"
        />
        <div className="mt-12 grid gap-6 lg:grid-cols-[1.18fr_0.82fr_0.82fr]">
          {blogPosts.map((post, index) => (
            <BlogCard key={post.slug} post={post} locale={locale} featured={index === 0} />
          ))}
        </div>
      </Container>
    </main>
  );
}

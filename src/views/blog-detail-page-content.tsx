import { notFound } from "next/navigation";

import { ActionLink, Container, Pill, SurfacePanel } from "@/components/ui";
import { AppLocale, localizePath } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import { getBlogPost } from "@/lib/content";

export async function BlogDetailPageContent({
  slug,
  locale,
}: {
  slug: string;
  locale: AppLocale;
}) {
  const copy = getDictionary(locale);
  const post = getBlogPost(slug, locale) ?? getBlogPost(slug);

  if (!post) {
    notFound();
  }

  return (
    <main className="marketing-main pb-24 pt-12">
      <Container size="narrow">
        <div className="flex flex-wrap items-center gap-3">
          <Pill environment="marketing" tone="accent">
            {post.category}
          </Pill>
          <Pill environment="marketing" tone="status">
            {post.readTime}
          </Pill>
        </div>
        <article className="mt-6">
          <h1 className="max-w-4xl font-display text-[3.4rem] leading-[0.92] text-[var(--marketing-ink)] sm:text-[5rem]">
            {post.title}
          </h1>
          <p className="mt-5 text-[11px] font-semibold uppercase tracking-[0.2em] text-[var(--marketing-muted)]">
            {post.publishedAt}
          </p>

          <SurfacePanel environment="marketing" tone="soft" className="mt-10">
            <p className="text-lg leading-8 text-[var(--marketing-ink)]">{post.description}</p>
          </SurfacePanel>

          <div className="editorial-copy mt-12 text-[1.03rem] leading-8 text-[var(--marketing-soft)]">
            {post.body.map((paragraph, index) => (
              <p
                key={paragraph}
                className={index === 0 ? "text-[1.14rem] leading-9 text-[var(--marketing-ink)]" : ""}
              >
                {paragraph}
              </p>
            ))}
          </div>

          <div className="mt-12 border-t border-[var(--marketing-line)] pt-8">
            <ActionLink href={localizePath(locale, "/app")} environment="marketing">
              {copy.blog.detailCta}
            </ActionLink>
          </div>
        </article>
      </Container>
    </main>
  );
}

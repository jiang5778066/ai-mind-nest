import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { clsx } from "clsx";

import { AppLocale, localizePath } from "@/i18n/config";
import { BlogPost } from "@/lib/types";

export function BlogCard({
  post,
  locale = "en",
  featured = false,
}: {
  post: BlogPost;
  locale?: AppLocale;
  featured?: boolean;
}) {
  return (
    <Link
      href={localizePath(locale, `/blog/${post.slug}`)}
      className={clsx(
        "group relative flex h-full flex-col overflow-hidden border p-6 transition-transform hover:-translate-y-1 sm:p-8",
        featured
          ? "min-h-[26rem] rounded-[16px] border-[rgba(224,187,124,0.22)] bg-[linear-gradient(180deg,rgba(54,38,51,0.58),rgba(19,16,14,0.94))]"
          : "rounded-[14px] border-[var(--marketing-line)] bg-[rgba(255,255,255,0.03)]",
      )}
    >
      <div className="absolute inset-x-0 top-0 h-px bg-[linear-gradient(90deg,transparent,rgba(224,187,124,0.75),transparent)] opacity-70" />
      <div className="flex flex-wrap items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.2em] text-[var(--marketing-muted)]">
        <span>{post.category}</span>
        <span className="h-1 w-1 rounded-full bg-[var(--marketing-line-strong)]" />
        <span>{post.readTime}</span>
      </div>
      <h3
        className={clsx(
          "mt-6 max-w-2xl font-display text-[2.15rem] leading-[0.98] text-[var(--marketing-ink)]",
          featured ? "sm:text-[3.4rem]" : "sm:text-[2.55rem]",
        )}
      >
        {post.title}
      </h3>
      <p
        className={clsx(
          "mt-5 max-w-2xl text-sm leading-7 text-[var(--marketing-soft)] sm:text-[0.98rem]",
          featured && "max-w-xl text-base",
        )}
      >
        {post.description}
      </p>
      <div className="mt-auto pt-10 text-sm font-semibold text-[var(--marketing-accent-strong)]">
        <span className="inline-flex items-center gap-2 border-b border-[rgba(224,187,124,0.35)] pb-1">
          Read article
          <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
        </span>
      </div>
    </Link>
  );
}

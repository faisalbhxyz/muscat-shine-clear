"use client";

import Link from "next/link";
import { CtaBand } from "@/components/CtaBand";
import { PageHero } from "@/components/PageHero";
import { useLocaleContext } from "@/components/LocaleProvider";
import { formatBlogDate } from "@/lib/blog";
import { getLocalizedBlogPosts } from "@/lib/i18n/blog";
import { portfolioThumb } from "@/lib/portfolio";

export function BlogContent() {
  const { dict, path, locale } = useLocaleContext();
  const p = dict.pages.blog;
  const posts = getLocalizedBlogPosts(locale);

  return (
    <>
      <PageHero
        eyebrow={p.eyebrow}
        title={p.title}
        lead={p.lead}
        align="center"
        crumbs={[{ href: "/blog", label: dict.nav.blog }]}
      />

      <section className="section">
        <div className="container">
          <div className="blog-grid">
            {posts.map((post) => (
              <article key={post.slug} className="blog-card">
                <Link
                  href={path(`/blog/${post.slug}`)}
                  className="blog-card-media"
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={portfolioThumb(post.image)}
                    alt={post.imageAlt}
                    loading="lazy"
                    decoding="async"
                  />
                </Link>
                <div className="blog-card-body">
                  <p className="blog-meta">
                    <time dateTime={post.publishedAt}>
                      {formatBlogDate(post.publishedAt, locale)}
                    </time>
                    <span aria-hidden>·</span>
                    <span>
                      {post.readingMinutes} {p.minRead}
                    </span>
                  </p>
                  <h2>
                    <Link href={path(`/blog/${post.slug}`)}>{post.title}</Link>
                  </h2>
                  <p>{post.description}</p>
                  <Link
                    href={path(`/blog/${post.slug}`)}
                    className="blog-card-link"
                  >
                    {p.readArticle}
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}

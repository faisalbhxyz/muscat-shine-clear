"use client";

import Link from "next/link";
import { CtaBand } from "@/components/CtaBand";
import { PageHero } from "@/components/PageHero";
import { PhoneIcon, WhatsAppIcon } from "@/components/Icons";
import { useLocaleContext } from "@/components/LocaleProvider";
import type { BlogPost } from "@/lib/blog";
import { formatBlogDate } from "@/lib/blog";
import { getLocalizedBlogPosts } from "@/lib/i18n/blog";
import { getLocalizedService } from "@/lib/i18n/services";
import { siteConfig } from "@/lib/site";

export function BlogPostContent({ post }: { post: BlogPost }) {
  const { dict, path, locale } = useLocaleContext();
  const p = dict.pages.blog;
  const related = post.relatedServiceSlug
    ? getLocalizedService(post.relatedServiceSlug, locale)
    : undefined;
  const more = getLocalizedBlogPosts(locale)
    .filter((item) => item.slug !== post.slug)
    .slice(0, 3);

  return (
    <>
      <PageHero
        eyebrow={p.eyebrow}
        title={post.title}
        lead={post.description}
        align="center"
        crumbs={[
          { href: "/blog", label: dict.nav.blog },
          { href: `/blog/${post.slug}`, label: post.title },
        ]}
      />

      <article className="section">
        <div className="container blog-post">
          <p className="blog-meta blog-meta-lg blog-meta-center">
            <span>
              {p.publishedOn}{" "}
              <time dateTime={post.publishedAt}>
                {formatBlogDate(post.publishedAt, locale)}
              </time>
            </span>
            <span aria-hidden>·</span>
            <span>
              {post.readingMinutes} {p.minRead}
            </span>
          </p>

          <div className="blog-post-hero">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={post.image}
              alt={post.imageAlt}
              loading="eager"
              fetchPriority="high"
              decoding="async"
            />
          </div>

          <div className="blog-post-body prose-block">
            {post.sections.map((section, index) => (
              <section key={section.heading ?? index} className="blog-section">
                {section.heading ? <h2>{section.heading}</h2> : null}
                {section.paragraphs.map((paragraph) => (
                  <p key={paragraph.slice(0, 48)}>{paragraph}</p>
                ))}
                {section.bullets?.length ? (
                  <ul>
                    {section.bullets.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                ) : null}
              </section>
            ))}
          </div>

          <div className="blog-post-cta">
            <div className="hero-ctas">
              <a className="btn btn-primary" href={siteConfig.phoneHref}>
                <PhoneIcon /> {siteConfig.phone}
              </a>
              <a
                className="btn btn-whatsapp"
                href={siteConfig.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
              >
                <WhatsAppIcon /> {dict.common.bookOnWhatsapp}
              </a>
            </div>
            {related ? (
              <p className="blog-related">
                {p.relatedService}:{" "}
                <Link href={path(`/services/${related.slug}`)}>
                  {related.title}
                </Link>
                {" — "}
                <Link href={path("/appointment")}>{p.bookCta}</Link>
              </p>
            ) : null}
          </div>

          {more.length ? (
            <aside className="blog-more">
              <h2>{p.moreArticles}</h2>
              <ul className="blog-more-list">
                {more.map((item) => (
                  <li key={item.slug}>
                    <Link href={path(`/blog/${item.slug}`)}>{item.title}</Link>
                    <span className="blog-meta">
                      {formatBlogDate(item.publishedAt, locale)}
                    </span>
                  </li>
                ))}
              </ul>
            </aside>
          ) : null}
        </div>
      </article>

      <CtaBand />
    </>
  );
}

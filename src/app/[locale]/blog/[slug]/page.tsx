import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { BlogPostContent } from "./BlogPostContent";
import { blogPosts } from "@/lib/blog";
import { isLocale, locales, type Locale } from "@/lib/i18n/config";
import { getLocalizedBlogPost } from "@/lib/i18n/blog";
import { blogPostMetadata, buildBlogPostJsonLd } from "@/lib/seo";

type Props = { params: Promise<{ locale: string; slug: string }> };

export function generateStaticParams() {
  return locales.flatMap((locale) =>
    blogPosts.map((post) => ({ locale, slug: post.slug })),
  );
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale: raw, slug } = await params;
  const locale = (isLocale(raw) ? raw : "en") as Locale;
  const post = getLocalizedBlogPost(slug, locale);
  if (!post) return {};

  return blogPostMetadata(post, locale);
}

export default async function BlogPostPage({ params }: Props) {
  const { locale: raw, slug } = await params;
  if (!isLocale(raw)) notFound();
  const locale = raw;
  const post = getLocalizedBlogPost(slug, locale);
  if (!post) notFound();

  const jsonLd = buildBlogPostJsonLd(post, locale);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <BlogPostContent post={post} />
    </>
  );
}

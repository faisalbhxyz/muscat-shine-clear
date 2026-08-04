import type { Metadata } from "next";
import { BlogContent } from "./BlogContent";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import { isLocale, type Locale } from "@/lib/i18n/config";
import { getLocalizedBlogPosts } from "@/lib/i18n/blog";
import { localePath } from "@/lib/i18n/path";
import { buildBlogIndexJsonLd, pageMetadata } from "@/lib/seo";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale: raw } = await params;
  const locale = (isLocale(raw) ? raw : "en") as Locale;
  const dict = getDictionary(locale);
  return pageMetadata({
    title: dict.pages.blog.metaTitle,
    description: dict.pages.blog.metaDesc,
    path: localePath(locale, "/blog"),
    unlocalizedPath: "/blog",
  });
}

export default async function BlogPage({ params }: Props) {
  const { locale: raw } = await params;
  const locale = (isLocale(raw) ? raw : "en") as Locale;
  const dict = getDictionary(locale);
  const posts = getLocalizedBlogPosts(locale);
  const jsonLd = buildBlogIndexJsonLd(posts, locale, {
    title: dict.pages.blog.metaTitle,
    description: dict.pages.blog.metaDesc,
  });

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <BlogContent />
    </>
  );
}

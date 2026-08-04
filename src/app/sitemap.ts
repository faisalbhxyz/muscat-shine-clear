import type { MetadataRoute } from "next";
import { blogPosts } from "@/lib/blog";
import { locales } from "@/lib/i18n/config";
import { localePath } from "@/lib/i18n/path";
import { services } from "@/lib/services";
import { siteConfig } from "@/lib/site";

function absoluteUrl(path: string) {
  if (path.startsWith("http")) return path;
  return `${siteConfig.url}${path.startsWith("/") ? path : `/${path}`}`;
}

function sitemapLanguageAlternates(path: string) {
  return Object.fromEntries(
    locales.map((locale) => [locale, absoluteUrl(localePath(locale, path))]),
  ) as Record<string, string>;
}

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();

  const staticPages = [
    { path: "/", priority: 1, changeFrequency: "weekly" as const },
    { path: "/about", priority: 0.8, changeFrequency: "monthly" as const },
    { path: "/services", priority: 0.9, changeFrequency: "weekly" as const },
    { path: "/blog", priority: 0.85, changeFrequency: "weekly" as const },
    { path: "/appointment", priority: 0.9, changeFrequency: "monthly" as const },
    { path: "/contact", priority: 0.8, changeFrequency: "monthly" as const },
    { path: "/faqs", priority: 0.7, changeFrequency: "monthly" as const },
  ];

  const entries: MetadataRoute.Sitemap = [];

  for (const locale of locales) {
    for (const page of staticPages) {
      entries.push({
        url: absoluteUrl(localePath(locale, page.path)),
        lastModified,
        changeFrequency: page.changeFrequency,
        priority: page.priority,
        alternates: {
          languages: sitemapLanguageAlternates(page.path),
        },
      });
    }

    for (const service of services) {
      const path = `/services/${service.slug}`;
      entries.push({
        url: absoluteUrl(localePath(locale, path)),
        lastModified,
        changeFrequency: "monthly",
        priority: 0.8,
        images: [absoluteUrl(service.image)],
        alternates: {
          languages: sitemapLanguageAlternates(path),
        },
      });
    }

    for (const post of blogPosts) {
      const path = `/blog/${post.slug}`;
      entries.push({
        url: absoluteUrl(localePath(locale, path)),
        lastModified: new Date(post.publishedAt),
        changeFrequency: "monthly",
        priority: 0.75,
        images: [absoluteUrl(post.image)],
        alternates: {
          languages: sitemapLanguageAlternates(path),
        },
      });
    }
  }

  return entries;
}

import { blogPosts } from "@/lib/blog";
import { locales } from "@/lib/i18n/config";
import { localePath } from "@/lib/i18n/path";
import { services } from "@/lib/services";
import { siteConfig } from "@/lib/site";

function absoluteUrl(path: string) {
  if (path.startsWith("http")) return path;
  return `${siteConfig.url}${path.startsWith("/") ? path : `/${path}`}`;
}

function escapeXml(value: string) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&apos;");
}

type SitemapPage = {
  path: string;
  priority: number;
  changeFrequency: "weekly" | "monthly";
  lastModified?: Date;
  image?: string;
};

const staticPages: SitemapPage[] = [
  { path: "/", priority: 1, changeFrequency: "weekly" },
  { path: "/about", priority: 0.8, changeFrequency: "monthly" },
  { path: "/services", priority: 0.9, changeFrequency: "weekly" },
  { path: "/blog", priority: 0.85, changeFrequency: "weekly" },
  { path: "/appointment", priority: 0.9, changeFrequency: "monthly" },
  { path: "/contact", priority: 0.8, changeFrequency: "monthly" },
  { path: "/faqs", priority: 0.7, changeFrequency: "monthly" },
];

export function getSitemapPages(): SitemapPage[] {
  const pages: SitemapPage[] = [...staticPages];

  for (const service of services) {
    pages.push({
      path: `/services/${service.slug}`,
      priority: 0.8,
      changeFrequency: "monthly",
      image: service.image,
    });
  }

  for (const post of blogPosts) {
    pages.push({
      path: `/blog/${post.slug}`,
      priority: 0.75,
      changeFrequency: "monthly",
      lastModified: new Date(post.publishedAt),
      image: post.image,
    });
  }

  return pages;
}

/** Build a Google-compatible urlset (static-asset friendly for Cloudflare). */
export function buildSitemapXml(now = new Date()): string {
  const pages = getSitemapPages();
  const chunks: string[] = [
    `<?xml version="1.0" encoding="UTF-8"?>`,
    `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">`,
  ];

  for (const page of pages) {
    for (const locale of locales) {
      const loc = absoluteUrl(localePath(locale, page.path));
      const lastmod = (page.lastModified ?? now).toISOString();
      chunks.push("<url>");
      chunks.push(`<loc>${escapeXml(loc)}</loc>`);
      for (const alt of locales) {
        chunks.push(
          `<xhtml:link rel="alternate" hreflang="${alt}" href="${escapeXml(absoluteUrl(localePath(alt, page.path)))}" />`,
        );
      }
      chunks.push(
        `<xhtml:link rel="alternate" hreflang="x-default" href="${escapeXml(absoluteUrl(localePath("en", page.path)))}" />`,
      );
      if (page.image) {
        chunks.push("<image:image>");
        chunks.push(`<image:loc>${escapeXml(absoluteUrl(page.image))}</image:loc>`);
        chunks.push("</image:image>");
      }
      chunks.push(`<lastmod>${lastmod}</lastmod>`);
      chunks.push(`<changefreq>${page.changeFrequency}</changefreq>`);
      chunks.push(`<priority>${page.priority}</priority>`);
      chunks.push("</url>");
    }
  }

  chunks.push("</urlset>");
  return `${chunks.join("\n")}\n`;
}

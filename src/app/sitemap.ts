import type { MetadataRoute } from "next";
import { locales } from "@/lib/i18n/config";
import { localePath } from "@/lib/i18n/path";
import { services } from "@/lib/services";
import { siteConfig } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();

  const staticPages = [
    { path: "/", priority: 1, changeFrequency: "weekly" as const },
    { path: "/about", priority: 0.8, changeFrequency: "monthly" as const },
    { path: "/services", priority: 0.9, changeFrequency: "weekly" as const },
    { path: "/appointment", priority: 0.9, changeFrequency: "monthly" as const },
    { path: "/contact", priority: 0.8, changeFrequency: "monthly" as const },
    { path: "/faqs", priority: 0.7, changeFrequency: "monthly" as const },
  ];

  const entries: MetadataRoute.Sitemap = [];

  for (const locale of locales) {
    for (const page of staticPages) {
      entries.push({
        url: `${siteConfig.url}${localePath(locale, page.path)}`,
        lastModified,
        changeFrequency: page.changeFrequency,
        priority: page.priority,
      });
    }

    for (const service of services) {
      entries.push({
        url: `${siteConfig.url}${localePath(locale, `/services/${service.slug}`)}`,
        lastModified,
        changeFrequency: "monthly",
        priority: 0.8,
        images: [service.image],
      });
    }
  }

  return entries;
}

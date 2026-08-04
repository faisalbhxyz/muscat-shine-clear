import type { Metadata } from "next";
import type { BlogPost } from "@/lib/blog";
import { siteConfig, serviceAreas } from "@/lib/site";
import { services } from "@/lib/services";
import { faqs } from "@/lib/content";
import { locales, type Locale } from "@/lib/i18n/config";
import { localePath } from "@/lib/i18n/path";

const defaultDescription =
  "Muscat Shine Clear has served Muscat since 2016 with professional villa, apartment, office, sofa, carpet, floor, curtain, outdoor, and pest control cleaning services across Oman.";

export const defaultMetadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: `${siteConfig.name} | Professional Cleaning Services in Muscat, Oman`,
    template: `%s | ${siteConfig.name}`,
  },
  description: defaultDescription,
  keywords: [
    "cleaning services Muscat",
    "deep cleaning Oman",
    "villa cleaning Muscat",
    "sofa shampooing Muscat",
    "carpet cleaning Oman",
    "steam cleaning Muscat",
    "office cleaning Muscat",
    "Muscat Shine Clear",
  ],
  authors: [{ name: siteConfig.name, url: siteConfig.url }],
  creator: siteConfig.name,
  publisher: siteConfig.name,
  category: "Cleaning Services",
  applicationName: siteConfig.name,
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  openGraph: {
    type: "website",
    locale: "en_OM",
    url: siteConfig.url,
    siteName: siteConfig.name,
    title: `${siteConfig.name} | Cleaning Services in Muscat`,
    description: defaultDescription,
  },
  twitter: {
    card: "summary_large_image",
    title: `${siteConfig.name} | Cleaning Services in Muscat`,
    description: defaultDescription,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  alternates: {
    canonical: "/",
  },
  icons: {
    icon: [{ url: "/favicon.png", type: "image/png" }],
    apple: "/apple-touch-icon.png",
    shortcut: "/favicon.png",
  },
};

function absoluteUrl(path: string) {
  if (path.startsWith("http")) return path;
  return `${siteConfig.url}${path.startsWith("/") ? path : `/${path}`}`;
}

/** hreflang map for a locale-agnostic path like `/blog` or `/blog/slug`. */
export function languageAlternates(path = "/"): Metadata["alternates"] {
  const languages: Record<string, string> = {
    "x-default": absoluteUrl(localePath("en", path)),
  };
  for (const locale of locales) {
    languages[locale] = absoluteUrl(localePath(locale, path));
  }
  return { languages };
}

function countWords(post: BlogPost) {
  const text = [
    post.title,
    post.description,
    ...post.sections.flatMap((section) => [
      section.heading ?? "",
      ...section.paragraphs,
      ...(section.bullets ?? []),
    ]),
  ].join(" ");

  return text
    .trim()
    .split(/\s+/)
    .filter(Boolean).length;
}

function articleBody(post: BlogPost) {
  return post.sections
    .flatMap((section) => {
      const parts = [...section.paragraphs];
      if (section.heading) parts.unshift(section.heading);
      if (section.bullets?.length) parts.push(section.bullets.join(" "));
      return parts;
    })
    .join("\n\n");
}

export function buildOrganizationJsonLd() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": `${siteConfig.url}/#website`,
        url: siteConfig.url,
        name: siteConfig.name,
        description: defaultDescription,
        inLanguage: "en-OM",
        publisher: { "@id": `${siteConfig.url}/#business` },
        potentialAction: {
          "@type": "SearchAction",
          target: `${siteConfig.url}/services?q={search_term_string}`,
          "query-input": "required name=search_term_string",
        },
      },
      {
        "@type": ["LocalBusiness", "HomeAndConstructionBusiness"],
        "@id": `${siteConfig.url}/#business`,
        name: siteConfig.name,
        alternateName: [siteConfig.shortName, "Muscat Shine Clean"],
        slogan: siteConfig.tagline,
        image: `${siteConfig.url}/logo.png`,
        logo: `${siteConfig.url}/logo.png`,
        foundingDate: String(siteConfig.foundedYear),
        telephone: siteConfig.phone,
        email: siteConfig.email,
        url: siteConfig.url,
        description: defaultDescription,
        priceRange: "$$",
        knowsAbout: [
          "Villa deep cleaning Muscat",
          "Apartment cleaning Oman",
          "Sofa shampooing Muscat",
          "Carpet cleaning Muscat",
          "Floor polishing Muscat",
          "Office cleaning Muscat",
          "Curtain steam cleaning",
          "Pest control Muscat",
          "Move-in move-out cleaning",
        ],
        address: {
          "@type": "PostalAddress",
          addressLocality: "Muscat",
          addressRegion: "Muscat",
          addressCountry: "OM",
        },
        geo: {
          "@type": "GeoCoordinates",
          latitude: 23.588,
          longitude: 58.3829,
        },
        sameAs: [
          siteConfig.social.facebook,
          siteConfig.social.instagram,
          siteConfig.social.maps,
        ],
        areaServed: serviceAreas.map((area) => ({
          "@type": "Place",
          name: area,
        })),
        aggregateRating: {
          "@type": "AggregateRating",
          ratingValue: siteConfig.rating,
          reviewCount: siteConfig.reviewCount,
          bestRating: "5",
          worstRating: "1",
        },
        openingHoursSpecification: [
          {
            "@type": "OpeningHoursSpecification",
            dayOfWeek: [
              "Monday",
              "Tuesday",
              "Wednesday",
              "Thursday",
              "Friday",
              "Saturday",
              "Sunday",
            ],
            opens: "00:00",
            closes: "23:59",
          },
        ],
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: "Cleaning Services",
          itemListElement: services.map((service, index) => ({
            "@type": "Offer",
            position: index + 1,
            itemOffered: {
              "@type": "Service",
              name: service.title,
              description: service.description,
              url: `${siteConfig.url}/en/services/${service.slug}`,
              provider: { "@id": `${siteConfig.url}/#business` },
              areaServed: {
                "@type": "City",
                name: "Muscat",
              },
            },
          })),
        },
        contactPoint: {
          "@type": "ContactPoint",
          telephone: siteConfig.phone,
          contactType: "customer service",
          areaServed: "OM",
          availableLanguage: ["English", "Arabic"],
        },
      },
      {
        "@type": "FAQPage",
        "@id": `${siteConfig.url}/faqs#faq`,
        mainEntity: faqs.map((faq) => ({
          "@type": "Question",
          name: faq.question,
          acceptedAnswer: {
            "@type": "Answer",
            text: faq.answer,
          },
        })),
      },
    ],
  };
}

export function buildServiceJsonLd(slug: string) {
  const service = services.find((item) => item.slug === slug);
  if (!service) return null;

  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: service.title,
    description: service.longDescription,
    url: `${siteConfig.url}/services/${service.slug}`,
    image: service.image,
    provider: {
      "@type": "LocalBusiness",
      name: siteConfig.name,
      telephone: siteConfig.phone,
      url: siteConfig.url,
    },
    areaServed: {
      "@type": "City",
      name: "Muscat",
    },
  };
}

export function buildBlogPostJsonLd(post: BlogPost, locale: Locale) {
  const path = localePath(locale, `/blog/${post.slug}`);
  const pageUrl = absoluteUrl(path);
  const imageUrl = absoluteUrl(post.image);
  const relatedService = post.relatedServiceSlug
    ? services.find((service) => service.slug === post.relatedServiceSlug)
    : undefined;
  const homeLabel = locale === "ar" ? "الرئيسية" : "Home";
  const blogLabel = locale === "ar" ? "المدونة" : "Blog";

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BlogPosting",
        "@id": `${pageUrl}#article`,
        headline: post.title,
        name: post.title,
        description: post.description,
        articleBody: articleBody(post),
        image: [
          {
            "@type": "ImageObject",
            url: imageUrl,
            caption: post.imageAlt,
          },
        ],
        datePublished: `${post.publishedAt}T08:00:00+04:00`,
        dateModified: `${post.publishedAt}T08:00:00+04:00`,
        timeRequired: `PT${post.readingMinutes}M`,
        wordCount: countWords(post),
        keywords: post.keywords.join(", "),
        articleSection: "Cleaning Guides",
        inLanguage: locale === "ar" ? "ar-OM" : "en-OM",
        isAccessibleForFree: true,
        url: pageUrl,
        mainEntityOfPage: {
          "@type": "WebPage",
          "@id": pageUrl,
        },
        isPartOf: {
          "@type": "Blog",
          "@id": absoluteUrl(localePath(locale, "/blog")),
          name: `${siteConfig.name} Blog`,
        },
        author: {
          "@type": "Organization",
          "@id": `${siteConfig.url}/#business`,
          name: siteConfig.name,
          url: siteConfig.url,
        },
        publisher: {
          "@type": "Organization",
          "@id": `${siteConfig.url}/#business`,
          name: siteConfig.name,
          logo: {
            "@type": "ImageObject",
            url: `${siteConfig.url}/logo.png`,
          },
        },
        about: relatedService
          ? {
              "@type": "Service",
              name: relatedService.title,
              url: absoluteUrl(
                localePath(locale, `/services/${relatedService.slug}`),
              ),
            }
          : {
              "@type": "Thing",
              name: "Professional cleaning services in Muscat",
            },
        speakable: {
          "@type": "SpeakableSpecification",
          cssSelector: [".page-hero h1", ".page-hero-lead"],
        },
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${pageUrl}#breadcrumb`,
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: homeLabel,
            item: absoluteUrl(localePath(locale, "/")),
          },
          {
            "@type": "ListItem",
            position: 2,
            name: blogLabel,
            item: absoluteUrl(localePath(locale, "/blog")),
          },
          {
            "@type": "ListItem",
            position: 3,
            name: post.title,
            item: pageUrl,
          },
        ],
      },
    ],
  };
}

export function buildBlogIndexJsonLd(
  posts: BlogPost[],
  locale: Locale,
  copy: { title: string; description: string },
) {
  const path = localePath(locale, "/blog");
  const pageUrl = absoluteUrl(path);

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CollectionPage",
        "@id": pageUrl,
        name: copy.title,
        description: copy.description,
        url: pageUrl,
        inLanguage: locale === "ar" ? "ar-OM" : "en-OM",
        isPartOf: { "@id": `${siteConfig.url}/#website` },
        about: {
          "@type": "Thing",
          name: "Cleaning guides for Muscat homes and businesses",
        },
        mainEntity: {
          "@type": "ItemList",
          numberOfItems: posts.length,
          itemListElement: posts.map((post, index) => ({
            "@type": "ListItem",
            position: index + 1,
            url: absoluteUrl(localePath(locale, `/blog/${post.slug}`)),
            name: post.title,
          })),
        },
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${pageUrl}#breadcrumb`,
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: locale === "ar" ? "الرئيسية" : "Home",
            item: absoluteUrl(localePath(locale, "/")),
          },
          {
            "@type": "ListItem",
            position: 2,
            name: locale === "ar" ? "المدونة" : "Blog",
            item: pageUrl,
          },
        ],
      },
    ],
  };
}

export function pageMetadata({
  title,
  description,
  path,
  unlocalizedPath,
}: {
  title: string;
  description: string;
  path: string;
  /** Locale-agnostic path for hreflang, e.g. `/blog` or `/services/slug`. */
  unlocalizedPath?: string;
}): Metadata {
  const hreflangPath =
    unlocalizedPath ?? (path.replace(/^\/(en|ar)/, "") || "/");

  return {
    title,
    description,
    alternates: {
      canonical: path,
      ...languageAlternates(hreflangPath),
    },
    openGraph: {
      title: `${title} | ${siteConfig.name}`,
      description,
      url: absoluteUrl(path),
    },
  };
}

export function blogPostMetadata(post: BlogPost, locale: Locale): Metadata {
  const path = localePath(locale, `/blog/${post.slug}`);
  const pageUrl = absoluteUrl(path);
  const title = post.title;
  const description = post.description;

  return {
    title,
    description,
    keywords: post.keywords,
    authors: [{ name: siteConfig.name, url: siteConfig.url }],
    category: "Cleaning Guides",
    alternates: {
      canonical: path,
      ...languageAlternates(`/blog/${post.slug}`),
    },
    openGraph: {
      type: "article",
      title: `${title} | ${siteConfig.name}`,
      description,
      url: pageUrl,
      siteName: siteConfig.name,
      locale: locale === "ar" ? "ar_OM" : "en_OM",
      publishedTime: `${post.publishedAt}T08:00:00+04:00`,
      modifiedTime: `${post.publishedAt}T08:00:00+04:00`,
      authors: [siteConfig.name],
      section: "Cleaning Guides",
      tags: post.keywords,
      images: [
        {
          url: post.image,
          alt: post.imageAlt,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: `${title} | ${siteConfig.name}`,
      description,
      images: [post.image],
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-image-preview": "large",
        "max-snippet": -1,
        "max-video-preview": -1,
      },
    },
  };
}

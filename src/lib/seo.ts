import type { Metadata } from "next";
import { siteConfig, serviceAreas } from "@/lib/site";
import { services } from "@/lib/services";
import { faqs } from "@/lib/content";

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

export function buildBlogPostJsonLd(
  post: {
    slug: string;
    title: string;
    description: string;
    publishedAt: string;
    image: string;
  },
  locale: string,
) {
  const path = `/${locale}/blog/${post.slug}`;
  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.description,
    image: [`${siteConfig.url}${post.image}`],
    datePublished: post.publishedAt,
    dateModified: post.publishedAt,
    author: {
      "@type": "Organization",
      name: siteConfig.name,
      url: siteConfig.url,
    },
    publisher: {
      "@type": "Organization",
      name: siteConfig.name,
      logo: {
        "@type": "ImageObject",
        url: `${siteConfig.url}/logo.png`,
      },
    },
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": `${siteConfig.url}${path}`,
    },
    inLanguage: locale === "ar" ? "ar-OM" : "en-OM",
  };
}

export function pageMetadata({
  title,
  description,
  path,
}: {
  title: string;
  description: string;
  path: string;
}): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      title: `${title} | ${siteConfig.name}`,
      description,
      url: `${siteConfig.url}${path}`,
    },
  };
}

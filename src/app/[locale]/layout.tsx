import type { Metadata, Viewport } from "next";
import { Noto_Sans_Arabic, Bricolage_Grotesque, Outfit } from "next/font/google";
import { notFound } from "next/navigation";
import { FloatingContact } from "@/components/FloatingContact";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { LocaleProvider } from "@/components/LocaleProvider";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import {
  getDirection,
  isLocale,
  localeHtmlLang,
  locales,
  type Locale,
} from "@/lib/i18n/config";
import { buildOrganizationJsonLd } from "@/lib/seo";
import { portfolio } from "@/lib/portfolio";
import { siteConfig } from "@/lib/site";
import { DeferredStyles } from "@/components/DeferredStyles";
import "../globals.css";

const outfit = Outfit({
  variable: "--font-body",
  subsets: ["latin"],
  display: "swap",
  preload: true,
  adjustFontFallback: true,
});

const bricolage = Bricolage_Grotesque({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["700"],
  display: "swap",
  preload: true,
  adjustFontFallback: true,
});

const notoArabic = Noto_Sans_Arabic({
  variable: "--font-arabic",
  subsets: ["arabic"],
  display: "swap",
  weight: ["400", "700"],
  preload: false,
  adjustFontFallback: true,
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale: raw } = await params;
  const locale = (isLocale(raw) ? raw : "en") as Locale;
  const dict = getDictionary(locale);

  return {
    metadataBase: new URL(siteConfig.url),
    title: {
      default:
        locale === "ar"
          ? `Muscat Shine Clear | خدمات تنظيف احترافية في مسقط، عُمان`
          : `Muscat Shine Clear | Professional Cleaning Services in Muscat, Oman`,
      template: `%s | Muscat Shine Clear`,
    },
    description:
      locale === "ar"
        ? "تقدم Muscat Shine Clear منذ ٢٠١٦ خدمات تنظيف احترافية للفلل والشقق والمكاتب والكنب والسجاد والأرضيات والستائر والمناطق الخارجية ومكافحة الآفات في مسقط."
        : dict.pages.services.metaDesc,
    alternates: {
      languages: {
        en: `${siteConfig.url}/en`,
        ar: `${siteConfig.url}/ar`,
        "x-default": `${siteConfig.url}/en`,
      },
    },
    openGraph: {
      locale: locale === "ar" ? "ar_OM" : "en_OM",
    },
  };
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale: raw } = await params;
  if (!isLocale(raw)) notFound();
  const locale = raw;
  const dict = getDictionary(locale);
  const dir = getDirection(locale);
  const jsonLd = buildOrganizationJsonLd();

  const fontClasses = [
    outfit.variable,
    bricolage.variable,
    locale === "ar" ? notoArabic.variable : "",
    "h-full",
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <html lang={localeHtmlLang[locale]} dir={dir} className={fontClasses}>
      <head>
        <link
          rel="preload"
          as="image"
          href={portfolio.hero}
          type="image/webp"
          fetchPriority="high"
        />
        <DeferredStyles />
      </head>
      <body className={`min-h-full antialiased${locale === "ar" ? " is-rtl" : ""}`}>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <LocaleProvider locale={locale} dict={dict}>
          <Header />
          <main>{children}</main>
          <Footer />
          <FloatingContact />
        </LocaleProvider>
      </body>
    </html>
  );
}

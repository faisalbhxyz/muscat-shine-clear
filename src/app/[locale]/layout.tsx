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
  display: "optional",
  preload: false,
  adjustFontFallback: true,
});

const bricolage = Bricolage_Grotesque({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["700"],
  display: "optional",
  preload: false,
  adjustFontFallback: true,
});

const notoArabic = Noto_Sans_Arabic({
  variable: "--font-arabic",
  subsets: ["arabic"],
  display: "optional",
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
        {/* First bytes: start LCP image before CSS/fonts compete */}
        <link
          rel="preload"
          as="image"
          href={portfolio.heroLcp}
          type="image/webp"
          fetchPriority="high"
        />
        {/* Critical hero CSS so LCP image can paint before the main stylesheet */}
        <style
          dangerouslySetInnerHTML={{
            __html:
              ".site-header{position:fixed;inset-inline:0;top:0;z-index:50}.site-main{padding-top:calc(var(--header-h,4.25rem) + var(--safe-top,0px))}.hero-cinematic{position:relative;display:flex;align-items:flex-end;margin-top:calc(-1 * (var(--header-h,4.25rem) + var(--safe-top,0px)));min-height:100svh;padding:calc(var(--header-h,4.25rem) + var(--safe-top,0px)) 0 2.75rem;overflow:clip;background:#04035a}.hero-media{position:absolute;inset:0;z-index:0}.hero-media img,.hero-media picture{width:100%;height:100%;display:block}.hero-media img{object-fit:cover;object-position:72% center}.hero-content{position:relative;z-index:1;padding-block:2.5rem 0}.hero-cinematic .hero-brand{display:flex;flex-direction:column;margin:0 0 1rem;max-width:11ch;font-size:clamp(2.15rem,11vw,5.75rem);font-weight:700;letter-spacing:-.035em;line-height:.94;color:#fff}.hero-brand-accent{color:#00ddfd}.hero-cinematic .hero-lead{margin:0 0 1.35rem;max-width:34ch;color:rgba(255,255,255,.92)}.hero-cinematic .hero-ctas{display:flex;flex-direction:column;gap:.75rem}",
          }}
        />
        <DeferredStyles />
      </head>
      <body className={`min-h-full antialiased${locale === "ar" ? " is-rtl" : ""}`}>
        {/* Main before header so the LCP <img> is parsed before nav chrome */}
        <LocaleProvider locale={locale} dict={dict}>
          <main className="site-main">{children}</main>
          <Header />
          <Footer />
          <FloatingContact />
        </LocaleProvider>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </body>
    </html>
  );
}

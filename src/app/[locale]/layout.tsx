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
        {/* Responsive LCP preload — desktop gets the sharp asset, mobile the tiny one */}
        <link
          rel="preload"
          as="image"
          type="image/webp"
          imageSrcSet={`${portfolio.heroLcp} 412w, ${portfolio.heroDesktop} 900w`}
          imageSizes="100vw"
          href={portfolio.heroLcp}
          fetchPriority="high"
        />
        {/* Critical hero CSS so LCP image can paint before the main stylesheet */}
        <style
          dangerouslySetInnerHTML={{
            __html: [
              ":root{--header-h:4.25rem;--sticky-h:3.6rem;--navy:#04035a;--accent-bright:#00ddfd;--brand-gradient:linear-gradient(90deg,#0b5fe7 0%,#0099f0 48%,#00ddfd 100%);--whatsapp:#075e54;--whatsapp-dark:#054c44}",
              ".container{width:min(1160px,calc(100% - 1.5rem));margin-inline:auto}",
              ".btn{display:inline-flex;align-items:center;justify-content:center;gap:.55rem;min-height:3rem;padding:.7rem 1.25rem;border:0;border-radius:999px;color:#fff;font-weight:700;text-decoration:none;cursor:pointer}",
              ".btn-primary{background:var(--brand-gradient);box-shadow:0 12px 28px rgba(11,95,231,.28)}",
              ".btn-whatsapp{background:var(--whatsapp);box-shadow:0 12px 28px rgba(37,211,102,.32)}",
              ".hero-cinematic{position:relative;display:flex;align-items:flex-end;min-height:calc(100svh - var(--header-h) - var(--sticky-h));padding:0;overflow:clip;background:var(--navy)}",
              ".hero-media{position:absolute;inset:0;z-index:0}",
              ".hero-media img,.hero-media picture{width:100%;height:100%;display:block}",
              ".hero-media img{object-fit:cover;object-position:72% center}",
              ".hero-content{position:relative;z-index:1;padding-block:2.5rem 2.75rem}",
              ".hero-cinematic .hero-brand{display:flex;flex-direction:column;margin:0 0 1rem;max-width:11ch;font-size:clamp(2.15rem,11vw,5.75rem);font-weight:700;letter-spacing:-.035em;line-height:.94;color:#fff}",
              ".hero-brand-accent{color:var(--accent-bright)}",
              ".hero-cinematic .hero-lead{margin:0 0 1.35rem;max-width:34ch;color:rgba(255,255,255,.92)}",
              ".hero-cinematic .hero-ctas{display:flex;flex-direction:column;gap:.75rem}",
              ".hero-cinematic .hero-ctas .btn{width:100%;max-width:22rem}",
              "@media (min-width:480px){.hero-cinematic .hero-ctas{flex-direction:row;flex-wrap:wrap;align-items:center}.hero-cinematic .hero-ctas .btn{width:auto;flex:1 1 auto;min-width:min(100%,10.5rem);max-width:none}}",
              "@media (min-width:900px){.hero-cinematic{align-items:center;min-height:calc(100svh - var(--header-h))}.hero-content{padding-block:5rem 5.5rem}.hero-cinematic .hero-brand{max-width:9ch;font-size:clamp(2.85rem,9vw,5.75rem);line-height:.92}.hero-cinematic .hero-lead{margin-bottom:1.75rem}.hero-cinematic .hero-ctas .btn{flex:0 1 auto;min-width:0}}",
            ].join(""),
          }}
        />
        <DeferredStyles />
      </head>
      <body className={`min-h-full antialiased${locale === "ar" ? " is-rtl" : ""}`}>
        <LocaleProvider locale={locale} dict={dict}>
          <Header />
          <main className="site-main">{children}</main>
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

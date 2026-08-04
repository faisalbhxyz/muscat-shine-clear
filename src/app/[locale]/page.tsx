import { BrandMarquee } from "@/components/BrandMarquee";
import { Hero } from "@/components/Hero";
import { HomeBelowFold } from "@/components/HomeBelowFold";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import { isLocale, type Locale } from "@/lib/i18n/config";
import dynamic from "next/dynamic";

const AboutPreview = dynamic(() =>
  import("@/components/AboutPreview").then((m) => ({ default: m.AboutPreview })),
);
const ServicesShowcase = dynamic(() =>
  import("@/components/ServicesShowcase").then((m) => ({
    default: m.ServicesShowcase,
  })),
);

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: raw } = await params;
  const locale = (isLocale(raw) ? raw : "en") as Locale;
  const dict = getDictionary(locale);

  return (
    <>
      <Hero dict={dict} locale={locale} />
      <AboutPreview />
      <ServicesShowcase />
      <BrandMarquee />
      <HomeBelowFold />
    </>
  );
}

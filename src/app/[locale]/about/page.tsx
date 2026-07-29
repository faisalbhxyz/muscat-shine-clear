import type { Metadata } from "next";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import { isLocale, type Locale } from "@/lib/i18n/config";
import { localePath } from "@/lib/i18n/path";
import { pageMetadata } from "@/lib/seo";
import AboutPageClient from "./AboutPageClient";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale: raw } = await params;
  const locale = (isLocale(raw) ? raw : "en") as Locale;
  const dict = getDictionary(locale);
  return pageMetadata({
    title: dict.pages.about.metaTitle,
    description: dict.pages.about.metaDesc,
    path: localePath(locale, "/about"),
  });
}

export default function AboutPage() {
  return <AboutPageClient />;
}

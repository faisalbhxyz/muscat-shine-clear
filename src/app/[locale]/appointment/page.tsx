import type { Metadata } from "next";
import { AppointmentContent } from "./AppointmentContent";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import { isLocale, type Locale } from "@/lib/i18n/config";
import { localePath } from "@/lib/i18n/path";
import { pageMetadata } from "@/lib/seo";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale: raw } = await params;
  const locale = (isLocale(raw) ? raw : "en") as Locale;
  const dict = getDictionary(locale);
  return pageMetadata({
    title: dict.pages.appointment.metaTitle,
    description: dict.pages.appointment.metaDesc,
    path: localePath(locale, "/appointment"),
  });
}

export default function AppointmentPage() {
  return <AppointmentContent />;
}

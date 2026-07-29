import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ServiceDetailContent } from "./ServiceDetailContent";
import { isLocale, locales, type Locale } from "@/lib/i18n/config";
import { localePath } from "@/lib/i18n/path";
import { getLocalizedService } from "@/lib/i18n/services";
import { buildServiceJsonLd, pageMetadata } from "@/lib/seo";
import { services } from "@/lib/services";

type Props = { params: Promise<{ locale: string; slug: string }> };

export function generateStaticParams() {
  return locales.flatMap((locale) =>
    services.map((service) => ({ locale, slug: service.slug })),
  );
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale: raw, slug } = await params;
  const locale = (isLocale(raw) ? raw : "en") as Locale;
  const service = getLocalizedService(slug, locale);
  if (!service) return {};

  return pageMetadata({
    title: service.title,
    description: service.longDescription,
    path: localePath(locale, `/services/${service.slug}`),
  });
}

export default async function ServiceDetailPage({ params }: Props) {
  const { locale: raw, slug } = await params;
  if (!isLocale(raw)) notFound();
  const locale = raw;
  const service = getLocalizedService(slug, locale);
  if (!service) notFound();

  const jsonLd = buildServiceJsonLd(service.slug);

  return (
    <>
      {jsonLd ? (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      ) : null}
      <ServiceDetailContent service={service} />
    </>
  );
}

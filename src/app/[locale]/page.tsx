import dynamic from "next/dynamic";
import { BrandMarquee } from "@/components/BrandMarquee";
import { Hero } from "@/components/Hero";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import { isLocale, type Locale } from "@/lib/i18n/config";

const AboutPreview = dynamic(() =>
  import("@/components/AboutPreview").then((m) => ({ default: m.AboutPreview })),
);
const ServicesShowcase = dynamic(() =>
  import("@/components/ServicesShowcase").then((m) => ({
    default: m.ServicesShowcase,
  })),
);
const PurposeGallery = dynamic(() =>
  import("@/components/PurposeGallery").then((m) => ({
    default: m.PurposeGallery,
  })),
);
const FeaturedServices = dynamic(() =>
  import("@/components/FeaturedServices").then((m) => ({
    default: m.FeaturedServices,
  })),
);
const ExcellenceProcess = dynamic(() =>
  import("@/components/ExcellenceProcess").then((m) => ({
    default: m.ExcellenceProcess,
  })),
);
const ProjectReels = dynamic(() =>
  import("@/components/ProjectReels").then((m) => ({ default: m.ProjectReels })),
);
const HowItWorks = dynamic(() =>
  import("@/components/HowItWorks").then((m) => ({ default: m.HowItWorks })),
);
const Testimonials = dynamic(() =>
  import("@/components/Testimonials").then((m) => ({ default: m.Testimonials })),
);
const ServiceAreas = dynamic(() =>
  import("@/components/ServiceAreas").then((m) => ({ default: m.ServiceAreas })),
);
const FAQPreview = dynamic(() =>
  import("@/components/FAQPreview").then((m) => ({ default: m.FAQPreview })),
);
const CtaBand = dynamic(() =>
  import("@/components/CtaBand").then((m) => ({ default: m.CtaBand })),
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
      <PurposeGallery />
      <FeaturedServices />
      <ExcellenceProcess />
      <ProjectReels />
      <HowItWorks />
      <Testimonials />
      <ServiceAreas />
      <FAQPreview />
      <CtaBand />
    </>
  );
}

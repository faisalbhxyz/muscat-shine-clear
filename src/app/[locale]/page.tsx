import { AboutPreview } from "@/components/AboutPreview";
import { BrandMarquee } from "@/components/BrandMarquee";
import { CtaBand } from "@/components/CtaBand";
import { ExcellenceProcess } from "@/components/ExcellenceProcess";
import { FAQPreview } from "@/components/FAQPreview";
import { FeaturedServices } from "@/components/FeaturedServices";
import { Hero } from "@/components/Hero";
import { HowItWorks } from "@/components/HowItWorks";
import { ProjectReels } from "@/components/ProjectReels";
import { PurposeGallery } from "@/components/PurposeGallery";
import { ServiceAreas } from "@/components/ServiceAreas";
import { ServicesShowcase } from "@/components/ServicesShowcase";
import { Testimonials } from "@/components/Testimonials";

export default function HomePage() {
  return (
    <>
      <Hero />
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

import { CtaBand } from "@/components/CtaBand";
import { ExcellenceProcess } from "@/components/ExcellenceProcess";
import { FAQPreview } from "@/components/FAQPreview";
import { FeaturedServices } from "@/components/FeaturedServices";
import { HowItWorks } from "@/components/HowItWorks";
import { ProjectReels } from "@/components/ProjectReels";
import { PurposeGallery } from "@/components/PurposeGallery";
import { ServiceAreas } from "@/components/ServiceAreas";
import { Testimonials } from "@/components/Testimonials";

/** Below-fold homepage blocks — SSR for SEO, content-visibility for paint cost. */
export function HomeBelowFold() {
  return (
    <div className="home-below-fold">
      <PurposeGallery />
      <FeaturedServices />
      <ExcellenceProcess />
      <ProjectReels />
      <HowItWorks />
      <Testimonials />
      <ServiceAreas />
      <FAQPreview />
      <CtaBand />
    </div>
  );
}

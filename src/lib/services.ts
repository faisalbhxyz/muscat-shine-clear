import { portfolio } from "@/lib/portfolio";

export type Service = {
  slug: string;
  title: string;
  shortTitle: string;
  description: string;
  longDescription: string;
  benefits: string[];
  includes: string[];
  image: string;
  imageAlt: string;
};

export const services: Service[] = [
  {
    slug: "villa-apartment-deep-cleaning",
    title: "Villa & Apartment Deep Cleaning",
    shortTitle: "Villa & Apartment",
    description:
      "Every corner of your home — kitchens, bathrooms, bedrooms, and living areas — cleaned with professional equipment and eco-friendly products.",
    longDescription:
      "Our villa and apartment deep cleaning service covers every corner of your home across Muscat. We remove deep dirt, grease, and bacteria using professional equipment and eco-friendly products. Ideal for regular maintenance, special occasions, move-ins, or seasonal deep cleaning.",
    benefits: [
      "Detailed room-by-room cleaning",
      "Eco-friendly, family-safe products",
      "Professional equipment & trained staff",
      "Flexible scheduling across Muscat",
    ],
    includes: [
      "Kitchen deep clean & degreasing",
      "Bathroom sanitization",
      "Bedrooms & living areas",
      "Dusting, mopping & vacuuming",
      "Windows & glass surfaces",
      "Balconies & high-touch points",
    ],
    image: portfolio.villaFloor,
    imageAlt: "Muscat Shine Clear team deep cleaning villa floors with professional equipment",
  },
  {
    slug: "office-restaurant-deep-cleaning",
    title: "Office & Restaurant Deep Cleaning",
    shortTitle: "Office & Restaurant",
    description:
      "Hygienic, professional environments for workplaces and hospitality — floors, workstations, kitchens, washrooms, and high-touch surfaces.",
    longDescription:
      "We provide thorough office and restaurant deep cleaning to maintain a hygienic and professional environment. Our team focuses on floors, workstations, washrooms, kitchens, and high-touch surfaces — perfect for Muscat businesses that value cleanliness, safety, and customer satisfaction.",
    benefits: [
      "Minimal disruption to operations",
      "Hospitality-grade hygiene standards",
      "After-hours & weekend availability",
      "Consistent commercial-quality results",
    ],
    includes: [
      "Floor scrubbing & detailing",
      "Workstation & desk sanitizing",
      "Kitchen & food-prep areas",
      "Washroom deep cleaning",
      "High-touch surface disinfection",
      "Glass & entrance polishing",
    ],
    image: portfolio.office,
    imageAlt: "Commercial office deep cleaning and high-reach maintenance in Muscat",
  },
  {
    slug: "sofa-carpet-mattress-shampooing",
    title: "Sofa, Carpet & Mattress Shampooing",
    shortTitle: "Sofa, Carpet & Mattress",
    description:
      "Professional shampooing that lifts stains, odors, and dust mites — restoring freshness and healthier indoor air.",
    longDescription:
      "Sofas, carpets, and mattresses trap dust, allergens, and odors beyond what you can see. Our professional shampooing and steam cleaning remove contaminants effectively while protecting fabrics, delivering fresh, sanitized furnishings that look and feel renewed.",
    benefits: [
      "Removes deep stains & odors",
      "Reduces allergens & dust mites",
      "Fabric-safe professional methods",
      "Faster drying with modern equipment",
    ],
    includes: [
      "Sofa & upholstery shampooing",
      "Carpet deep extraction",
      "Mattress steam sanitizing",
      "Stain & spot treatment",
      "Odor neutralization",
      "Fabric protection options",
    ],
    image: portfolio.floorVacuum,
    imageAlt: "Professional sofa, carpet and floor cleaning by Muscat Shine Clear in Muscat",
  },
  {
    slug: "floor-scrubbing-polishing",
    title: "Floor Scrubbing & Polishing",
    shortTitle: "Floor Scrubbing & Polishing",
    description:
      "Restore shine to marble, tiles, and hard surfaces — remove tough stains and dullness with advanced machines.",
    longDescription:
      "We specialize in floor scrubbing and polishing for marble, tiles, and hard surfaces. Our advanced machines restore shine while removing tough stains and dullness. Suitable for homes, offices, restaurants, and commercial spaces throughout Muscat.",
    benefits: [
      "Marble, tile & hard-surface care",
      "Machine scrubbing for deeper results",
      "Long-lasting polished finish",
      "Homes & commercial spaces",
    ],
    includes: [
      "Machine floor scrubbing",
      "Marble & tile polishing",
      "Stain & grout treatment",
      "Buffing & shine restoration",
      "Sealing options where needed",
      "Post-clean surface protection tips",
    ],
    image: portfolio.floorPolish,
    imageAlt: "Machine floor scrubbing and polishing by Muscat Shine Clear",
  },
  {
    slug: "outdoor-area-cleaning",
    title: "Outdoor Area Cleaning (Pools & Gardens)",
    shortTitle: "Pools & Gardens",
    description:
      "Pools, patios, gardens, and outdoor living spaces cleaned so your villa exterior matches the interior shine.",
    longDescription:
      "Outdoor areas collect dust, sand, algae, and debris quickly in Oman’s climate. Our outdoor cleaning covers pool surrounds, garden pathways, patios, and exterior surfaces — restoring a fresh, inviting outdoor living space for your home or property.",
    benefits: [
      "Pool surround & patio cleaning",
      "Garden pathway detailing",
      "Sand & dust removal suited to Oman",
      "Villa & compound exteriors",
    ],
    includes: [
      "Pool deck & surround cleaning",
      "Patio & terrace washing",
      "Garden pathway cleaning",
      "Outdoor furniture wipe-down",
      "Entrance & driveway detailing",
      "Exterior glass where accessible",
    ],
    image: portfolio.outdoor,
    imageAlt: "Outdoor and entrance area cleaning service in Muscat",
  },
  {
    slug: "pest-control",
    title: "Pest Control Service",
    shortTitle: "Pest Control",
    description:
      "Safe, effective pest control for homes and businesses — protecting your space with professional treatments.",
    longDescription:
      "Our pest control service helps keep homes and businesses free from common pests. We use careful, professional treatments designed for lasting protection while prioritizing safety for families, pets, and staff across Muscat.",
    benefits: [
      "Targeted professional treatments",
      "Safety-first approach",
      "Homes & commercial properties",
      "Preventive follow-up guidance",
    ],
    includes: [
      "Inspection & assessment",
      "Treatment planning",
      "Indoor pest control",
      "Outdoor perimeter options",
      "Safety briefing for occupants",
      "Prevention recommendations",
    ],
    image: portfolio.equipmentKit,
    imageAlt: "Professional equipment and treatments prepared for Muscat Shine Clear jobs",
  },
  {
    slug: "curtains-steam-cleaning",
    title: "Curtains Steam Cleaning",
    shortTitle: "Curtains Steam Cleaning",
    description:
      "On-site steam cleaning that removes dust, allergens, and pollutants while preserving delicate fabrics.",
    longDescription:
      "Curtains harbor dust, allergens, and pollutants beyond what you can see. Our on-site steam cleaning removes these contaminants effectively while preserving delicate fabrics — delivering fresh, sanitized window treatments that enhance your home’s air quality and appearance.",
    benefits: [
      "On-site steam cleaning",
      "Delicate fabric care",
      "Allergen & dust reduction",
      "Fresher air & brighter rooms",
    ],
    includes: [
      "Curtain steam sanitizing",
      "Dust & allergen removal",
      "Fabric-safe cleaning process",
      "Odor freshening",
      "Optional drape finishing",
      "Care tips after cleaning",
    ],
    image: portfolio.curtains,
    imageAlt: "On-site curtain cleaning by the Muscat Shine Clear team",
  },
];

export function getService(slug: string) {
  return services.find((service) => service.slug === slug);
}

export function servicePath(slug: string) {
  return `/services/${slug}`;
}

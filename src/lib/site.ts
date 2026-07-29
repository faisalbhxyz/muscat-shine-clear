export const siteConfig = {
  name: "Muscat Shine Clear",
  shortName: "Muscat Shine",
  tagline: "Professional Cleaning Services Across Muscat, Oman",
  foundedYear: 2016,
  url: "https://muscatshineclear.com",
  phone: "+968 9895 3174",
  phoneHref: "tel:+96898953174",
  whatsapp: "96898953174",
  whatsappHref:
    "https://wa.me/96898953174?text=Hi%20Muscat%20Shine%20Clear%2C%20I%20would%20like%20to%20book%20a%20cleaning%20service.",
  email: "info@muscatshineclear.com",
  address: "Muscat, Sultanate of Oman",
  rating: "4.9",
  reviewCount: "48",
  hours: {
    days: "Monday – Sunday",
    time: "7:00 AM – 9:00 PM",
    note: "Available 7 days a week",
  },
  social: {
    facebook: "https://www.facebook.com/muscat.shine.clear/",
    instagram: "https://instagram.com/muscatshineclean/",
    maps: "https://share.google/posF0sX3kTCGJLavO",
  },
} as const;

export const navLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About Us" },
  { href: "/services", label: "Services" },
  { href: "/appointment", label: "Appointment" },
  { href: "/faqs", label: "FAQs" },
  { href: "/contact", label: "Contact Us" },
] as const;

export const serviceAreas = [
  "Qurum",
  "Al Khuwair",
  "Azaiba",
  "Al Ghubra",
  "Madinat Qaboos",
  "Al Mawaleh",
  "Seeb",
  "Bausher",
  "Al Khoud",
  "Ruwi",
  "Muttrah",
  "Al Amarat",
  "The Wave",
  "Al Mouj",
  "Airport Heights",
  "Wattayah",
] as const;

import { portfolio } from "@/lib/portfolio";

export type BlogSection = {
  heading?: string;
  paragraphs: string[];
  bullets?: string[];
};

export type BlogPost = {
  slug: string;
  title: string;
  description: string;
  publishedAt: string;
  readingMinutes: number;
  image: string;
  imageAlt: string;
  relatedServiceSlug?: string;
  keywords: string[];
  sections: BlogSection[];
};

export const blogPosts: BlogPost[] = [
  {
    slug: "villa-deep-cleaning-muscat-what-we-actually-do",
    title: "Villa Deep Cleaning in Muscat: What We Actually Do on Job Day",
    description:
      "A real look at villa deep cleaning in Muscat — room by room, from greasy kitchens in Qurum to dusty AC vents in Al Khuwair. Book with a team that has done this since 2016.",
    publishedAt: "2026-05-12",
    readingMinutes: 7,
    image: portfolio.villaFloor,
    imageAlt: "Muscat Shine Clear team deep cleaning villa floors in Muscat",
    relatedServiceSlug: "villa-apartment-deep-cleaning",
    keywords: [
      "villa deep cleaning Muscat",
      "deep cleaning villa Oman",
      "house cleaning Muscat",
      "apartment deep cleaning Muscat",
    ],
    sections: [
      {
        paragraphs: [
          "The first thing we notice when we walk into a Muscat villa is not the floors. It is the air. After a dusty shamal week, or a long summer with the AC running nonstop, homes in Qurum, Madinat Qaboos, and Al Mawaleh hold a fine film you cannot wipe with a quick mop.",
          "We have been doing villa deep cleaning across Muscat since 2016. This is what a real job day looks like — not a brochure list, but the order our supervisors actually follow.",
        ],
      },
      {
        heading: "We start where dirt hides, not where it shows",
        paragraphs: [
          "Most homeowners expect us to begin with the living room. We usually begin with the kitchen and bathrooms. Grease, soap scum, and bathroom humidity spread faster than visible dust, especially in coastal areas like Azaiba and The Wave.",
          "In kitchens we degrease cabinet faces, extractors, splashbacks, and the gap behind the fridge. In bathrooms we sanitize wet zones, polish fixtures, and clear drains that slow down after sand and hair build-up.",
        ],
      },
      {
        heading: "Room-by-room deep clean — what “deep” means here",
        paragraphs: [
          "Deep cleaning in Muscat is not the same as a weekly maid service. Dust settles on ceiling fans, curtain rails, skirting, AC vents, and wardrobe tops. If you only clean eye-level surfaces, the house looks fine for two days, then feels dusty again.",
        ],
        bullets: [
          "High dusting: fans, vents, ledges, and light fittings",
          "Kitchen degreasing and appliance exteriors",
          "Bathroom scale removal and full sanitization",
          "Bedrooms, wardrobes exteriors, and under-bed vacuuming",
          "Living areas, glass, and balcony floors",
          "Final floor scrub or mop depending on surface type",
        ],
      },
      {
        heading: "How long does a villa deep clean take?",
        paragraphs: [
          "A typical 3–4 bedroom villa in Al Khuwair or Bausher takes one full team visit — often half a day to a full day depending on condition. Post-renovation homes and end-of-tenancy cleans take longer because of paint dust and silicone residue.",
          "We always ask for photos or a short WhatsApp video before quoting. That saves you from surprise pricing and helps us bring the right machines.",
        ],
      },
      {
        heading: "When villa owners usually call us",
        paragraphs: [
          "Before guests arrive for Eid or a family visit. After a move-in when the previous tenant left sticky cupboards. Before listing a property for rent. And after summer when AC filters and vents have been working overtime.",
          "If your villa looks “okay” but never feels truly fresh, that is usually a deep-clean problem — not a daily-cleaning problem.",
        ],
      },
      {
        heading: "Ready for a proper deep clean?",
        paragraphs: [
          "Message Muscat Shine Clear on WhatsApp with your area, villa size, and preferred day. We confirm a clear plan before we arrive — and we clean like the house is our own reputation, because in Muscat, it is.",
        ],
      },
    ],
  },
  {
    slug: "sofa-shampooing-muscat-stains-odors-dust-mites",
    title: "Sofa Shampooing in Muscat: Stains, Odors, and Dust Mites Explained",
    description:
      "Why sofas in Muscat get sticky and dusty so fast — and how professional sofa shampooing lifts stains, odors, and allergens better than home sprays.",
    publishedAt: "2026-05-28",
    readingMinutes: 6,
    image: portfolio.work05,
    imageAlt: "Professional sofa and upholstery shampooing in a Muscat home",
    relatedServiceSlug: "sofa-carpet-mattress-shampooing",
    keywords: [
      "sofa shampooing Muscat",
      "sofa cleaning Muscat",
      "upholstery cleaning Oman",
      "mattress cleaning Muscat",
    ],
    sections: [
      {
        paragraphs: [
          "A family in Al Ghubra once told us their beige sofa “looked clean in photos but smelled lived-in.” That is the Muscat sofa problem in one sentence. Heat, AC air, kids, snacks, and fine dust push dirt deep into the foam — past what a cloth and fabric spray can reach.",
          "We shampoo sofas, carpets, and mattresses every week across Muscat. Here is what actually changes after a professional clean.",
        ],
      },
      {
        heading: "Why home cleaning sprays stop working",
        paragraphs: [
          "Surface sprays mask odor for a day. They do not extract the oils and sweat that sit inside the cushion. In humid months, that trapped moisture becomes the musty smell you notice when you sit down.",
          "Professional shampooing uses fabric-safe solution, agitation, and extraction. We pull the dirty water out instead of pushing it deeper.",
        ],
      },
      {
        heading: "Stains we see most in Muscat homes",
        paragraphs: [
          "Coffee rings on armrests. Date syrup on dining chairs. Kids’ juice on L-shaped sofas. Pet marks. And the grey “shadow line” where heads rest — especially on light fabric in bright living rooms in Seeb and Al Khoud.",
        ],
        bullets: [
          "Fresh stains clean faster — call sooner if something spills",
          "Older set-in marks may lighten rather than vanish completely",
          "We test fabric colorfastness before full shampooing",
          "Mattresses get special attention for dust mites and sweat lines",
        ],
      },
      {
        heading: "Drying time in Muscat weather",
        paragraphs: [
          "With modern extraction equipment, most sofas are usable the same day — often within a few hours if AC is running. We advise against sitting on a soaking-wet sofa; that is how old methods left a wet smell behind.",
          "If you have a large sectional or thick cushions, ask us for an estimated dry window when you book.",
        ],
      },
      {
        heading: "Book sofa shampooing without the guesswork",
        paragraphs: [
          "Send a photo of your sofa and mention the fabric if you know it. We will tell you honestly what to expect, quote clearly, and schedule a visit that fits your home in Muscat.",
        ],
      },
    ],
  },
  {
    slug: "move-in-move-out-cleaning-muscat-checklist",
    title: "Move-In & Move-Out Cleaning in Muscat: The Checklist Landlords Notice",
    description:
      "Leaving a rented villa or apartment in Muscat? Use this experience-based move-out cleaning checklist so deposits and handover days go smoother.",
    publishedAt: "2026-06-10",
    readingMinutes: 8,
    image: portfolio.deepCleanDoor,
    imageAlt: "Detailed door and interior deep clean before move-out in Muscat",
    relatedServiceSlug: "villa-apartment-deep-cleaning",
    keywords: [
      "move out cleaning Muscat",
      "move in cleaning Muscat",
      "end of tenancy cleaning Oman",
      "apartment cleaning Muscat",
    ],
    sections: [
      {
        paragraphs: [
          "Handover day in Muscat is stressful enough without arguing about cupboard grease or bathroom silicone. Landlords and property managers notice the same spots every time — and those spots are rarely the center of the living room floor.",
          "After hundreds of move-in and move-out cleans from Ruwi to Al Mouj, this is the checklist we follow so tenants leave with fewer surprises.",
        ],
      },
      {
        heading: "Kitchen: where deposits get stuck",
        paragraphs: [
          "Open every cabinet. Wipe sticky shelves. Degrease the cooker hood filter if accessible. Clean inside the microwave, fridge exterior, and the floor under movable appliances when safe.",
          "Agents almost always open the under-sink cabinet. If it smells damp or looks sticky, the whole kitchen feels unfinished.",
        ],
      },
      {
        heading: "Bathrooms and balconies",
        paragraphs: [
          "Scale on glass doors and chrome taps is the first visual fail. Balcony floors, railings, and AC outdoor unit areas collect sand fast in Muscat — especially in Airport Heights and Wattayah wind corridors.",
        ],
        bullets: [
          "Descaling showers, taps, and tiles",
          "Toilet base and behind-toilet detailing",
          "Exhaust fan covers and bathroom ledges",
          "Balcony mopping and railing wipe-down",
          "Window tracks — a classic “they forgot this” item",
        ],
      },
      {
        heading: "Move-in cleaning is different",
        paragraphs: [
          "Move-in cleans are about trust. You want to sleep in a bed that does not smell like the previous life of the apartment. We often combine deep cleaning with sofa or mattress shampooing when the furniture stays with the unit.",
          "If you are moving into a new compound in Qurum or The Wave, book before furniture delivery if you can. Empty rooms clean faster and more thoroughly.",
        ],
      },
      {
        heading: "Book before your key handover",
        paragraphs: [
          "Tell us your move date, property size, and whether the place is empty or furnished. Muscat Shine Clear can schedule around handover windows — including evenings when needed.",
        ],
      },
    ],
  },
  {
    slug: "carpet-cleaning-muscat-dust-allergens-kids",
    title: "Carpet Cleaning in Muscat for Dust, Allergies, and Kids’ Rooms",
    description:
      "Carpets in Oman trap fine dust and allergens under AC air. Learn when professional carpet cleaning in Muscat is worth it — and what results to expect.",
    publishedAt: "2026-06-25",
    readingMinutes: 6,
    image: portfolio.floorVacuum,
    imageAlt: "Professional wet vacuum and carpet cleaning equipment in Muscat",
    relatedServiceSlug: "sofa-carpet-mattress-shampooing",
    keywords: [
      "carpet cleaning Muscat",
      "carpet shampooing Oman",
      "rug cleaning Muscat",
      "allergy cleaning Muscat",
    ],
    sections: [
      {
        paragraphs: [
          "Parents in Al Khuwair often message us after a child starts coughing at night. Sometimes it is weather. Sometimes it is the carpet. Muscat dust is fine — it settles into fibers, then gets kicked up every time someone walks through the room.",
          "Vacuuming helps the surface. Professional carpet cleaning reaches what weekly vacuums miss.",
        ],
      },
      {
        heading: "Signs your carpet needs more than vacuuming",
        paragraphs: [
          "A dull grey cast even after vacuuming. A smell that returns when the AC turns off. Visible traffic lanes in the hallway. Or kids’ room rugs that feel rough and dusty under bare feet.",
        ],
        bullets: [
          "Living room rugs near patio doors collect outdoor sand",
          "Prayer rugs and kids’ play mats need gentler, frequent care",
          "Stair carpets hide grit that wears fibers faster",
          "Mattress and carpet packages help whole-home air feel fresher",
        ],
      },
      {
        heading: "Our process — simple and careful",
        paragraphs: [
          "We inspect fiber type, pre-treat stains, shampoo or extract with professional machines, then manage drying so the carpet does not stay damp. Leaving carpets wet in Muscat heat is how mildew stories start — we do not cut that corner.",
        ],
      },
      {
        heading: "How often should you clean carpets in Muscat?",
        paragraphs: [
          "For busy family homes, every 6–12 months is common. Homes near open desert edges or with pets may need it sooner. Office carpets in high-traffic receptions benefit from scheduled commercial cleans.",
          "If allergies flare every summer, put carpet and mattress cleaning on your seasonal checklist with AC servicing.",
        ],
      },
      {
        heading: "Get a clear quote today",
        paragraphs: [
          "Share room sizes or a quick video walkthrough. We will recommend carpet-only or a sofa-carpet-mattress package based on what will actually improve your home’s feel.",
        ],
      },
    ],
  },
  {
    slug: "marble-floor-polishing-muscat-villas",
    title: "Marble & Tile Floor Polishing in Muscat Villas: Dull to Glossy",
    description:
      "Scratched marble and cloudy tiles are common in Muscat villas. See how professional floor scrubbing and polishing restores shine without harsh shortcuts.",
    publishedAt: "2026-07-08",
    readingMinutes: 7,
    image: portfolio.floorPolish,
    imageAlt: "Floor scrubbing and polishing restoring shine in a Muscat villa",
    relatedServiceSlug: "floor-scrubbing-polishing",
    keywords: [
      "floor polishing Muscat",
      "marble cleaning Muscat",
      "tile scrubbing Oman",
      "floor scrubbing Muscat",
    ],
    sections: [
      {
        paragraphs: [
          "Marble looks premium until sand acts like sandpaper. In Muscat villas — especially homes with courtyard gardens or busy entrance halls — micro-scratches turn glossy floors cloudy within a season.",
          "We scrub and polish floors for homeowners who are tired of mopping the same dull surface and expecting a showroom finish. Mopping maintains. Machine polishing restores.",
        ],
      },
      {
        heading: "What causes dull floors here",
        paragraphs: [
          "Outdoor grit walked indoors. Wrong cleaners that leave residue. Chair legs without pads. And water spots in bathrooms and kitchen wet zones. In coastal areas, salt in the air can also leave a film on polished stone.",
        ],
      },
      {
        heading: "Scrubbing vs polishing — we choose by condition",
        paragraphs: [
          "Heavy soil and sticky kitchen film need mechanical scrubbing first. Once the surface is clean, polishing brings the reflection back on marble and suitable stone. Porcelain and ceramic get a deep scrub and finish that looks sharp under villa lighting.",
        ],
        bullets: [
          "Entrance and corridor traffic lanes",
          "Open-plan living floors under bright windows",
          "Kitchen tiles with grease film",
          "Office and restaurant floors after business hours",
        ],
      },
      {
        heading: "Aftercare that actually lasts",
        paragraphs: [
          "Use door mats. Shake outdoor dust before it reaches the marble. Avoid acidic cleaners on natural stone. A quick damp mop with the right product keeps polish longer than aggressive daily scrubbing.",
          "Many clients in Madinat Qaboos and Al Mouj book floor polishing before hosting — it is one of the biggest visual upgrades in a villa.",
        ],
      },
      {
        heading: "See your floors look new again",
        paragraphs: [
          "WhatsApp us a photo of the floor in daylight. We will advise scrubbing, polishing, or a combined visit and schedule around your household routine.",
        ],
      },
    ],
  },
  {
    slug: "office-cleaning-muscat-hygiene-first-impression",
    title: "Office Cleaning in Muscat: Hygiene, First Impressions, and Quiet Teams",
    description:
      "Clients notice reception floors and washrooms before your pitch. Learn how professional office cleaning in Muscat protects hygiene without disrupting work.",
    publishedAt: "2026-07-22",
    readingMinutes: 6,
    image: portfolio.office,
    imageAlt: "Commercial office deep cleaning and high-reach work in Muscat",
    relatedServiceSlug: "office-restaurant-deep-cleaning",
    keywords: [
      "office cleaning Muscat",
      "commercial cleaning Oman",
      "restaurant cleaning Muscat",
      "workplace hygiene Muscat",
    ],
    sections: [
      {
        paragraphs: [
          "A manager in Ruwi once asked us to “just make the washrooms stop smelling by Monday.” That request is more common than big lobby projects. In Muscat offices, hygiene failures show up in bathrooms, pantries, and desk keyboards long before anyone complains about a dusty shelf.",
          "We clean offices and restaurants with one rule: look professional, leave quietly, and do not interrupt billing hours unless the client asks for daytime service.",
        ],
      },
      {
        heading: "What visiting clients actually notice",
        paragraphs: [
          "Glass at reception. Floor shine in the entrance. Trash overflow. And washroom soap, mirrors, and floors. Your brand pitch starts at the door — cleaning is part of that pitch.",
        ],
        bullets: [
          "Workstation wipe-downs and high-touch disinfection",
          "Floor scrubbing for tiled commercial spaces",
          "Pantry and kitchenette degreasing",
          "Washroom deep clean and restock readiness",
          "After-hours or weekend scheduling across Muscat",
        ],
      },
      {
        heading: "Restaurants and cafés need a different intensity",
        paragraphs: [
          "Food businesses collect grease in corners people stop seeing. We focus on kitchen floors, prep-adjacent zones (as agreed), dining floors, and customer washrooms. Consistency matters more than a one-time blast — regular commercial cleans protect reviews.",
        ],
      },
      {
        heading: "Minimal disruption, clear accountability",
        paragraphs: [
          "Tell us your access rules, alarm codes process, and priority zones. We work around your team’s calendar. Many Muscat clinics, showrooms, and coworking spaces prefer late evening slots.",
        ],
      },
      {
        heading: "Request a commercial cleaning plan",
        paragraphs: [
          "Share your office size, area (for example Al Khuwair or Qurum), and whether you need one-time deep cleaning or recurring service. Muscat Shine Clear will reply with a practical plan and timing.",
        ],
      },
    ],
  },
  {
    slug: "curtain-steam-cleaning-muscat-without-taking-them-down",
    title: "Curtain Steam Cleaning in Muscat — Fresher Fabrics Without the Hassle",
    description:
      "Heavy curtains hold dust and kitchen odor in Muscat homes. Steam cleaning refreshes fabrics in place — ideal before guests or after a dusty season.",
    publishedAt: "2026-08-01",
    readingMinutes: 5,
    image: portfolio.curtains,
    imageAlt: "Curtains steam cleaning service refreshing fabrics in Muscat",
    relatedServiceSlug: "curtains-steam-cleaning",
    keywords: [
      "curtain cleaning Muscat",
      "curtain steam cleaning Oman",
      "drape cleaning Muscat",
      "steam cleaning curtains Muscat",
    ],
    sections: [
      {
        paragraphs: [
          "Taking down floor-to-ceiling curtains in a double-height villa is a weekend project nobody wants. Yet those fabrics quietly collect kitchen vapor, AC dust, and the smell of last month’s fried fish dinner.",
          "Steam cleaning curtains in place is one of the most satisfying “I can breathe again” services we offer in Muscat homes.",
        ],
      },
      {
        heading: "When curtains need attention",
        paragraphs: [
          "If you open the drapes and dust hangs in the sunlight, or the fabric near the kitchen smells heavier than the rest of the house, it is time. Guest rooms that stay closed for weeks also develop a stale fabric smell.",
        ],
      },
      {
        heading: "What we do on site",
        paragraphs: [
          "We assess fabric type, steam carefully to loosen dust and odors, and treat marks where the material allows. Not every curtain can take the same heat or moisture — honesty about fabric limits is part of a professional job.",
        ],
        bullets: [
          "Living room and majlis drapes",
          "Bedroom blackout curtains",
          "Sheer layers that show dust quickly",
          "Often paired with sofa shampooing for a full refresh",
        ],
      },
      {
        heading: "Best timing in the Muscat calendar",
        paragraphs: [
          "Before Eid hosting. After summer dust seasons. When you reopen a villa after travel. Or when you are selling or renting and want rooms to feel cared for the moment someone walks in.",
        ],
      },
      {
        heading: "Book a curtain refresh",
        paragraphs: [
          "Send photos of your curtain setup and mention floor height if they are tall. We will confirm suitability and schedule Muscat Shine Clear’s steam cleaning team at a time that works for your household.",
        ],
      },
    ],
  },
];

export function getBlogPost(slug: string): BlogPost | undefined {
  return blogPosts.find((post) => post.slug === slug);
}

export function getBlogPostsSorted(): BlogPost[] {
  return [...blogPosts].sort(
    (a, b) =>
      new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime(),
  );
}

export function formatBlogDate(isoDate: string, locale: string = "en") {
  const date = new Date(`${isoDate}T12:00:00`);
  return new Intl.DateTimeFormat(locale === "ar" ? "ar-OM" : "en-OM", {
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(date);
}

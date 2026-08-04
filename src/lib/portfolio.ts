/** Real Muscat Shine Clear job portfolio photos */
export const portfolio = {
  hero: "/portfolio/team-entrance-hero.webp",
  heroLcp: "/portfolio/team-entrance-hero-lcp.webp",
  heroDesktop: "/portfolio/team-entrance-hero-desktop.webp",
  heroMobile: "/portfolio/team-entrance-hero-480.webp",
  villaFloor: "/portfolio/villa-floor-team.webp",
  kitchen: "/portfolio/kitchen-deep-clean.webp",
  office: "/portfolio/office-ceiling.webp",
  floorPolish: "/portfolio/floor-polish.webp",
  floorVacuum: "/portfolio/floor-vacuum.webp",
  curtains: "/portfolio/curtains-clean.webp",
  teamEntrance: "/portfolio/team-entrance.webp",
  teamEquipment: "/portfolio/team-equipment.webp",
  equipmentKit: "/portfolio/equipment-kit.webp",
  detailDoor: "/portfolio/detail-door.webp",
  deepCleanDoor: "/portfolio/deep-clean-door.webp",
  outdoor: "/portfolio/outdoor-01.webp",
  work01: "/portfolio/work-01.webp",
  work02: "/portfolio/work-02.webp",
  work03: "/portfolio/work-03.webp",
  work04: "/portfolio/work-04.webp",
  work05: "/portfolio/work-05.webp",
  work06: "/portfolio/work-06.webp",
  work07: "/portfolio/work-07.webp",
  work08: "/portfolio/work-08.webp",
  work09: "/portfolio/work-09.webp",
  work10: "/portfolio/work-10.webp",
  work11: "/portfolio/work-11.webp",
  work12: "/portfolio/work-12.webp",
  work13: "/portfolio/work-13.webp",
  work14: "/portfolio/work-14.webp",
  work15: "/portfolio/work-15.webp",
} as const;

/** Compact WebP for cards, reels, and collage tiles (design-identical, smaller bytes). */
export function portfolioThumb(src: string) {
  if (src.includes("-hero.webp")) {
    return src.replace("-hero.webp", "-sm.webp");
  }
  if (src.endsWith("-sm.webp")) return src;
  return src.replace(/\.webp$/, "-sm.webp");
}

/** 9:16 crop matching reel-card aspect ratio (avoids LH image-aspect-ratio fails). */
export function portfolioPortrait(src: string) {
  const base = src
    .replace("-hero.webp", ".webp")
    .replace("-sm.webp", ".webp")
    .replace(/\.webp$/, "");
  return `${base}-9x16.webp`;
}

export const galleryShots = [
  {
    src: portfolio.floorPolish,
    alt: "Floor scrubbing and polishing in a Muscat villa",
    rotate: "-6deg",
  },
  {
    src: portfolio.kitchen,
    alt: "Kitchen cabinet deep cleaning by Muscat Shine Clear",
    rotate: "3deg",
  },
  {
    src: portfolio.floorVacuum,
    alt: "Professional wet vacuum floor cleaning in progress",
    rotate: "-2deg",
  },
] as const;

export const projectReels = [
  {
    id: "reel-villa",
    poster: portfolio.villaFloor,
    title: "Villa Deep Clean",
    highlight: "In Muscat",
    subtitle: "5 star standard application",
  },
  {
    id: "reel-kitchen",
    poster: portfolio.kitchen,
    title: "Kitchen Steam",
    highlight: "Deep Clean",
    subtitle: "Grease & bacteria removed",
  },
  {
    id: "reel-floor",
    poster: portfolio.floorPolish,
    title: "Floor Polish",
    highlight: "Marble Shine",
    subtitle: "Machine scrubbing results",
  },
  {
    id: "reel-curtains",
    poster: portfolio.curtains,
    title: "Curtain Steam",
    highlight: "On Site",
    subtitle: "Fresh fabric care",
  },
  {
    id: "reel-vacuum",
    poster: portfolio.floorVacuum,
    title: "Carpet & Floor",
    highlight: "Extraction",
    subtitle: "Professional wet vacuum",
  },
  {
    id: "reel-office",
    poster: portfolio.office,
    title: "Office Hygiene",
    highlight: "Commercial",
    subtitle: "Workspaces that impress",
  },
  {
    id: "reel-team",
    poster: portfolio.teamEquipment,
    title: "Ready Teams",
    highlight: "Every Job",
    subtitle: "Trained & equipped",
  },
  {
    id: "reel-outdoor",
    poster: portfolio.outdoor,
    title: "Outdoor Areas",
    highlight: "Villa Exteriors",
    subtitle: "Pools, patios & gardens",
  },
  {
    id: "reel-work-01",
    poster: portfolio.work01,
    title: "Detail Cleaning",
    highlight: "Every Corner",
    subtitle: "Real Muscat job site",
  },
  {
    id: "reel-work-03",
    poster: portfolio.work03,
    title: "Steam Process",
    highlight: "Step By Step",
    subtitle: "How we get best results",
  },
  {
    id: "reel-work-06",
    poster: portfolio.work06,
    title: "Home Refresh",
    highlight: "Same Day Feel",
    subtitle: "Trusted by Muscat families",
  },
  {
    id: "reel-work-08",
    poster: portfolio.work08,
    title: "Finish Touches",
    highlight: "Spotless",
    subtitle: "5 star standard application",
  },
] as const;

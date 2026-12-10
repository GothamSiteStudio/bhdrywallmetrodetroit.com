import {
  Hammer, Home, Building2, Store, Paintbrush, Columns3,
  Droplets, Layers, Grid3X3, HardHat, Siren,
} from "lucide-react";

export type Service = {
  slug: string;
  name: string;
  shortName: string;
  icon: typeof Hammer;
  tagline: string;
  description: string;
  bullets: string[];
  intent: "emergency" | "service" | "trust";
  keywords: string[];
  /** Extra sentence with one internal link, rendered on the shared service template. */
  crossLink?: { lead: string; href: string; anchor: string; tail: string };
};

export const SERVICES: Service[] = [
  {
    slug: "drywall-repair",
    name: "Same-Day Drywall Repair",
    shortName: "Repair",
    icon: Siren,
    tagline: "Holes, cracks, water stains — patched and blended fast.",
    description:
      "Need drywall fixed before a showing, tenant move-in, or insurance walkthrough? BH Drywall Metro Detroit handles same-day and next-day patch work across Wayne, Oakland, and Macomb counties — from nail pops and doorknob holes to larger cut-outs after plumbing or electrical.",
    bullets: [
      "Hole & crack patching",
      "Texture blending to match",
      "Insurance photo-ready repairs",
      "Tenant turnover punch lists",
      "Ceiling patch & skim",
    ],
    intent: "emergency",
    keywords: ["drywall repair detroit", "same day drywall patch", "hole in wall repair mi"],
  },
  {
    slug: "residential-drywall",
    name: "Residential Drywall",
    shortName: "Residential",
    icon: Home,
    tagline: "Basements, additions, remodels — smooth walls that paint right.",
    description:
      "We hang, tape, and finish drywall for Metro Detroit homeowners — basement refinishing, kitchen gut rehabs, garage conversions, and whole-room skim coats. Level 4 and Level 5 finishes available for critical lighting areas.",
    bullets: [
      "Basement finishing & framing",
      "Room additions & soffits",
      "Skim coat over old texture",
      "Garage & attic drywall",
      "Fireplace surrounds & niches",
    ],
    intent: "service",
    keywords: ["residential drywall detroit", "basement drywall mi", "drywall finishing metro detroit"],
  },
  {
    slug: "commercial-drywall",
    name: "Commercial Drywall",
    shortName: "Commercial",
    icon: Building2,
    tagline: "Offices, medical, industrial — schedule-driven crews.",
    description:
      "General contractors and property managers rely on us for tenant improvements, office build-outs, and phased drywall in occupied buildings. We coordinate with your GC schedule and deliver documented daily progress.",
    bullets: [
      "Office & medical build-outs",
      "Warehouse & industrial partitions",
      "After-hours occupied work",
      "Fire-rated assemblies",
      "GC schedule coordination",
    ],
    intent: "service",
    keywords: ["commercial drywall detroit", "tenant improvement drywall", "office drywall contractor mi"],
    crossLink: {
      lead: "Office, medical, and industrial build-outs usually need a lid as well as partitions. Grid, ACT tile, clouds, and gypsum ceilings are scoped on our",
      href: "/services/commercial-ceilings/",
      anchor: "commercial ceiling installation",
      tail: "page, including drop ceilings and occupied-building phasing.",
    },
  },
  {
    slug: "retail-restaurant-buildouts",
    name: "Retail & Restaurant Buildouts",
    shortName: "Retail",
    icon: Store,
    tagline: "Fast-turn storefronts, kitchens, and lease spaces.",
    description:
      "Retail and restaurant openings run on hard dates. We drywall new storefronts, back-of-house kitchens, and mall kiosks with crews sized to your permit schedule — including bulkheads, soffits, and chase walls.",
    bullets: [
      "Storefront & kiosk walls",
      "Restaurant kitchen liners",
      "Mall & strip-center TI",
      "Bulkheads & soffits",
      "Landlord punch-list closeout",
    ],
    intent: "service",
    keywords: ["retail drywall detroit", "restaurant buildout drywall", "storefront contractor mi"],
    crossLink: {
      lead: "A storefront or restaurant opening is often held up by the ceiling: stained tile, a cut-up grid, or soffits that were never finished. That scope is our",
      href: "/services/commercial-ceilings/",
      anchor: "commercial ceiling installation",
      tail: "work, including washable kitchen tile and a gypsum dining-room lid.",
    },
  },
  {
    slug: "level-5-smooth-finish",
    name: "Level 5 Smooth Finish",
    shortName: "Smooth Finish",
    icon: Paintbrush,
    tagline: "Mirror-smooth walls for modern paint and wallpaper.",
    description:
      "Critical-light rooms, high-end paint, and wallpaper need a true Level 5 finish — skim coat over the entire surface so joints disappear under raking light. We specialize in smooth-wall conversions in older Metro Detroit homes.",
    bullets: [
      "Full-room skim coat",
      "Level 5 for critical lighting",
      "Wallpaper-ready surfaces",
      "Popcorn removal prep",
      "Orange-peel to smooth conversion",
    ],
    intent: "service",
    keywords: ["level 5 drywall finish", "smooth wall skim coat detroit", "drywall for wallpaper mi"],
  },
  {
    slug: "metal-stud-framing",
    name: "Metal Stud Framing",
    shortName: "Framing",
    icon: Columns3,
    tagline: "Non-load and partition framing for commercial & residential.",
    description:
      "We lay out and build metal stud partitions, soffits, and shaft walls to spec — including sound batten layouts, fire-stopping coordination, and backing for grab bars, TVs, and cabinetry.",
    bullets: [
      "Metal stud partitions",
      "Soffits & bulkheads",
      "Shaft & chase walls",
      "Backing & blocking layout",
      "Sound-rated assemblies",
    ],
    intent: "service",
    keywords: ["metal stud framing detroit", "commercial framing contractor mi", "drywall framing metro detroit"],
  },
  {
    slug: "water-damage-drywall-repair",
    name: "Water Damage Restoration",
    shortName: "Water Damage",
    icon: Droplets,
    tagline: "Flood cuts, drying coordination, and insurance-ready rebuild.",
    description:
      "Burst pipes, roof leaks, and basement flooding often mean removed drywall before mold sets in. We work with restoration timelines — flood cuts, replacement hang, texture match, and documentation for adjusters.",
    bullets: [
      "Flood cut & removal",
      "Mold-safe replacement hang",
      "Texture & color match",
      "Basement & ceiling drying rebuild",
      "Insurance scope support",
    ],
    intent: "service",
    keywords: ["water damage drywall detroit", "flood cut drywall mi", "basement drywall after flood"],
  },
  {
    slug: "texture-matching",
    name: "Texture & Custom Finishes",
    shortName: "Texture",
    icon: Layers,
    tagline: "Knockdown, orange peel, skip trowel — matched to your home.",
    description:
      "Michigan homes span 1920s plaster, 1970s popcorn, and modern smooth coat. We sample existing texture, document the match, and reproduce knockdown, orange peel, skip trowel, and hand-troweled finishes.",
    bullets: [
      "Knockdown & orange peel",
      "Skip trowel & hand texture",
      "Popcorn removal & retexture",
      "Ceiling texture repair",
      "Sample boards for approval",
    ],
    intent: "service",
    keywords: ["drywall texture detroit", "knockdown texture mi", "popcorn ceiling removal detroit"],
  },
  {
    slug: "popcorn-ceiling-removal",
    name: "Popcorn Ceiling Removal",
    shortName: "Popcorn Ceilings",
    icon: Hammer,
    tagline: "Scraped, skimmed, and finished smooth — contained room by room.",
    description:
      "Popcorn ceiling removal across Wayne, Oakland, and Macomb counties: contained scrape, skim coat, and a paint-ready smooth ceiling. Tested before we scrape. Acoustic spray texture dates thousands of Metro Detroit ranches and split-levels built between the 1950s and 1980s. On anything built before roughly 1980 we do not touch the ceiling until it has been tested — and where abatement is required, a licensed abatement contractor removes the material and we take over at skim and finish. Cleared ceilings get plastic containment and HEPA dust control so the mess stays in the room it started in.",
    bullets: [
      "Pre-1980 ceilings tested before any scrape",
      "Plastic containment & HEPA dust control",
      "Skim coat to paint-ready smooth",
      "Light retexture instead of flat, if you prefer",
      "Finish work after licensed abatement clearance",
    ],
    intent: "service",
    keywords: [
      "popcorn ceiling removal near me",
      "popcorn ceiling removal detroit",
      "acoustic ceiling removal mi",
    ],
  },
  {
    slug: "commercial-ceilings",
    name: "Commercial Ceiling Installation",
    shortName: "Commercial Ceilings",
    icon: Grid3X3,
    tagline: "Drop ceilings, ACT tile, and gypsum lids for offices and retail.",
    description:
      "Commercial ceiling installation across Metro Detroit — suspended grid, lay-in and tegular ACT, drywall lids, clouds, and tile replacement for offices, medical, retail, schools, and warehouses.",
    bullets: [
      "Drop and suspended grid",
      "Lay-in and tegular ACT",
      "Drywall lids and soffits",
      "Tile replacement",
      "Occupied-building phasing",
    ],
    intent: "service",
    keywords: [
      "commercial ceiling installation metro detroit",
      "drop ceiling installation detroit",
      "acoustical ceiling tile replacement mi",
    ],
  },
  {
    slug: "drop-ceiling-installation",
    name: "Drop Ceiling Installation",
    shortName: "Drop Ceilings",
    icon: Grid3X3,
    tagline: "New 2×2 and 2×4 grids, laid out around lights and diffusers.",
    description:
      "Drop ceiling installation for Metro Detroit offices, clinics, schools, and retail — layout, hangers, grid, and lay-in or tegular tile, including occupied suites.",
    bullets: [
      "2×2 and 2×4 modules",
      "Layout and even borders",
      "Lay-in or tegular tile",
      "Lights and diffuser openings",
      "Occupied-suite phasing",
    ],
    intent: "service",
    keywords: ["drop ceiling installation metro detroit", "drop ceiling contractor detroit", "install drop ceiling office mi"],
  },
  {
    slug: "suspended-ceiling-grid",
    name: "Suspended Ceiling Grid",
    shortName: "Ceiling Grid",
    icon: Columns3,
    tagline: "Tee, hanger wire, and re-grid when the metal is done.",
    description:
      "Suspended ceiling grid repair and re-grid across Metro Detroit. 15/16 and 9/16 tees, hanger wire back to structure, and a straight transition to the ceiling that stays.",
    bullets: [
      "15/16 and 9/16 tees",
      "Hangers to structure",
      "Partial re-grid",
      "Rusted wall-angle repair",
      "Rated-grid replacement",
    ],
    intent: "service",
    keywords: ["suspended ceiling grid detroit", "ceiling grid repair mi", "regrid drop ceiling metro detroit"],
  },
  {
    slug: "acoustical-ceiling-tile-replacement",
    name: "ACT Tile Replacement",
    shortName: "Tile Replacement",
    icon: Layers,
    tagline: "Match the edge and the tee before ordering a carton.",
    description:
      "Acoustical ceiling tile replacement in Metro Detroit. We match lay-in or tegular ACT, including Armstrong, USG, and CertainTeed, or say when the grid should come down instead.",
    bullets: [
      "Lay-in and tegular match",
      "Stain and sag replacement",
      "Washable and rated tile",
      "Discontinued-pattern options",
      "Hold-down clips on rated lids",
    ],
    intent: "service",
    keywords: ["acoustical ceiling tile replacement detroit", "act tile replacement mi", "replace drop ceiling tiles metro detroit"],
  },
  {
    slug: "commercial-drywall-ceilings",
    name: "Commercial Drywall Ceilings",
    shortName: "Drywall Ceilings",
    icon: Paintbrush,
    tagline: "Gypsum lids, soffits, and bulkheads at Level 4 or 5.",
    description:
      "Commercial drywall ceilings in Metro Detroit — monolithic gypsum lids, soffits, and bulkheads for lobbies, dining rooms, and the line where a hard lid meets a grid.",
    bullets: [
      "Level 4 and Level 5 lids",
      "Soffits and bulkheads",
      "Gypsum clouds",
      "Rated gypsum assemblies",
      "Access panels where required",
    ],
    intent: "service",
    keywords: ["commercial drywall ceiling detroit", "gypsum ceiling contractor mi", "office soffit bulkhead metro detroit"],
  },
  {
    slug: "new-construction-drywall",
    name: "New Construction Hang & Finish",
    shortName: "New Build",
    icon: HardHat,
    tagline: "Production hang, tape, and finish for builders.",
    description:
      "Builders and developers across Metro Detroit use us for production drywall — multi-unit apartments, spec homes, and custom builds. Hang crews, finish crews, and punch-list teams available by phase.",
    bullets: [
      "Production hang crews",
      "Tape, mud & sand",
      "Multi-family & spec homes",
      "Garage & common-area packages",
      "Final walk punch closeout",
    ],
    intent: "service",
    keywords: ["new construction drywall detroit", "production drywall mi", "builder drywall contractor"],
  },
];

export const SERVICES_BY_SLUG: Record<string, Service> = Object.fromEntries(
  SERVICES.map((s) => [s.slug, s])
);

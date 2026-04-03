export const company = {
  name: "AR4 Tech",
  tagline: "EV conversion kits, engineering, and training",
  description:
    "Engineering-led EV retrofit solutions for two-wheelers, four-wheelers, and commercial vehicles — with ARAI-aligned conversion programs and after-sales support.",
  email: "sales@ar4-tech.in",
  phonePrimary: "+91 91501 66211",
  phoneSecondary: "+91 91501 77211",
  address:
    "Sf No: 400/1C, NKT Building, SG Puthur West side, SG Puthur, Coimbatore — 641407",
};

export const nav = [
  { href: "/", label: "Home" },
  { href: "/products", label: "Products" },
  { href: "/services", label: "Services" },
  { href: "/gallery", label: "Gallery" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
] as const;

export const stats = [
  { value: 1582, suffix: "+", label: "Charging sessions (app ecosystem)" },
  { value: 650, suffix: " m", label: "Green kilometres driven" },
  { value: 562, suffix: "+", label: "Service touchpoints" },
  { value: 282, suffix: "+", label: "Electric vehicles on program" },
] as const;

export const pillars = [
  {
    title: "Retrofit",
    body: "Convert existing ICE fleets to electric with engineered kits and validation-focused integration.",
  },
  {
    title: "Refurbish",
    body: "Extend usable life of vehicles and batteries through structured refurbishment workflows.",
  },
  {
    title: "Repurpose",
    body: "Right-size powertrains and packs for new duty cycles instead of scrapping viable platforms.",
  },
  {
    title: "Recycle",
    body: "Design for end-of-life recovery and responsible material flows where feasible.",
  },
] as const;

export const productCategories = [
  {
    slug: "two-wheeler",
    title: "Two-wheeler",
    blurb: "Mopeds, scooters, and motorcycles — compact packs and thermal-aware integration.",
    href: "/products/two-wheeler",
  },
  {
    slug: "four-wheeler",
    title: "Four-wheeler",
    blurb: "Light four-wheelers and load carriers — duty-matched motors, BMS, and safety interlocks.",
    href: "/products/four-wheeler",
  },
  {
    slug: "commercial",
    title: "Commercial vehicles",
    blurb: "Buses, LCVs, and fleet platforms — scalable architectures and service programs.",
    href: "/products/commercial",
  },
] as const;

export const portfolioItems = [
  {
    category: "transport",
    title: "Electric car application",
    summary: "Passenger EV conversion pathway with validation checkpoints.",
  },
  {
    category: "lcv",
    title: "4W load carrier",
    summary: "Light commercial retrofit focused on torque and thermal stability.",
  },
  {
    category: "bike",
    title: "E-bike conversion",
    summary: "Two-wheeler kit integration with rider-safe packaging.",
  },
  {
    category: "scooter",
    title: "Scooter conversion",
    summary: "Compact floorboard layout with service-friendly access.",
  },
  {
    category: "support",
    title: "Transport & energy",
    summary: "Field support and charging ecosystem alignment.",
  },
] as const;

export const services = [
  {
    title: "Two-wheeler EV",
    body: "End-to-end conversion programs for high-volume 2W platforms.",
  },
  {
    title: "Two-wheeler dual power",
    body: "Hybrid duty cycles where dual-source architectures are required.",
  },
  {
    title: "Bikes",
    body: "Motorcycle-class integrations with structural and thermal review.",
  },
  {
    title: "Light 4W EV",
    body: "Light four-wheelers with load-aware tuning and safety systems.",
  },
] as const;

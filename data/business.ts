export const business = {
  name: "Ready To Go Inc.",
  wordmark: "Ready To Go Inc",
  tagline: "Exceptional service. Every mile.",
  headline: "Executive Limousine Service for High-End Clients",
  description:
    "Executive limousine and luxury chauffeur service for discerning clients, from New York City to the Hamptons and beyond.",
  contactPerson: "Kostas Kapsis",
  email: "Rtgoincorpusa@gmail.com",
  phoneDisplay: "+1 (347) 256-0426",
  phoneHref: "tel:+13472560426",
  phoneE164: "+13472560426",
  areasServed: ["New York City", "The Hamptons"],
} as const;

export const navigation = [
  { label: "Home", href: "/" },
  { label: "Fleet", href: "/fleet" },
  { label: "Services", href: "/#services" },
  { label: "Contact", href: "/contact" },
] as const;

export const values = [
  {
    icon: "chauffeur",
    title: "Professional Chauffeur Service",
    text: "Courteous, well-presented chauffeurs who treat every pickup as a business appointment.",
  },
  {
    icon: "vehicle",
    title: "Premium Transportation",
    text: "Black executive vehicles chosen for comfort, presence, and a quiet ride.",
  },
  {
    icon: "route",
    title: "Personalized Travel Experiences",
    text: "Your itinerary, preferences, and timing shape the journey from the first call.",
  },
  {
    icon: "detail",
    title: "Attention to Detail",
    text: "Routes, stops, and special requests are reviewed before your chauffeur sets out.",
  },
  {
    icon: "discretion",
    title: "Reliability and Discretion",
    text: "Dependable arrivals and complete respect for your privacy and your conversations.",
  },
] as const;

// ============================================================
// BUSINESS CONFIG — SMARTWAY CONSTRUCT
// ============================================================

const CONFIG = {
  // ----------------------------------------------------------
  // THEME
  // ----------------------------------------------------------
  theme: "professional",

  // ----------------------------------------------------------
  // BUSINESS BASICS
  // ----------------------------------------------------------
  business: {
    name: "Smartway Construct",
    shortName: "Smartway",
    tagline: "Quality Construction Services",
    description:
      "Smartway Construct provides comprehensive construction services including new builds, renovations, remodeling, and project management for residential and commercial clients in Troy, Michigan.",
    type: "service",
    founded: "",
  },

  // ----------------------------------------------------------
  // COLORS & FONTS
  // ----------------------------------------------------------
  branding: {
    primaryColor: "#1e3a8a", // deep blue
    secondaryColor: "#3b82f6", // bright blue
    accentColor: "#fbbf24", // amber
    textDark: "#1f2937",
    textLight: "#f9fafb",
    bgLight: "#e0f2fe",
    fontHeading: "Montserrat",
    fontBody: "Open Sans",
  },

  // ----------------------------------------------------------
  // CONTACT INFO
  // ----------------------------------------------------------
  contact: {
    phone: "(248) 528-3911",
    phoneRaw: "2485283911",
    email: "info@smartwayconstruct.com",
    address: {
      street: "2912 E Long Lake Rd",
      city: "Troy",
      state: "MI",
      zip: "48085",
    },
    website: "www.smartwayconstruct.com",
    mapsEmbed: "",
  },

  // ----------------------------------------------------------
  // HOURS
  // ----------------------------------------------------------
  hours: [
    { days: "Monday – Friday", time: "8:00 AM – 5:00 PM" },
    { days: "Saturday", time: "Closed" },
    { days: "Sunday", time: "Closed" },
  ],

  // ----------------------------------------------------------
  // ASSETS
  // ----------------------------------------------------------
  assets: { heroVideo: "" },

  // ----------------------------------------------------------
  // PRELOADER
  // ----------------------------------------------------------
  preloader: {
    text: "Preparing your construction project...",
    logoText: "Smartway",
  },

  // ----------------------------------------------------------
  // NAVIGATION
  // ----------------------------------------------------------
  navigation: [
    { label: "Home", href: "#home", isAnchor: true },
    { label: "Services", href: "#services", isAnchor: true },
    { label: "About", href: "#story", isAnchor: true },
    { label: "Contact", href: "#contact", isAnchor: true },
  ],

  // ----------------------------------------------------------
  // HERO SECTION
  // ----------------------------------------------------------
  hero: {
    taglineWords: ["Quality", "Construction", "Trust", "Expertise"],
    title: "Smartway Construct",
    titleEmoji: "🏗️",
    description:
      "Reliable construction solutions for residential and commercial projects in Troy, Michigan.",
    stats: [
      { number: 0, label: "Projects Completed" },
      { number: 0, label: "Happy Clients" },
    ],
    primaryBtn: { label: "Request a Quote", href: "#contact" },
    secondaryBtn: { label: "Our Services", href: "#services" },
    scrollText: "Scroll to learn more",
  },

  // ----------------------------------------------------------
  // FEATURED SERVICES
  // ----------------------------------------------------------
  featured: {
    enabled: true,
    subtitle: "Our Services",
    heading: "Comprehensive Construction Solutions",
    description:
      "From new builds to remodels, we handle every stage of construction with precision and care.",
    ctaLabel: "Get Started →",
    ctaHref: "#contact",
    items: [
      {
        name: "New Construction",
        description: "Custom homes and commercial builds.",
        badge: "",
      },
      {
        name: "Renovations",
        description: "Home and office remodels.",
        badge: "",
      },
      {
        name: "Project Management",
        description: "End‑to‑end oversight.",
        badge: "",
      },
    ],
  },

  // ----------------------------------------------------------
  // EXPERIENCE / PROCESS SECTION
  // ----------------------------------------------------------
  experience: {
    enabled: true,
    subtitle: "Our Process",
    heading: "Planning, Building, Delivering",
    badgeNumber: "01",
    badgeText: "Our Promise",
    imageAlt: "Construction site with workers",
    features: [
      {
        icon: "📐",
        title: "Design",
        description: "Collaborative planning and design.",
      },
      {
        icon: "🔨",
        title: "Build",
        description: "Skilled craftsmanship and quality materials.",
      },
      {
        icon: "✅",
        title: "Finish",
        description: "Final inspections and client approval.",
      },
    ],
  },

  // ----------------------------------------------------------
  // STORY / ABOUT SECTION
  // ----------------------------------------------------------
  story: {
    enabled: true,
    subtitle: "Our Story",
    heading: "Building Trust in Troy",
    paragraphs: [
      "Smartway Construct was founded to provide reliable, high‑quality construction services to the Troy community.",
      "Our team combines years of experience with a commitment to safety, transparency, and client satisfaction.",
    ],
    quote: "'Quality construction is built on trust and expertise.'",
    quoteTranslation: "We prioritize craftsmanship and client relationships.",
    pullQuote: "Turning visions into solid structures.",
    pullQuoteAuthor: "Smartway Team",
    ctaLabel: "Contact Us",
    ctaHref: "#contact",
  },

  // ----------------------------------------------------------
  // OFFERINGS / CTA CARDS
  // ----------------------------------------------------------
  offerings: {
    enabled: true,
    subtitle: "What We Offer",
    heading: "Design, Build, Manage",
    cards: [
      {
        emoji: "🏠",
        title: "Residential",
        body: "Custom homes and remodels.",
        ctaLabel: "Learn More →",
        ctaHref: "#services",
      },
      {
        emoji: "🏢",
        title: "Commercial",
        body: "Office and retail construction.",
        ctaLabel: "Learn More →",
        ctaHref: "#services",
      },
      {
        emoji: "📋",
        title: "Consultation",
        body: "Free project consultations.",
        ctaLabel: "Schedule →",
        ctaHref: "#contact",
      },
    ],
  },

  // ----------------------------------------------------------
  // REVIEW BANNER
  // ----------------------------------------------------------
  pressQuote: {
    enabled: true,
    quote: "Professional, reliable, and thorough construction services.",
    source: "Satisfied Client",
    stars: 5,
  },

  // ----------------------------------------------------------
  // SPECIALS / PROMOS
  // ----------------------------------------------------------
  specials: {
    enabled: true,
    emoji: "💲",
    items: [
      { label: "Free Estimate", detail: "No‑cost project estimate" },
      { label: "Seasonal Discount", detail: "10% off remodels in spring" },
    ],
  },

  // ----------------------------------------------------------
  // FOOTER
  // ----------------------------------------------------------
  footer: {
    tagline: "Smartway Construct — Building Your Vision",
    copyright: "All rights reserved.",
    links: [
      { label: "Home", href: "index.html" },
      { label: "Services", href: "#services" },
      { label: "About", href: "#story" },
      { label: "Contact", href: "#contact" },
    ],
  },
};

// ============================================================
// END OF CONFIG
// ============================================================

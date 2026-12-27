export type SectionId = "hero" | "about" | "services" | "benefits" | "area" | "contact" | "steps" | "faq";
type Img = { src: string; alt: string; width: number; height: number };
const img = (src: string, alt: string, width: number, height: number): Img => ({ src: `/images/${src}`, alt, width, height });

export const site = {
  url: "https://love-s-clean-home.vercel.app",
  name: "Love’s Clean Home",
  description:
    "Recurring, deep, move-in/move-out and post-construction cleaning in Northeast Ohio. Request a free quote.",
  email: "lovescleanhome@gmail.com",
  messengerPage: "", // Facebook page username, e.g. the part after facebook.com/
  city: "Canton",
  region: "OH",
  address: "New Franklin & Canton, OH",
  areas: [
    "New Franklin",
    "Canton",
    "North Canton",
    "Massillon",
    "Uniontown",
    "Hartville",
    "Norton",
    "Navarre",
    "Clinton",
    "Green",
    "Canal Fulton",
  ],
  theme: {
    fonts: { display: "amatic", body: "dm" } as const,
    colors: {
      bg: "#FFFFFF",
      surface: "#F2F6FB",
      text: "#1F3D42",
      muted: "#52696E",
      primary: "#3F6B73",
      accent: "#8748A8",
      book: "#8748A8",
      border: "#DBE6E9",
      overlay: "#14292E",
      aqua: "#CDE7FC",
      topbar: "#2F5259",
    },
  },
  order: [
    "hero",
    "services",
    "about",
    "area",
    "steps",
    "faq",
    "contact",
  ] as SectionId[],
  nav: {
    left: [
      { label: "Home", href: "#top" },
      { label: "Services", href: "#services" },
      { label: "Service Areas", href: "#area" },
    ],
    right: [
      { label: "How It Works", href: "#how" },
      { label: "FAQ", href: "#faq" },
      { label: "Get a Quote", href: "#contact" },
    ],
  },
  cta: {
    quote: "Get a Free Quote",
    floating: "Get a Free Quote",
    floatingShort: "Free quote",
    href: "#contact",
  },
  hero: {
    badge: "Serving Canton, New Franklin & 11 Northeast Ohio Communities",
    title: "A Fresh, Spotless Home—Without Lifting a Finger.",
    text: "Dependable weekly, bi-weekly, and monthly recurring house cleaning, plus detailed move-in/move-out and post-interior construction cleans across Stark & Summit Counties.",
    button: "Request Your Free Quote",
    trust: [
      "Flexible Recurring Plans",
      "Move-In / Move-Out Ready",
      "Post-Construction Specialists",
    ],
    image: img("hero.jpg", "Bright, clean living room", 1920, 1100),
  },
  about: {
    title: "Why Local Homeowners & Contractors Choose Love’s Clean Home",
    sub: "For local homeowners and contractors",
    paragraphs: [
      "Consistent care: the same reliable attention to detail on every single visit.",
      "Built for busy schedules: weekly, bi-weekly, or monthly plans with zero long-term lock-ins.",
    ],
    image: img("about.png", "Cleaning supplies", 1200, 1000),
    callout: {
      title: "Realtor & builder ready",
      text: "Fast turnaround for move-outs and post-interior construction projects.",
    },
  },
  services: {
    title: "Our services",
    sub: "Cleaning for every stage of home life",
    button: "Request a quote",
    tiles: [
      {
        label: "Recurring Residential Cleaning",
        text: "Weekly, bi-weekly, or monthly maintenance cleans tailored to keep busy households spotless year-round.",
        image: img("services/1.jpeg", "Recurring cleaning", 800, 800),
      },
      {
        label: "One-Time & Deep Cleaning",
        text: "Thorough top-to-bottom refreshes for kitchens, bathrooms, baseboards, and high-touch areas.",
        image: img("services/2.jpeg", "Deep cleaning", 800, 800),
      },
      {
        label: "Move-In / Move-Out Cleaning",
        text: "Inspection-ready cleaning for homeowners, tenants, and realtors between transitions.",
        image: img("services/3.jpeg", "Move-out cleaning", 800, 800),
      },
      {
        label: "Post-Interior Construction Cleaning",
        text: "Fine dust removal, fixture detailing, and final cleanup after home remodels or new builds.",
        image: img("services/4.jpeg", "Post-construction cleaning", 800, 800),
      },
    ],
  },
  benefits: {
    title: "Booking takes three steps",
    text: "From request to a clean home.",
    items: [
      {
        title: "Request a free quote",
        text: "Tell us your city, home size, and cleaning type.",
      },
      {
        title: "Get your custom estimate",
        text: "Fast, transparent pricing tailored to your space.",
      },
      {
        title: "Enjoy a clean home",
        text: "Sit back and relax while we make your home shine.",
      },
    ],
  },
  faq: [
    [
      "How often can you clean?",
      "Weekly, bi-weekly, or monthly. One-time and deep cleans are available too.",
    ],
    [
      "Do I have to sign a long-term contract?",
      "No. Recurring plans have zero long-term lock-ins.",
    ],
    [
      "Do you clean after remodeling?",
      "Yes, including fine dust removal and fixture detailing.",
    ],
    ["How is pricing decided?", "By your city, home size, and cleaning type."],
  ],
  area: {
    title: "11 communities we serve",
    text: "Across Stark and Summit Counties.",
    query: "Canton, OH",
    zoom: 10,
  },
  contact: {
    panel: {
      title: "Contact information",
      text: "Prefer email? Reach us directly.",
      email: "Email us",
      address: "Based in",
    },
    title: "Get your free quote",
    text: "Tell us about your home.",
    services: [
      "Weekly Recurring",
      "Bi-Weekly Recurring",
      "Monthly Recurring",
      "One-Time / Deep Clean",
      "Move-In / Move-Out",
      "Post-Interior Construction",
    ],
    sizes: ["1-2 Bed", "3 Bed", "4+ Bed", "Remodel/Construction Site"],
    submit: "Get My Free Quote",
    sending: "Sending…",
    success: "Thank you. Your request has been sent.",
    error: "Your request was not sent. Please email us instead.",
    invalid: "Enter your name and a valid email.",
  },
  footer: { tagline: "A fresh, spotless home without lifting a finger." },
};

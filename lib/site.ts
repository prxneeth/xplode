// All site copy and settings live here so the content team can edit one file.
// Copy comes from the website blueprint. Anything in [square brackets] or
// marked PLACEHOLDER is not real yet and must be replaced before launch.

export const SEQUENCE = {
  path: "/sequence",
  ext: "jpg",
  frameCount: 240,
  width: 1280,
  height: 720,
} as const;

export const site = {
  name: "Xplode Creative Labs",
  url: "https://xplodecreativelabs.com",
  tagline: "Where ideas collide. Brands explode.",
  description:
    "Branding, design, websites and digital marketing that grow your business. Hyderabad's creative agency for ambitious brands. Get a free consultation.",
  email: "hello@xplodecreativelabs.com",
  // PLACEHOLDER: set real numbers in international format, digits only for
  // WhatsApp (e.g. phone: "+91 98765 43210", whatsapp: "919876543210").
  // While these are null the Call / WhatsApp buttons stay hidden.
  phone: null as string | null,
  whatsapp: null as string | null,
  address: "Hyderabad, Telangana, India", // PLACEHOLDER: full street address + PIN
  hours: "Mon–Sat, 10:00 AM – 7:00 PM",
  areas: [
    "Gachibowli",
    "HITEC City",
    "Madhapur",
    "Jubilee Hills",
    "Banjara Hills",
    "Kondapur",
    "Secunderabad",
  ],
  year: 2026,
};

export const nav = [
  { label: "Services", href: "#services" },
  { label: "Work", href: "#work" },
  { label: "About", href: "#about" },
  { label: "Process", href: "#process" },
  { label: "Insights", href: "#insights" },
  { label: "Contact", href: "#contact" },
];

export const hero = {
  eyebrow: "Branding & Digital Marketing Agency · Hyderabad",
  subline:
    "Xplode Creative Labs is a branding, design and digital marketing agency in Hyderabad. We help ambitious businesses look premium, stand out online and grow with creative that works.",
  // PLACEHOLDER figure: confirm before launch.
  trust: "Trusted by [50+] brands across Hyderabad and India",
};

// Text that rides along with the frame sequence. `at` is scroll progress
// through the hero (0–1): [fade-in start, fully in, fade-out start, gone].
export const heroBeats = [
  {
    at: [0.2, 0.25, 0.36, 0.41],
    label: "01 / The idea",
    lines: ["Where ideas collide.", "Brands explode."],
    accent: 1,
    body: "Brand thinking and marketing performance, under one roof.",
  },
  {
    at: [0.45, 0.5, 0.62, 0.67],
    label: "02 / The method",
    lines: ["Strategy-led design.", "Marketing that moves numbers."],
    accent: 1,
    body: "Every project starts with your business goal, your audience and your competitors. Not a mood board.",
  },
  {
    at: [0.72, 0.77, 0.9, 0.96],
    label: "03 / The result",
    lines: ["Brands that make noise.", "Results that make sense."],
    accent: 0,
    body: "Your logo, your website, your Instagram and your ads all tell the same story, and all work towards the same goal: growth.",
  },
] as const;

export const capabilities = [
  "Branding",
  "Design",
  "Digital",
  "Motion",
  "Strategy",
  "Web",
  "Packaging",
  "Print",
];

// PLACEHOLDER: add client logos (with permission) as
// { name: "Client", logo: "/clients/client.svg" }. While this is empty the
// strip under the hero shows the capabilities ticker instead.
export const clients: { name: string; logo: string }[] = [];

export const intro = {
  label: "Who we are",
  heading: "A creative lab built for brands that want more than “good enough”.",
  copy: "We're a team of strategists, designers, marketers and filmmakers based in Hyderabad. We bring brand thinking and marketing performance under one roof, so your logo, your website, your Instagram and your ads all tell the same story, and all work towards the same goal: growth.",
};

export const services = [
  {
    slug: "branding-agency-hyderabad",
    title: "Branding & Brand Identity",
    line: "A brand identity that looks premium, feels consistent and is built to last.",
    items: [
      "Brand strategy & positioning",
      "Brand naming & tagline",
      "Logo design",
      "Brand identity systems",
      "Brand colours & typography",
      "Visual identity guidelines (brand book)",
      "Brand stationery",
      "Social media brand direction",
      "Rebranding & brand refresh",
      "Brand voice & messaging",
    ],
  },
  {
    slug: "digital-marketing-agency-hyderabad",
    title: "Digital Marketing",
    line: "Marketing that brings in leads and sales, not just likes.",
    items: [
      "Social media management",
      "Performance marketing (Meta, Google, YouTube Ads)",
      "SEO & local SEO",
      "Content marketing & content calendars",
      "Influencer marketing",
      "WhatsApp & email marketing",
      "Google Business Profile management",
      "Online reputation management",
      "Lead generation campaigns & landing pages",
      "Analytics & monthly reporting",
    ],
  },
  {
    slug: "graphic-design-company-hyderabad",
    title: "Graphic Design",
    line: "Design that makes people stop scrolling and start paying attention.",
    items: [
      "Social media creatives & carousels",
      "Ad creatives (static and animated)",
      "Brochures, catalogues & company profiles",
      "Presentations & pitch decks",
      "Infographics",
      "Menu design",
      "Illustrations & icon sets",
      "Event & festival creatives",
    ],
  },
  {
    slug: "website-design-company-hyderabad",
    title: "Website Design & Development",
    line: "Fast, beautiful websites that turn visitors into customers.",
    items: [
      "UI/UX design",
      "Corporate & business websites",
      "E-commerce websites (Shopify, WooCommerce)",
      "Landing pages for ads",
      "WordPress & Webflow development",
      "Website redesign",
      "Speed, SEO & security optimisation",
      "Website maintenance & support (AMC)",
    ],
  },
  {
    slug: "print-design-hyderabad",
    title: "Print Solutions & Marketing Materials",
    line: "Print that feels as premium in the hand as your brand looks on screen.",
    items: [
      "Business cards, letterheads & envelopes",
      "Brochures, flyers & leaflets",
      "Catalogues & annual reports",
      "Posters, standees & banners",
      "Hoardings & outdoor media",
      "Corporate gifts & merchandise",
      "Print production management",
    ],
  },
  {
    slug: "video-production-hyderabad",
    title: "Video Production & Motion Graphics",
    line: "Videos that tell your story in seconds and stay in memory for years.",
    items: [
      "Brand films & corporate videos",
      "Ad films & product videos",
      "Reels & short-form content",
      "Motion graphics & explainer videos",
      "Logo animation",
      "Testimonial & interview videos",
      "Video editing & post-production",
      "AI-assisted video & visual production",
    ],
  },
  {
    slug: "packaging-design-hyderabad",
    title: "Packaging Design",
    line: "Packaging that wins the shelf and the unboxing moment.",
    items: [
      "Product packaging & labels",
      "Packaging range systems",
      "E-commerce & D2C unboxing kits",
      "Packaging mock-ups & 3D renders",
      "Print-ready files and vendor coordination",
    ],
  },
  {
    slug: "product-photography-hyderabad",
    title: "Photography",
    line: "Photos that make your product, food or team look their absolute best.",
    items: [
      "Product photography (e-commerce and catalogue)",
      "Food & restaurant photography",
      "Corporate & team portraits",
      "Interior & real estate photography",
      "Social media photo shoots",
    ],
  },
  {
    slug: "office-branding-signage-hyderabad",
    title: "Space & Event Branding",
    line: "Your brand, brought to life in the real world.",
    items: [
      "Office & retail interior branding",
      "Signage & wayfinding",
      "Exhibition stall design",
      "Event branding & backdrops",
      "Vehicle branding",
      "Launch event creatives",
    ],
  },
];

// PLACEHOLDER: swap for real case studies (image, client, result).
export const work = [
  {
    client: "[Client name]",
    tags: ["Branding", "Packaging"],
    result: "[3x] Instagram engagement in 90 days",
    frame: 36,
  },
  {
    client: "[Client name]",
    tags: ["Digital Marketing", "Web"],
    result: "[XX]% more enquiries in [X] months",
    frame: 118,
  },
  {
    client: "[Client name]",
    tags: ["Video", "Social"],
    result: "[X.X]M organic views on the launch film",
    frame: 172,
  },
  {
    client: "[Client name]",
    tags: ["Branding", "Print"],
    result: "[XX] outlets rebranded in [X] weeks",
    frame: 232,
  },
];

// PLACEHOLDER figures from the blueprint. Use only real numbers; delete this
// array to drop the section rather than inflate.
export const stats = [
  { value: 8, suffix: "+", label: "Years of creative experience" },
  { value: 250, suffix: "+", label: "Projects delivered" },
  { value: 50, suffix: "+", label: "Brands built and grown" },
  { value: 15, suffix: "+", label: "Industries served" },
];

export const reasons = [
  {
    title: "Strategy before design.",
    text: "Every project starts with your business goal, your audience and your competitors. Not a mood board.",
  },
  {
    title: "One team, every channel.",
    text: "Branding, design, web, video and marketing in one place. No briefing five vendors.",
  },
  {
    title: "Premium quality, practical pricing.",
    text: "Agency-level craft at budgets that make sense for growing businesses.",
  },
  {
    title: "Deadlines we keep.",
    text: "Clear timelines, a dedicated project manager and weekly updates on WhatsApp.",
  },
  {
    title: "Results you can measure.",
    text: "Monthly reports with real numbers: reach, leads, sales, cost per lead.",
  },
];

export const process = [
  { title: "Discover", text: "We learn your business, audience and goals." },
  { title: "Strategy", text: "We define positioning, message and plan." },
  { title: "Create", text: "We design, write, shoot and build." },
  { title: "Launch", text: "We take it live across every channel." },
  { title: "Grow", text: "We track, report and improve every month." },
];

export const industries = [
  "Real estate & construction",
  "Restaurants, cafés & cloud kitchens",
  "Healthcare & clinics",
  "Education & coaching",
  "Fashion & lifestyle",
  "FMCG & D2C products",
  "Startups & tech",
  "Interiors & architecture",
  "Hospitality & events",
  "Manufacturing & B2B",
];

// PLACEHOLDER: real client testimonials only.
export const testimonials = [
  {
    quote:
      "[Client quote goes here. Two or three sentences, in their words, about what changed after working with Xplode.]",
    name: "[Client name]",
    role: "[Role], [Company]",
  },
  {
    quote:
      "[Second client quote. Ideally one that mentions a number: leads, sales, footfall or followers.]",
    name: "[Client name]",
    role: "[Role], [Company]",
  },
  {
    quote:
      "[Third client quote. A line about the process works well here: timelines, updates, how the team was to work with.]",
    name: "[Client name]",
    role: "[Role], [Company]",
  },
];

// PLACEHOLDER: real Google Business Profile rating + link.
export const googleRating = { score: "[4.9]", reviews: "[XX]" };

export const insights = [
  {
    category: "Branding",
    title: "How much does a logo design cost in Hyderabad? (2026 guide)",
  },
  {
    category: "Strategy",
    title: "Branding vs marketing: what your business needs first",
  },
  {
    category: "Branding",
    title: "10 signs it's time to rebrand your business",
  },
];

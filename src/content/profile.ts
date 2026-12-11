// Everything the public site says lives here. Edit this file to change copy,
// clients, images or contact details. Images live in /public/work.

export const brand = {
  // Change this to your studio / team name. `wordmark` is how the logo sets
  // it: [regular part, bold part, lighter suffix].
  name: "ProCrew Digital",
  wordmark: ["Pro", "Crew", "Digital"] as [string, string, string],
  founder: "Dheeraj Kumar Rana",
  tagline: "Web · Social Media · Marketing",
};

export const profile = {
  name: brand.founder,
  email: "dheerajkumarrana9717@gmail.com",
  phone: "+91 95990 94293",
  whatsapp: "https://wa.me/919599094293",
  linkedin: "https://www.linkedin.com/in/dheeraj-kumar-rana",
  github: "https://github.com/DheerajKumarRana",
  instagram: "",
  location: "Delhi NCR, India",
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL || "https://dheerajkumarrana.site",
  // Optional Calendly / Cal.com link for "Book a call". Empty = scroll to the contact form.
  bookingUrl: process.env.NEXT_PUBLIC_BOOKING_URL || "",
};

export const hero = {
  lines: ["Agency Quality.", "Freelance Pricing.", "Real Results."],
  proof: "30+ live projects delivered",
  intro:
    "We're working professionals from multinational companies and top marketing agencies, building websites, social media and marketing for growing brands.",
  // Screenshots in the tilted 3D wall beside the hero (three columns of five).
  wall: [
    "/work/woofandcook.jpg", "/work/sindoor.jpg", "/work/marvac.jpg", "/work/caraterati.jpg", "/work/fouratoms.jpg",
    "/work/handscarpets.jpg", "/work/twozero.jpg", "/work/getjimmys.jpg", "/work/bellaluce.jpg", "/work/berrieswala.jpg",
    "/work/nimiraa.jpg", "/work/donmiller.jpg", "/work/rajwada.jpg", "/work/musclemind.jpg", "/work/etherealtouch.jpg",
  ],
  // Numbers that count up beside the call to action.
  stats: [
    { value: 30, suffix: "+", label: "Live projects" },
    { value: 3, suffix: "", label: "Countries served" },
  ],
  // Three promises along the bottom of the hero.
  features: [
    { icon: "team", text: "Professionals from MNCs & top agencies" },
    { icon: "price", text: "Fixed price, no agency markup" },
    { icon: "support", text: "20 days free support after launch" },
  ] as { icon: "team" | "price" | "support"; text: string }[],
};

export const about = {
  statement:
    "We're a team of working professionals from big multinational companies and marketing agencies, working freelance to give you the same services at a lower price.",
  image: "/about/team.jpg",
  // Companies the team has worked at, shown on hover over the team photo.
  // Optional `logo`: path to an SVG/PNG in /public (e.g. "/logos/tcs.svg");
  // without one, the circle shows the company's initials.
  companies: [
    { name: "GlobalLogic", initials: "GL", color: "#F26B21" },
    { name: "Swiss Beauty", initials: "SB", color: "#111111" },
    { name: "Ghar Soaps", initials: "GS", color: "#2E7D4F" },
    { name: "Astrotalk", initials: "AT", color: "#F5A300" },
    { name: "TCS", initials: "TCS", color: "#2B3990" },
    { name: "Infosys", initials: "In", color: "#007CC3" },
  ] as { name: string; initials: string; color: string; logo?: string }[],
};

// "Our flow which saves money": same trust, same product, lower price.
export const flow = {
  traditional: ["You", "Agency / company", "Working professionals", "Final product"],
  ours: ["You", "Working professionals", "Final product"],
  points: ["Same trust", "Same quality product", "Lower price, no agency markup"],
};

export type ServiceMock = "web" | "social" | "marketing";
export const services: {
  title: string;
  body: string;
  points: string[];
  mock: ServiceMock;
  tint: string;
}[] = [
  {
    title: "Web Development",
    body: "Shopify stores, custom websites and web apps that load fast and turn visitors into customers.",
    points: ["Shopify & custom stores", "Next.js websites & web apps", "Speed, SEO & conversion fixes"],
    mock: "web",
    tint: "bg-pastel-sky",
  },
  {
    title: "Social Media",
    body: "Content, design and page management that keeps your brand consistent and growing every week.",
    points: ["Content calendars & posts", "Reels & creatives", "Profile and page management"],
    mock: "social",
    tint: "bg-pastel-lavender",
  },
  {
    title: "Marketing",
    body: "Campaigns that bring the right people to your brand and turn them into paying customers.",
    points: ["Meta & Google ads", "Email & WhatsApp marketing", "Reporting you can understand"],
    mock: "marketing",
    tint: "bg-pastel-mint",
  },
];

export const steps = [
  { title: "Share your goals", body: "Tell us about your brand and what you need. We reply within a day.", tint: "bg-pastel-lime" },
  { title: "Get a fixed plan", body: "A clear scope, timeline and fixed price, with no hidden costs.", tint: "bg-pastel-lavender" },
  { title: "Track the progress", body: "See your project move forward with regular previews and updates.", tint: "bg-pastel-mint" },
  { title: "Launch & support", body: "We go live on time, then support you for 20 days after completion.", tint: "bg-pastel-yellow" },
];

// "Why choose us": hovering a point opens it and swaps the image beside it.
export const reasons: {
  title: string;
  value: string;
  body: string;
  image: string;
  card: { label: string; status: string };
}[] = [
  {
    title: "Visible results",
    value: "30+",
    body: "Live websites and stores delivered for brands across fashion, jewellery, home, pet care and more.",
    image: "/work/caraterati.jpg",
    card: { label: "Caraterati", status: "Live store" },
  },
  {
    title: "On-time delivery",
    value: "Fixed dates",
    body: "Every project runs on agreed milestones, so you always know what ships and when.",
    image: "/work/woofandcook.jpg",
    card: { label: "Woof & Cook", status: "Delivered on time" },
  },
  {
    title: "20 days support",
    value: "20 days",
    body: "Free support after project completion for fixes, tweaks and questions.",
    image: "/work/marvac.jpg",
    card: { label: "Marvac", status: "Support included" },
  },
  {
    title: "Lower price, same quality",
    value: "No markup",
    body: "You work directly with the professionals doing the work, without agency overheads.",
    image: "/work/sindoor.jpg",
    card: { label: "Sindoor Saubhagya", status: "Direct with the team" },
  },
];

// Testimonials. Add real quotes (with permission) in `quote`, and the person's
// name and role. Cards without a quote show the project summary instead.
export type Client = {
  name: string;
  service: string;
  summary: string;
  url?: string;
  image?: string;
  quote?: string;
  person?: string;
  role?: string;
  // Set for clients outside India: they appear under the "International" tab.
  country?: string;
};

export const clients: Client[] = [
  {
    name: "Berrieswala",
    service: "Web development",
    summary: "Bold, playful Shopify store for a small-batch berries and orchard fruit brand.",
    url: "https://berrieswala.com/",
    image: "/work/berrieswala.jpg",
  },
  {
    name: "Four Atoms",
    service: "Web development",
    summary: "Premium Shopify store for effervescent tablets and wellness supplements, with a build-your-box flow.",
    url: "https://fouratoms.in/",
    image: "/work/fouratoms.jpg",
  },
  {
    name: "Caraterati",
    service: "Web development",
    summary: "Luxury Shopify storefront for a fine jewellery house with a 400-year legacy.",
    url: "https://caraterati.com/",
    image: "/work/caraterati.jpg",
  },
  {
    name: "Spiral Financial Services",
    service: "Web development",
    summary: "Website for an insurance and loan advisory firm, built to turn visitors into consultation bookings.",
    url: "https://spiralfinancialservices.com/",
    image: "/work/spiral.jpg",
  },
  {
    name: "Woof & Cook",
    service: "Web development",
    summary: "Shopify store with a custom product and dosage calculator built into the buying journey.",
    url: "https://www.woofandcook.com/",
    image: "/work/woofandcook.jpg",
  },
  {
    name: "Sindoor Saubhagya",
    service: "Web development",
    summary: "A live matrimony platform built on Next.js with a secure, scalable Supabase backend.",
    url: "https://sindoorsaubhagya.com/",
    image: "/work/sindoor.jpg",
  },
  {
    name: "Marvac",
    service: "Web development",
    summary: "Shopify storefront for professional grooming and styling tools.",
    url: "https://marvac.in/",
    image: "/work/marvac.jpg",
  },
  {
    name: "Ethereal Touch",
    service: "Web development",
    summary: "Shopify store for a made-in-India skincare and haircare brand, with bestsellers and combos up front.",
    url: "https://etherealtouch.in/",
    image: "/work/etherealtouch.jpg",
  },
  {
    name: "Floor & Furnishings",
    service: "Web development",
    summary: "Shopify store for rugs, sofas and upholstery fabrics, with trade and design partnerships.",
    url: "https://floorandfurnishings.in/",
    image: "/work/floorandfurnishings.jpg",
  },
  {
    name: "Nimiraa",
    service: "Web development",
    summary: "Shopify store for lightweight 9KT gold jewellery, made for everyday wear and gifting.",
    url: "https://nimiraa.com/",
    image: "/work/nimiraa.jpg",
  },
  {
    name: "Diamond Lleaf",
    service: "Web development",
    summary: "Elegant Shopify store for fine diamond jewellery, with virtual appointments and shop-by-price.",
    url: "https://diamondlleaf.com/",
    image: "/work/diamondleaf.jpg",
  },
  {
    name: "Nutado",
    service: "Web development",
    summary: "Shopify store for premium dry fruits, nuts and seeds, with festive gifting, combos and bulk orders.",
    url: "https://www.nutadoworld.com/",
    image: "/work/nutado.jpg",
  },
  {
    name: "PawPlay",
    service: "Web development",
    summary: "Playful Shopify store for medical-grade rubber dog toys, chews and slow feeders, with combos up front.",
    url: "https://pawplay.in/",
    image: "/work/pawplay.jpg",
  },
  {
    name: "The Oxy Shop",
    service: "Web development",
    summary: "Bold Shopify store for Oxypop, an everyday herbal energy pick-me-up, with founder stories and flavours.",
    url: "https://theoxyshop.com/",
    image: "/work/oxyshop.jpg",
  },
  {
    name: "Goddoer",
    service: "Web development",
    summary: "Streetwear Shopify store for faith-inspired baseball caps, with viral drops and best sellers.",
    url: "https://goddoer.in/",
    image: "/work/goddoer.jpg",
  },
  {
    name: "Pure Sightt",
    service: "Web development",
    summary: "Shopify store and booking site for a tarot reader and spiritual wellness coach, with crystals shopped by purpose.",
    url: "https://puresightt.in/",
    image: "/work/puresightt.jpg",
  },
  {
    name: "The Elite Crest",
    service: "Web development",
    summary: "Next.js website for a podcast on real stories of Indian entrepreneurs, with episodes, guest and sponsor sign-ups.",
    url: "https://www.theelitecrest.com/",
    image: "/work/elitecrest.jpg",
  },
  {
    name: "The Scarf",
    service: "Web development",
    summary: "Shopify store for a Kuwaiti modest-fashion label: hijabs, clothing, accessories and fragrances.",
    url: "https://thescarfkw.com/",
    image: "/work/thescarf.jpg",
    country: "Kuwait",
  },
  {
    name: "Alessa Med",
    service: "Web development",
    summary: "Bilingual English and Arabic online store for a Kuwaiti medical and home health equipment retailer.",
    url: "https://www.alessaonline.com/",
    image: "/work/alessa.jpg",
    country: "Kuwait",
  },
  {
    name: "Two Zero Club",
    service: "Web development",
    summary: "Headless Shopify store for art prints, posters, phone cases and home decor.",
    url: "https://www.twozeroclub.com/",
    image: "/work/twozero.jpg",
    country: "Canada",
  },
  {
    name: "Supply Square",
    service: "Web development",
    summary: "Shopify store for a wholesale supplier, with bulk enquiries and Canada-wide delivery.",
    url: "https://supplysquare.ca/",
    image: "/work/supplysquare.jpg",
    country: "Canada",
  },
];

// "What we deliver" list. Hovering a service shows client work built with it.
// Items without an image show a sample visual: add real social media or
// marketing work here (image + client) when you have it.
export type Capability = { name: string; image?: string; client?: string; mock?: ServiceMock };
export const capabilities: Capability[] = [
  { name: "Web Development", image: "/work/caraterati.jpg", client: "Caraterati" },
  { name: "Social Media Management", mock: "social" },
  { name: "Performance Marketing & Ads", mock: "marketing" },
];

export const recentWork = [
  { name: "The Elite Crest", tag: "Next.js website", url: "https://www.theelitecrest.com/", image: "/work/elitecrest.jpg" },
  { name: "Nutado", tag: "Shopify store", url: "https://www.nutadoworld.com/", image: "/work/nutado.jpg" },
  { name: "PawPlay", tag: "Shopify store", url: "https://pawplay.in/", image: "/work/pawplay.jpg" },
  { name: "The Oxy Shop", tag: "Shopify store", url: "https://theoxyshop.com/", image: "/work/oxyshop.jpg" },
  { name: "Goddoer", tag: "Shopify store", url: "https://goddoer.in/", image: "/work/goddoer.jpg" },
  { name: "Pure Sightt", tag: "Shopify store", url: "https://puresightt.in/", image: "/work/puresightt.jpg" },
  { name: "Two Zero Club", tag: "Headless Shopify", url: "https://www.twozeroclub.com/", image: "/work/twozero.jpg" },
  { name: "Get Jimmys", tag: "Shopify store", url: "https://www.getjimmys.in/", image: "/work/getjimmys.jpg" },
  { name: "Hands Carpets", tag: "Shopify store", url: "https://handscarpets.com/", image: "/work/handscarpets.jpg" },
  { name: "BellaLuce", tag: "Shopify store", url: "https://thebellaluce.com/", image: "/work/bellaluce.jpg" },
  { name: "Don Miller", tag: "Shopify store", url: "https://www.donmiller.in/", image: "/work/donmiller.jpg" },
  { name: "Rajwada", tag: "Shopify store", url: "https://rajwadatfs.com/", image: "/work/rajwada.jpg" },
  { name: "Nimiraa", tag: "Shopify store", url: "https://nimiraa.com/", image: "/work/nimiraa.jpg" },
  { name: "CozyCabz", tag: "Web app", url: "https://www.cozycabz.com/", image: "/work/cozycabz.jpg" },
  { name: "AquaEasy", tag: "Shopify store", url: "https://aquaeasypurifier.com/", image: "/work/aquaeasy.jpg" },
  { name: "Berrieswala", tag: "Shopify store", url: "https://berrieswala.com/", image: "/work/berrieswala.jpg" },
  { name: "Four Atoms", tag: "Shopify store", url: "https://fouratoms.in/", image: "/work/fouratoms.jpg" },
  { name: "Caraterati", tag: "Shopify store", url: "https://caraterati.com/", image: "/work/caraterati.jpg" },
  { name: "Spiral Financial Services", tag: "React website", url: "https://spiralfinancialservices.com/", image: "/work/spiral.jpg" },
];

// Every client site for the gliding work gallery: recent work first, then the
// rest of the client list. Summaries and countries come from `clients`.
export const workSites = [
  ...recentWork.map((w) => {
    const c = clients.find((c) => c.name === w.name);
    return { ...w, summary: c?.summary, country: c?.country };
  }),
  ...clients
    .filter((c) => c.url && c.image && !recentWork.some((w) => w.name === c.name))
    .map((c) => ({
      name: c.name,
      url: c.url!,
      image: c.image!,
      summary: c.summary,
      country: c.country,
      tag: /next\.js/i.test(c.summary) ? "Web app" : /shopify/i.test(c.summary) ? "Shopify store" : /store/i.test(c.summary) ? "Online store" : "Website",
    })),
];

export const faqs = [
  {
    q: "How can you charge less than an agency?",
    a: "You work directly with the professionals who would do the work at an agency, without the agency's overheads and markup. Same skills, same quality, lower price.",
  },
  {
    q: "What does the 20 days of support include?",
    a: "For 20 days after your project is completed, we fix bugs, make small tweaks and answer questions at no extra cost.",
  },
  {
    q: "How long does a project take?",
    a: "Small updates take a few days. A new website or store usually takes 2–5 weeks. You get a fixed timeline before we start.",
  },
  {
    q: "Do you work with brands outside India?",
    a: "Yes. We work with clear written updates and schedule calls in your time zone.",
  },
];

// Instagram accounts we create content for and manage. Shown in the
// "Social media work" section. `category` is optional (a small label).
export type SocialAccount = { name: string; handle: string; category?: string };
export const socialWork: SocialAccount[] = [
  { name: "Dulnair", handle: "dulnair" },
  { name: "Kanishq Jewellers", handle: "kanishq_jewellers", category: "Jewellery" },
  { name: "Lagan Sweets", handle: "lagan_sweets", category: "Sweets" },
  { name: "Dream Photography", handle: "dreamphotography.kaju", category: "Photography" },
  { name: "Ashesh Jewels", handle: "asheshjewels", category: "Jewellery" },
  { name: "Glupac", handle: "glupac_" },
  { name: "Shreeje Netra Arogyam", handle: "shreejeenetraarogyam", category: "Eye care" },
  { name: "Career Jaano", handle: "careerjaano", category: "Career guidance" },
  { name: "Ethereal Touch", handle: "etherealtouchbysiya", category: "Skincare" },
  { name: "Sunrise International School", handle: "sunrise_international.school", category: "Education" },
  { name: "Arcilla Ceramique", handle: "arcillaceramique", category: "Ceramics" },
];

// ─────────────────────────── Pricing page ───────────────────────────
// Every price lives here. `inr` / `usd` are the starting prices shown with
// the currency switch; set `custom: true` to show "Custom" instead of a number.
// `period` is shown after the price (e.g. "/month"); leave empty for one-time.
export type Plan = {
  name: string;
  blurb: string;
  inr: number;
  usd: number;
  from?: boolean;
  custom?: boolean;
  period?: string;
  timeline: string;
  features: string[];
  popular?: boolean;
};
export type PricingGroup = {
  id: "web" | "social" | "marketing";
  label: string;
  // Matches an option in the contact form's "What do you need?" list.
  service: string;
  intro: string;
  note: string;
  plans: Plan[];
};

export const pricing: PricingGroup[] = [
  {
    id: "web",
    label: "Web Development",
    service: "Website / Shopify store",
    intro: "One-time price for a fast, mobile-first website or store, with 20 days of free support after launch.",
    note: "Domain, hosting, paid themes and paid apps are billed at cost by the provider, with no markup from us.",
    plans: [
      {
        name: "Starter Website",
        blurb: "A clean business website that builds trust and brings enquiries.",
        inr: 14999,
        usd: 249,
        timeline: "1–2 weeks",
        features: [
          "Up to 5 pages",
          "Mobile-first, fast-loading design",
          "Contact form & WhatsApp button",
          "Basic on-page SEO",
          "Google Analytics setup",
          "20 days free support",
        ],
      },
      {
        name: "Shopify Store",
        blurb: "A complete online store, ready to take orders from day one.",
        inr: 29999,
        usd: 499,
        popular: true,
        timeline: "2–3 weeks",
        features: [
          "Premium theme setup & customisation",
          "Up to 30 products uploaded",
          "Payments, shipping & taxes configured",
          "Essential apps (reviews, WhatsApp, upsell)",
          "Speed & SEO optimisation",
          "Store training video",
          "20 days free support",
        ],
      },
      {
        name: "Custom Website / Web App",
        blurb: "Custom features, dashboards and integrations built on Next.js.",
        inr: 59999,
        usd: 999,
        from: true,
        timeline: "4–6 weeks",
        features: [
          "Custom design, no templates",
          "Next.js frontend, CMS or database",
          "Logins, bookings, calculators & more",
          "Third-party & payment integrations",
          "Headless Shopify available",
          "20 days free support",
        ],
      },
    ],
  },
  {
    id: "social",
    label: "Social Media",
    service: "Social media management",
    intro: "Monthly plans for content that keeps your brand consistent and growing. Cancel any month.",
    note: "Plans are monthly with no lock-in. Product shoots and influencer fees are quoted separately.",
    plans: [
      {
        name: "Starter",
        blurb: "Stay active and consistent on one platform.",
        inr: 9999,
        usd: 179,
        period: "/month",
        timeline: "Live in 7 days",
        features: [
          "12 posts a month (incl. 4 reels)",
          "1 platform (Instagram or Facebook)",
          "Monthly content calendar",
          "Captions & hashtag research",
          "Profile & highlight setup",
        ],
      },
      {
        name: "Growth",
        blurb: "Content and page management that grows your audience.",
        inr: 17999,
        usd: 299,
        period: "/month",
        popular: true,
        timeline: "Live in 7 days",
        features: [
          "20 posts a month (incl. 8 reels)",
          "Instagram + Facebook",
          "Weekly stories",
          "Comment & DM management",
          "Monthly performance report",
          "Competitor & trend research",
        ],
      },
      {
        name: "Premium",
        blurb: "A full social team for brands that post every day.",
        inr: 29999,
        usd: 499,
        period: "/month",
        timeline: "Live in 7 days",
        features: [
          "30 posts a month (incl. 12 reels)",
          "Up to 3 platforms",
          "Daily stories",
          "Shoot planning & reel scripts",
          "Community management",
          "Monthly strategy call",
        ],
      },
    ],
  },
  {
    id: "marketing",
    label: "Marketing",
    service: "Marketing & ads",
    intro: "Monthly management fee for ads that bring paying customers, with reports you can understand.",
    note: "Ad spend is paid directly to Meta or Google from your own account. Our fee covers strategy, setup and management.",
    plans: [
      {
        name: "Starter Ads",
        blurb: "Get your first profitable campaigns running on Meta.",
        inr: 9999,
        usd: 179,
        period: "/month",
        timeline: "Live in 5 days",
        features: [
          "Meta ads (Facebook & Instagram)",
          "Ad spend up to ₹50,000 a month",
          "Pixel & conversion tracking setup",
          "2 campaigns, 4 ad creatives",
          "Monthly report",
        ],
      },
      {
        name: "Growth Ads",
        blurb: "Meta and Google working together to scale your sales.",
        inr: 19999,
        usd: 349,
        period: "/month",
        popular: true,
        timeline: "Live in 7 days",
        features: [
          "Meta + Google ads",
          "Ad spend up to ₹2,00,000 a month",
          "Retargeting & lookalike audiences",
          "8 ad creatives, A/B tested",
          "Email or WhatsApp follow-ups",
          "Fortnightly reports",
        ],
      },
      {
        name: "Scale",
        blurb: "Full-funnel performance marketing for larger budgets.",
        inr: 0,
        usd: 0,
        custom: true,
        period: "",
        timeline: "Custom plan",
        features: [
          "All channels incl. YouTube",
          "Any ad spend",
          "Full-funnel strategy",
          "Landing page optimisation",
          "Weekly reports & calls",
        ],
      },
    ],
  },
];

// Shown under every plan on the pricing page.
export const pricingIncludes = [
  { title: "Fixed price", body: "The price we agree is the price you pay. No hidden costs." },
  { title: "Direct with the team", body: "Talk to the professionals doing the work, not a middle-man." },
  { title: "20 days free support", body: "Fixes, tweaks and questions covered after every project." },
  { title: "You own everything", body: "Your website, accounts, ad accounts and content stay yours." },
];

export const pricingAddons: { name: string; inr: number; usd: number; unit?: string }[] = [
  { name: "Logo & brand kit", inr: 4999, usd: 99 },
  { name: "Extra website page", inr: 1499, usd: 29, unit: "/page" },
  { name: "Product upload", inr: 99, usd: 2, unit: "/product" },
  { name: "Monthly website care & updates", inr: 2999, usd: 59, unit: "/month" },
  { name: "SEO (monthly)", inr: 7999, usd: 149, unit: "/month" },
  { name: "Extra reel", inr: 999, usd: 19, unit: "/reel" },
];

export const pricingFaqs = [
  {
    q: "Are these prices final?",
    a: "They are starting prices for the scope listed. After a short call we send a fixed quote for your exact needs, and that quote never changes.",
  },
  {
    q: "How do payments work?",
    a: "Projects are paid 50% to start and 50% before launch. Monthly plans are paid at the start of each month.",
  },
  {
    q: "Can I combine services?",
    a: "Yes. Brands taking a website with social media or marketing get a combined quote at a lower total price.",
  },
  {
    q: "Is there a lock-in on monthly plans?",
    a: "No. Social media and marketing plans run month to month, and you can pause or cancel before the next month.",
  },
];

// ─────────────────────────── Services page ───────────────────────────
// One entry per tab on /services (the id matches the pricing tab, so prices
// and links line up). `icon` names map to icons in services-explorer.tsx.
export type ServiceIcon =
  | "bag" | "layout" | "code" | "layers" | "gauge" | "wrench"
  | "calendar" | "images" | "reel" | "profile" | "chat" | "chart"
  | "megaphone" | "search" | "repeat" | "mail" | "target" | "click";
export type ServiceDetail = {
  id: "web" | "social" | "marketing";
  title: string;
  short: string;
  tagline: string;
  body: string;
  mock: ServiceMock;
  tint: string;
  stats: { value: string; label: string }[];
  offerings: { icon: ServiceIcon; title: string; body: string }[];
  process: { title: string; body: string }[];
  tools: string[];
  bestFor: string[];
};

export const serviceDetails: ServiceDetail[] = [
  {
    id: "web",
    title: "Web Development",
    short: "Websites, Shopify stores & web apps",
    tagline: "Websites and stores that load fast and sell.",
    body: "From a five-page business site to a custom Shopify or Next.js build, we design and develop websites that look premium, work on every phone and turn visitors into enquiries and orders.",
    mock: "web",
    tint: "bg-pastel-sky",
    stats: [
      { value: "30+", label: "Live sites" },
      { value: "3", label: "Countries" },
      { value: "2–5 wks", label: "Typical build" },
    ],
    offerings: [
      { icon: "bag", title: "Shopify Stores", body: "Theme setup and customisation, apps, payments and shipping, ready to take orders." },
      { icon: "layout", title: "Business Websites", body: "Clean, mobile-first websites that build trust and bring in enquiries." },
      { icon: "code", title: "Custom Web Apps", body: "Next.js apps with logins, dashboards, bookings, calculators and databases." },
      { icon: "layers", title: "Headless Commerce", body: "Your Shopify backend with a custom, lightning-fast storefront on top." },
      { icon: "gauge", title: "Speed & SEO", body: "Core Web Vitals, technical SEO and conversion fixes for existing sites." },
      { icon: "wrench", title: "Care & Maintenance", body: "Monthly updates, fixes, new sections and backups, so your site stays fresh." },
    ],
    process: [
      { title: "Plan", body: "Goals, pages and features agreed in a fixed scope." },
      { title: "Design", body: "A preview of your homepage before we build." },
      { title: "Build", body: "Development with regular previews you can click through." },
      { title: "Launch", body: "Go live, then 20 days of free support." },
    ],
    tools: ["Shopify", "Next.js", "React", "Tailwind CSS", "Supabase", "Vercel", "Figma"],
    bestFor: ["D2C & fashion brands", "Jewellers", "Clinics & services", "Startups", "Wholesale & B2B"],
  },
  {
    id: "social",
    title: "Social Media",
    short: "Content, reels & page management",
    tagline: "A feed that looks premium and keeps growing.",
    body: "We plan, design and publish your content every month: posts, carousels, reels and stories in your brand's style, with captions and hashtags done for you and a report on what's working.",
    mock: "social",
    tint: "bg-pastel-lavender",
    stats: [
      { value: "11", label: "Brands managed" },
      { value: "30", label: "Posts / month max" },
      { value: "7 days", label: "To go live" },
    ],
    offerings: [
      { icon: "calendar", title: "Content Calendar", body: "A monthly plan of posts and themes, approved by you before anything goes live." },
      { icon: "images", title: "Posts & Carousels", body: "On-brand creatives and carousels designed to be saved and shared." },
      { icon: "reel", title: "Reels & Short Video", body: "Scripts, editing, trending audio and covers for reels that reach new people." },
      { icon: "profile", title: "Profile Management", body: "Bio, highlights, grid and links set up so visitors become followers." },
      { icon: "chat", title: "Community Management", body: "Replies to comments and DMs, so no customer question goes unanswered." },
      { icon: "chart", title: "Monthly Reports", body: "Reach, engagement and follower growth explained in plain language." },
    ],
    process: [
      { title: "Research", body: "Your brand, audience and competitors." },
      { title: "Plan", body: "A monthly calendar for your approval." },
      { title: "Create & post", body: "Designs, reels and captions, published on time." },
      { title: "Report", body: "What worked, and what we'll do next month." },
    ],
    tools: ["Instagram", "Facebook", "LinkedIn", "YouTube Shorts", "Meta Business Suite", "Canva", "Premiere Pro"],
    bestFor: ["Jewellers", "Food & sweets", "Schools", "Clinics", "Beauty & skincare", "Local businesses"],
  },
  {
    id: "marketing",
    title: "Marketing",
    short: "Meta & Google ads, email & WhatsApp",
    tagline: "Ads that bring paying customers, not just clicks.",
    body: "We set up tracking, launch and test campaigns on Meta and Google, and follow up with email and WhatsApp, then show you exactly what your money brought back.",
    mock: "marketing",
    tint: "bg-pastel-mint",
    stats: [
      { value: "Meta + Google", label: "Ad platforms" },
      { value: "5 days", label: "To first campaign" },
      { value: "Monthly", label: "No lock-in" },
    ],
    offerings: [
      { icon: "megaphone", title: "Meta Ads", body: "Facebook and Instagram campaigns for sales, leads and store visits." },
      { icon: "search", title: "Google Ads", body: "Search, Shopping and Performance Max to catch people ready to buy." },
      { icon: "repeat", title: "Retargeting", body: "Bring back visitors who looked but didn't buy, with the right offer." },
      { icon: "mail", title: "Email & WhatsApp", body: "Welcome, abandoned-cart and offer messages that bring repeat orders." },
      { icon: "target", title: "Tracking & Analytics", body: "Pixel, conversions API, GA4 and Tag Manager set up properly." },
      { icon: "click", title: "Landing Pages", body: "Focused pages for each campaign, built to convert ad clicks." },
    ],
    process: [
      { title: "Audit", body: "Goals, budget and what's working today." },
      { title: "Set up", body: "Tracking, audiences and creatives." },
      { title: "Launch & test", body: "Campaigns live, ads A/B tested." },
      { title: "Scale", body: "More budget to what works, reported clearly." },
    ],
    tools: ["Meta Ads Manager", "Google Ads", "GA4", "Tag Manager", "Shopify Email", "WhatsApp Business"],
    bestFor: ["Online stores", "Lead generation", "Local services", "Launches & sales", "Education"],
  },
];

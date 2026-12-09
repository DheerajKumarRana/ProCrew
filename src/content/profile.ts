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
  proof: "20+ live projects delivered",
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
    { value: 20, suffix: "+", label: "Live projects" },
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
    value: "20+",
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
  { name: "Spiral Financial Services", tag: "Website", url: "https://spiralfinancialservices.com/", image: "/work/spiral.jpg" },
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

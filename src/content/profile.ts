// Everything the public site says lives here. Edit this file to change copy,
// clients, images or contact details. Images live in /public/work.

export const brand = {
  // Change this to your studio / team name. `wordmark` is how the logo sets
  // it: [regular part, bold part, lighter suffix].
  name: "Snapp",
  wordmark: ["", "Snapp", ""] as [string, string, string],
  founder: "Dheeraj Kumar Rana",
  /** Shown in the footer as "Founded by". */
  founders: ["Dheeraj Rana", "Jatin Bajaj"],
  tagline: "Web · Social Media · Marketing",
};

// Flip to true to show the Pricing page and all links to it again.
export const showPricing = false;

export const profile = {
  name: brand.founder,
  email: "teamsnappsupport@gmail.com",
  phone: "+91 92208 86339",
  whatsapp: "https://wa.me/919220886339",
  linkedin: "https://www.linkedin.com/in/dheeraj-kumar-rana",
  github: "https://github.com/DheerajKumarRana",
  instagram: "",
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
  // Companies the team has worked at, listed under the team photo.
  // Optional `logo`: path to an SVG/PNG in /public (e.g. "/logos/tcs.svg");
  // without one, the company name is shown in its colour.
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

export type ServiceMock = "web" | "social" | "marketing" | "seo";
export type ServiceId = "social" | "marketing" | "web" | "seo";
// Homepage service cards. `photo` (a real photo in /public/services) replaces
// the drawn mockup when set.
export const services: {
  id: ServiceId;
  title: string;
  body: string;
  points: string[];
  mock: ServiceMock;
  photo?: string;
  tint: string;
}[] = [
  {
    id: "social",
    title: "Social Media",
    body: "Content, reels and page management that keep your brand consistent and growing every week.",
    points: ["Content calendars & posts", "Reels & creatives", "Profile and page management"],
    mock: "social",
    tint: "bg-pastel-lavender",
  },
  {
    id: "marketing",
    title: "Performance Marketing",
    body: "Meta and Google ad campaigns that bring the right people to your brand and turn them into customers.",
    points: ["Meta & Google ads", "Email & WhatsApp marketing", "Reporting you can understand"],
    mock: "marketing",
    tint: "bg-pastel-mint",
  },
  {
    id: "web",
    title: "Web Development",
    body: "Shopify stores, custom websites and web apps that load fast and turn visitors into customers.",
    points: ["Shopify & custom stores", "Next.js websites & web apps", "Speed & conversion fixes"],
    mock: "web",
    tint: "bg-pastel-sky",
  },
  {
    id: "seo",
    title: "SEO",
    body: "Rank higher on Google and get found by customers already searching for what you sell.",
    points: ["Technical & on-page SEO", "Local SEO & Google Business", "Content & monthly reports"],
    mock: "seo",
    tint: "bg-pastel-yellow",
  },
];

// "How we work": four steps per service, picked with a switch on the homepage.
// `status` and `done` label the small sketches inside steps 3 and 4.
export type StepSet = {
  id: ServiceId;
  label: string;
  plan: { title: string; chips: string[]; foot: string };
  status: { title: string; stages: string[] };
  done: { title: string; note: string };
  steps: { title: string; body: string; tint: string }[];
};
const tints = ["bg-pastel-lime", "bg-pastel-lavender", "bg-pastel-mint", "bg-pastel-yellow"];
const withTints = (steps: { title: string; body: string }[]) => steps.map((s, i) => ({ ...s, tint: tints[i] }));

export const stepSets: StepSet[] = [
  {
    id: "social",
    label: "Social Media",
    plan: { title: "Content calendar", chips: ["Wk 1", "Wk 2", "Wk 3", "Wk 4"], foot: "Fixed monthly fee" },
    status: { title: "This month's content", stages: ["Plan", "Create", "Approve", "Post"] },
    done: { title: "Monthly report sent", note: "Reach & followers growing" },
    steps: withTints([
      { title: "Share your brand", body: "Tell us about your brand, audience and goals. We reply within a day." },
      { title: "Get a content plan", body: "A monthly calendar of posts and reels, for a fixed monthly fee." },
      { title: "Approve & we post", body: "You approve the content; we design, publish and manage your pages." },
      { title: "Grow every month", body: "A monthly report on reach and followers, and a sharper plan for next month." },
    ]),
  },
  {
    id: "marketing",
    label: "Marketing",
    plan: { title: "Campaign plan", chips: ["Audit", "Track", "Ads", "Scale"], foot: "Fixed monthly fee" },
    status: { title: "Campaign status", stages: ["Setup", "Launch", "Test", "Scale"] },
    done: { title: "Report ready", note: "Leads & sales tracked" },
    steps: withTints([
      { title: "Share your goals", body: "Tell us your product, budget and ideal customers. We reply within a day." },
      { title: "Get a campaign plan", body: "Audiences, ad creatives and tracking planned, for a fixed monthly fee." },
      { title: "Launch & test", body: "Ads go live on Meta and Google, and we test what brings sales." },
      { title: "Scale what works", body: "Clear reports on leads and sales, and more budget behind the winning ads." },
    ]),
  },
  {
    id: "web",
    label: "Website",
    plan: { title: "Project timeline", chips: ["Wk 1", "Wk 2", "Wk 3", "Wk 4"], foot: "Fixed price" },
    status: { title: "Project status", stages: ["Design", "Build", "Review", "Launch"] },
    done: { title: "Project live", note: "20 days support active" },
    steps: withTints([
      { title: "Share your goals", body: "Tell us about your brand and what you need. We reply within a day." },
      { title: "Get a fixed plan", body: "A clear scope, timeline and fixed price, with no hidden costs." },
      { title: "Track the progress", body: "See your project move forward with regular previews and updates." },
      { title: "Launch & support", body: "We go live on time, then support you for 20 days after completion." },
    ]),
  },
  {
    id: "seo",
    label: "SEO",
    plan: { title: "SEO roadmap", chips: ["Audit", "Keywords", "Fixes", "Content"], foot: "Fixed monthly fee" },
    status: { title: "Rankings", stages: ["Audit", "Optimise", "Publish", "Rank"] },
    done: { title: "Monthly report sent", note: "Rankings & traffic tracked" },
    steps: withTints([
      { title: "Share your website", body: "Tell us your site, products and areas you serve. We reply within a day." },
      { title: "Get an SEO roadmap", body: "An audit and keyword plan with clear monthly tasks and a fixed fee." },
      { title: "We optimise", body: "Technical fixes, page updates, Google Business Profile and new content." },
      { title: "Climb the rankings", body: "Monthly reports on rankings and traffic, and what we'll do next." },
    ]),
  },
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
    name: "Sahyara",
    service: "Web development",
    summary: "Shopify store for a Dubai-based women's contemporary fashion label blending Indian heritage with modern silhouettes and UAE-wide delivery.",
    url: "https://sahyara.com/",
    image: "/work/sahyara.jpg",
    country: "UAE",
  },
  {
    name: "Furniqos",
    service: "Web development",
    summary: "Custom website for a luxury furniture sourcing and interior design brand showcasing residential and commercial furniture, wardrobes and décor.",
    url: "https://www.furniqos.com/",
    image: "/work/furniqos.jpg",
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

export const recentWork = [
  { name: "Sahyara", tag: "Shopify store", url: "https://sahyara.com/", image: "/work/sahyara.jpg" },
  { name: "Furniqos", tag: "Custom website", url: "https://www.furniqos.com/", image: "/work/furniqos.jpg" },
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
  { name: "Cockroach Janta Party", handle: "cockroachjantaparty" },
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
  { name: "Jatin Posts", handle: "jatinposts" },
];

// ─────────────────────────── Pricing page ───────────────────────────
// Every price lives here, in rupees (`inr`); set `custom: true` to show "Custom" instead of a number.
// `period` is shown after the price (e.g. "/month"); leave empty for one-time.
export type Plan = {
  name: string;
  blurb: string;
  inr: number;
  from?: boolean;
  custom?: boolean;
  period?: string;
  timeline: string;
  // A plain list of what's included, or `sections` to group it (e.g. pages
  // designed vs pages built). `chips: true` shows a section as small tags.
  features?: string[];
  sections?: { title: string; items: string[]; chips?: boolean }[];
  // Shown crossed out, so it's clear what a cheaper plan leaves out.
  missing?: string[];
  // Small print under the list (e.g. "3rd shoot available at ₹2,000 extra").
  footnote?: string;
  popular?: boolean;
};
// A pricing tab can be split by platform (e.g. Shopify / Next.js websites).
export type PricingTrack = { id: string; label: string; hint: string; plans: Plan[] };
export type PricingGroup = {
  id: "web" | "social" | "marketing";
  label: string;
  // Matches an option in the contact form's "What do you need?" list.
  service: string;
  intro: string;
  note: string;
  plans?: Plan[];
  tracks?: PricingTrack[];
  // A short "how it works" box under the plans.
  explainer?: { title: string; body: string; note?: string };
};

/** Every plan in a pricing tab, across its tracks. */
export const groupPlans = (g: PricingGroup) => g.plans ?? g.tracks?.flatMap((t) => t.plans) ?? [];

export const pricing: PricingGroup[] = [
  {
    id: "web",
    label: "Web Development",
    service: "Website / Shopify store",
    intro: "One-time, fixed price. No hidden costs.",
    note: "Domain, hosting, the Shopify plan (for stores), paid themes and paid apps are billed by the provider at cost, with no markup from us. Payment is 50% to start and 50% before launch.",
    tracks: [
      {
        id: "shopify",
        label: "Shopify Store",
        hint: "For brands selling products online",
        plans: [
          {
            name: "Reference Store",
            blurb: "You share 4–5 stores you like, with screenshots of the sections you want. We build yours from them, with your products and branding.",
            inr: 40000,
            timeline: "2–3 weeks",
            sections: [
              { title: "Pages we build", chips: true, items: ["Homepage", "Product page", "Collection page", "About Us", "Contact Us", "Privacy Policy"] },
              { title: "Store setup", items: ["Payment gateway setup", "Delivery & shipping setup", "Up to 100 products listed", "Mobile-first & speed optimised", "20 days free support"] },
            ],
            missing: ["Custom Figma design (we follow your references)"],
          },
          {
            name: "Custom Design Store",
            blurb: "We design every key page in Figma first. You approve the look, then we build it.",
            inr: 50000,
            popular: true,
            timeline: "3–4 weeks",
            sections: [
              { title: "Designed in Figma", chips: true, items: ["Homepage", "Product page", "Collection page", "About Us", "Contact page"] },
              { title: "Pages we build", chips: true, items: ["Homepage", "Product page", "Collection page", "About Us", "Contact Us", "Privacy Policy"] },
              { title: "Store setup", items: ["Payment gateway setup", "Delivery & shipping setup", "Up to 100 products listed", "Mobile-first & speed optimised", "20 days free support"] },
            ],
          },
          {
            name: "Custom & Headless",
            blurb: "For stores that need more than a theme can do.",
            inr: 0,
            custom: true,
            timeline: "Quoted after a call",
            features: [
              "Headless Shopify (Next.js front end)",
              "Fully custom features & integrations",
              "Large catalogues & migrations",
              "Fixed quote within 24 hours",
            ],
          },
        ],
      },
      {
        id: "nextjs",
        label: "Business Website",
        hint: "Next.js sites for services, brands & portfolios",
        plans: [
          {
            name: "Reference Website",
            blurb: "You share 4–5 websites you like, with screenshots of the sections you want. We build yours from them, with your content and branding.",
            inr: 10000,
            timeline: "1–2 weeks",
            sections: [
              { title: "Pages we build", chips: true, items: ["Homepage", "About Us", "Services", "Contact Us", "Privacy Policy"] },
              { title: "Included", items: ["Contact form & WhatsApp button", "Mobile-first & fast loading", "Basic on-page SEO & Google Analytics", "20 days free support"] },
            ],
            missing: ["Custom Figma design (we follow your references)"],
          },
          {
            name: "Custom Design Website",
            blurb: "We design your pages in Figma first. You approve the look, then we build it.",
            inr: 15000,
            popular: true,
            timeline: "2–3 weeks",
            sections: [
              { title: "Designed in Figma", chips: true, items: ["Homepage", "About Us", "Services", "Contact Us"] },
              { title: "Pages we build", chips: true, items: ["Homepage", "About Us", "Services", "Contact Us", "Privacy Policy"] },
              { title: "Included", items: ["Contact form & WhatsApp button", "Mobile-first & fast loading", "Basic on-page SEO & Google Analytics", "20 days free support"] },
            ],
          },
          {
            name: "Custom Website",
            blurb: "School websites, web apps and anything that needs custom features.",
            inr: 0,
            custom: true,
            timeline: "Quoted after a call",
            features: [
              "School & institute websites",
              "Logins, bookings, dashboards & forms",
              "CMS so you can edit content yourself",
              "Payment & third-party integrations",
              "Fixed quote within 24 hours",
            ],
          },
        ],
      },
    ],
  },
  {
    id: "social",
    label: "Social Media",
    service: "Social media management",
    intro: "Introductory monthly rates. No lock-in.",
    note: "Plans are monthly with no lock-in. Models, makeup artists and location rentals are arranged and charged separately if needed.",
    plans: [
      {
        name: "Growth Management",
        blurb: "Regular reels, posts and stories, with your page managed every day.",
        inr: 16000,
        period: "/month",
        popular: true,
        timeline: "Starts in 7 days",
        features: [
          "16 reels & posts a month (10 reels, 6 posts)",
          "Creative design for posts, carousels & stories",
          "1 iPhone shoot a month",
          "Caption writing & hashtag strategy",
          "Daily story posting (2–3 stories a day)",
          "Comment & DM management",
          "Monthly performance report",
        ],
        footnote: "Full daily account management included.",
      },
      {
        name: "Premium Brand Presence",
        blurb: "More content, two shoots a month and deeper analytics for brands that want to lead.",
        inr: 22000,
        period: "/month",
        timeline: "Starts in 7 days",
        features: [
          "22 reels & posts a month (13 reels, 9 posts)",
          "Creative design for posts, carousels & stories",
          "2 iPhone shoots a month (2 hours each)",
          "Caption writing & hashtag strategy",
          "Daily story posting & page management",
          "Competitor analysis",
          "Detailed monthly analytics",
        ],
        footnote: "Need a 3rd shoot? Available at ₹2,000 extra.",
      },
    ],
    explainer: {
      title: "About iPhone shoots",
      body: "On-location iPhone shoots are included in both plans. Each shoot is 2–3 hours at your location, and covers creative direction, filming and basic editing, with content planned to cover the month's posts and reels.",
      note: "Models, makeup artists, location rentals and other outside resources are arranged and charged separately if required.",
    },
  },
  {
    id: "marketing",
    label: "Marketing",
    service: "Marketing & ads",
    intro: "Meta ads for Facebook & Instagram. Monthly fee, no lock-in.",
    note: "Your ad budget is paid directly to Meta from your own account. Ad creative production beyond your social media plan may be charged separately.",
    plans: [
      {
        name: "Meta Ads Starter",
        blurb: "For brands starting with ads or spending up to ₹30,000 a month.",
        inr: 5000,
        period: "/month",
        timeline: "Live in 5 days",
        features: [
          "Ad spend up to ₹30,000 a month",
          "Campaign setup & strategy",
          "Audience research",
          "Ad copy & basic creative direction",
          "Monitoring & optimisation",
          "Monthly performance report",
        ],
      },
      {
        name: "Meta Ads Growth",
        blurb: "For brands scaling up with a monthly ad spend of ₹30,001 to ₹75,000.",
        inr: 8000,
        period: "/month",
        popular: true,
        timeline: "Live in 5 days",
        features: [
          "Ad spend from ₹30,001 to ₹75,000 a month",
          "Campaign setup & strategy",
          "Audience research",
          "Ad copy & basic creative direction",
          "Monitoring & optimisation",
          "Monthly performance report",
        ],
      },
      {
        name: "Scale",
        blurb: "For ad spends above ₹75,000 or more than one ad platform.",
        inr: 0,
        custom: true,
        period: "",
        timeline: "Quoted after a call",
        features: [
          "Ad spend above ₹75,000 a month",
          "Meta + Google ads",
          "Retargeting & full-funnel strategy",
          "Weekly reports & calls",
          "Fixed quote within 24 hours",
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

export const pricingAddons: { name: string; inr: number; unit?: string }[] = [
  { name: "Logo & brand kit", inr: 4999 },
  { name: "Extra website page", inr: 1499, unit: "/page" },
  { name: "Products beyond 100", inr: 99, unit: "/product" },
  { name: "Monthly website care & updates", inr: 2999, unit: "/month" },
  { name: "SEO (monthly)", inr: 7999, unit: "/month" },
  { name: "Extra reel", inr: 999, unit: "/reel" },
];

export const pricingFaqs = [
  {
    q: "Are these prices final?",
    a: "Yes. Website prices are fixed for everything listed in the plan. If you need more, such as extra pages or more than 100 products, the add-ons above are priced too, and we confirm the total in writing before we start.",
  },
  {
    q: "What's the difference between Reference and Custom Design?",
    a: "With Reference, you send us 4–5 websites you like plus screenshots of the exact sections you want (say, the banner from one site and the product page from another), and we build yours by combining them in your branding. With Custom Design, we first design your key pages in Figma just for your brand, you approve them, and then we build. Custom Design suits brands that want a look no one else has.",
  },
  {
    q: "What is not included in the price?",
    a: "Things you pay the provider for directly: your domain, hosting, Shopify plan, and any paid theme or app. We set them up for you at no extra charge, and they stay in your name.",
  },
  {
    q: "How do payments work?",
    a: "Websites are paid 50% to start and 50% before launch. Monthly plans are paid at the start of each month.",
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
  | "bag" | "layout" | "code" | "layers" | "gauge" | "wrench" | "pin" | "file" | "link"
  | "calendar" | "images" | "reel" | "profile" | "chat" | "chart"
  | "megaphone" | "search" | "repeat" | "mail" | "target" | "click";
export type ServiceDetail = {
  id: ServiceId;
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
    id: "seo",
    title: "SEO",
    short: "Google rankings, local SEO & content",
    tagline: "Get found on Google by people ready to buy.",
    body: "We fix what holds your site back, target the searches your customers actually make, and build content and local listings that keep you climbing, with a clear monthly report on rankings and traffic.",
    mock: "seo",
    tint: "bg-pastel-yellow",
    stats: [
      { value: "Monthly", label: "Ranking reports" },
      { value: "Local + India", label: "Search reach" },
      { value: "No lock-in", label: "Month to month" },
    ],
    offerings: [
      { icon: "gauge", title: "Technical SEO", body: "Speed, indexing, sitemaps and schema fixed so Google can read your site." },
      { icon: "search", title: "Keyword Research", body: "The exact searches your customers make, mapped to the right pages." },
      { icon: "layout", title: "On-page SEO", body: "Titles, descriptions, headings and product pages written to rank." },
      { icon: "pin", title: "Local SEO", body: "Google Business Profile, reviews and local listings for nearby customers." },
      { icon: "file", title: "Content & Blogs", body: "Helpful articles and collection pages that bring steady organic traffic." },
      { icon: "link", title: "Links & Mentions", body: "Quality backlinks and brand mentions that build trust with Google." },
    ],
    process: [
      { title: "Audit", body: "What's holding your site back today." },
      { title: "Plan", body: "Keywords and pages to target first." },
      { title: "Optimise", body: "Fixes, page updates and new content." },
      { title: "Report", body: "Rankings and traffic, every month." },
    ],
    tools: ["Google Search Console", "Google Analytics 4", "Google Business Profile", "PageSpeed Insights", "Schema markup"],
    bestFor: ["Online stores", "Local businesses", "Clinics", "Schools", "Service brands"],
  },
];

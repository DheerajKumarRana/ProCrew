// Careers: open roles and their application forms. The form on each role page
// is built from this data, and the same rules validate it on the server, so
// adding or editing a question here is all it takes.

export const OTHER = "Other";

export type QuestionType = "text" | "email" | "tel" | "date" | "url" | "textarea" | "multi" | "single" | "file";

/** Resume uploads: kept small so the whole application fits in one request. */
export const FILE_MAX_BYTES = 2 * 1024 * 1024;
export const FILE_EXTENSIONS = [".pdf", ".doc", ".docx"];
export const fileOk = (name: string) => FILE_EXTENSIONS.some((ext) => name.toLowerCase().endsWith(ext));

export type Question = {
  id: string;
  label: string;
  /** Column heading in the Google Sheet (defaults to the label). */
  sheet?: string;
  type: QuestionType;
  required?: boolean;
  placeholder?: string;
  hint?: string;
  options?: string[];
  /** Adds an "Other" choice that opens a text box. */
  other?: boolean;
  /** Only ask this when another answer matches. */
  showIf?: { id: string; equals: string };
  minLength?: number;
  maxLength?: number;
  /** Half width on larger screens. */
  half?: boolean;
};

export type Step = { id: string; title: string; intro: string; questions: Question[] };

export type RoleIcon = "video" | "design" | "social" | "copy";

export type Role = {
  slug: string;
  title: string;
  icon: RoleIcon;
  type: string;
  short: string;
  summary: string;
  youllDo: string[];
  lookingFor: string[];
  /** Tab in the leads Google Sheet that this role's applications go to. */
  sheetTab: string;
  /** The role-specific step (step 2 of the form). */
  skills: Question[];
};

export type Answers = Record<string, string | string[]>;

/* ───────────── Shared steps ───────────── */

const basics: Step = {
  id: "basics",
  title: "About you",
  intro: "The basics, so we know who we're talking to.",
  questions: [
    { id: "name", label: "Full name", sheet: "Name", type: "text", required: true, placeholder: "Your full name", minLength: 2, maxLength: 120, half: true },
    { id: "phone", label: "Contact number", sheet: "Phone", type: "tel", required: true, placeholder: "+91 98765 43210", hint: "Preferably your WhatsApp number.", half: true },
    { id: "email", label: "Email", type: "email", required: true, placeholder: "you@gmail.com", half: true },
    { id: "dob", label: "Date of birth", sheet: "DOB", type: "date", required: true, half: true },
    { id: "college", label: "School / College", sheet: "School / College", type: "text", required: true, placeholder: "e.g. Delhi University, Hansraj College", maxLength: 200 },
    {
      id: "experience",
      label: "Any experience? If yes (or kind of), give us a quick 2-line TL;DR of what you actually worked on.",
      sheet: "Experience",
      type: "textarea",
      placeholder: "e.g. Edited reels for my college fest page for 6 months, grew it from 800 to 5k followers.",
      maxLength: 600,
    },
  ],
};

const ending: Step = {
  id: "final",
  title: "Final step",
  intro: "Almost done. A few last things about you and your availability.",
  questions: [
    {
      id: "resume",
      label: "Resume / CV",
      sheet: "Resume",
      type: "file",
      hint: "No resume yet? No problem, you can skip this.",
    },
    {
      id: "why",
      label: "Why do you want to join Snapp?",
      sheet: "Why Snapp",
      type: "textarea",
      required: true,
      placeholder: "Be honest. What do you want to learn or build here?",
      minLength: 20,
      maxLength: 800,
    },
    {
      id: "start",
      label: "When can you start?",
      sheet: "Can start",
      type: "single",
      required: true,
      options: ["Right away", "In 2 weeks", "In a month", "After my exams"],
    },
    {
      id: "hours",
      label: "How many hours a week can you give?",
      sheet: "Hours / week",
      type: "single",
      required: true,
      options: ["Under 15", "15–25", "25–35", "Full-time (40+)"],
    },
    {
      id: "profile",
      label: "LinkedIn, Instagram or portfolio link",
      sheet: "Profile link",
      type: "url",
      placeholder: "linkedin.com/in/yourname",
      hint: "Optional, but it helps us know you better.",
    },
    {
      id: "source",
      label: "How did you hear about us?",
      sheet: "Heard via",
      type: "single",
      options: ["Instagram", "LinkedIn", "A friend", "Google", OTHER],
      other: true,
    },
  ],
};

/* ───────────── Roles ───────────── */

const workLinkHint = "Google Drive, YouTube, Instagram or Behance. Make sure access is set to “Anyone with the link”.";

export const roles: Role[] = [
  {
    slug: "video-editor",
    title: "Video Editor Intern",
    icon: "video",
    type: "Internship",
    short: "Cut reels that stop the scroll.",
    summary: "Edit reels, explainers and brand videos for the businesses we grow on Instagram.",
    youllDo: [
      "Edit short-form reels for real brands, from raw clips to final export",
      "Add captions, sound design and simple motion graphics",
      "Turn client feedback into quick, clean revisions",
    ],
    lookingFor: [
      "A good sense of pacing, hooks and timing",
      "Comfort with at least one editing app",
      "A few edits you're proud of",
    ],
    sheetTab: "Careers - Video Editor",
    skills: [
      {
        id: "videoTypes",
        label: "What kind of videos can you edit?",
        sheet: "Video types",
        type: "multi",
        required: true,
        hint: "Pick all that apply.",
        options: ["Fast-paced reels", "Explainer reels", "Documentary / Storytelling", "Memes", "Speech edits", "Motion graphics", "Long form"],
      },
      {
        id: "tools",
        label: "Which tools do you use?",
        sheet: "Tools",
        type: "multi",
        required: true,
        options: ["Adobe Premiere Pro", "After Effects", "DaVinci Resolve", "Final Cut Pro", "CapCut", "VN Video Editor", OTHER],
        other: true,
      },
      { id: "work", label: "Show us your best work", sheet: "Best work", type: "url", required: true, placeholder: "drive.google.com/…", hint: workLinkHint },
    ],
  },
  {
    slug: "graphic-designer",
    title: "Graphic Designer Intern",
    icon: "design",
    type: "Internship",
    short: "Design posts, carousels and ads people save.",
    summary: "Design social posts, carousels and ad creatives for the brands we manage.",
    youllDo: [
      "Design Instagram posts, carousels and story sets",
      "Create ad creatives for Meta campaigns",
      "Keep every brand's look sharp and consistent",
    ],
    lookingFor: [
      "An eye for layout, type and colour",
      "Figma, Photoshop, Illustrator or Canva skills",
      "A portfolio, even a small one",
    ],
    sheetTab: "Careers - Graphic Designer",
    skills: [
      {
        id: "designTypes",
        label: "What do you like to design?",
        sheet: "Design types",
        type: "multi",
        required: true,
        hint: "Pick all that apply.",
        options: [
          "Social posts & carousels",
          "Ad creatives",
          "Logos & brand identity",
          "YouTube thumbnails",
          "Posters & print",
          "Packaging",
          "Website / UI design",
          "Illustrations",
        ],
      },
      {
        id: "tools",
        label: "Which tools do you use?",
        sheet: "Tools",
        type: "multi",
        required: true,
        options: ["Adobe Photoshop", "Adobe Illustrator", "Figma", "Canva", "InDesign", "CorelDRAW", "Procreate", OTHER],
        other: true,
      },
      { id: "work", label: "Show us your best work", sheet: "Portfolio", type: "url", required: true, placeholder: "behance.net/yourname", hint: workLinkHint },
    ],
  },
  {
    slug: "social-media",
    title: "SMM & Operations Intern",
    icon: "social",
    type: "Internship",
    short: "Run the calendar, spot trends, keep things moving.",
    summary: "Plan, post and track content across the Instagram pages we manage, and keep editors, designers and writers in sync.",
    youllDo: [
      "Plan content calendars and track deliverables",
      "Post, reply to comments and look after communities",
      "Pull insights and report what's working",
    ],
    lookingFor: [
      "You live on Instagram and spot trends early",
      "Organised, with great follow-through",
      "Comfortable with Google Sheets or Notion",
    ],
    sheetTab: "Careers - SMM & Operations",
    skills: [
      { id: "handledPage", label: "Have you handled an Instagram page before?", sheet: "Handled a page", type: "single", required: true, options: ["Yes", "No"] },
      {
        id: "pageLink",
        label: "Please share the page link",
        sheet: "Page link",
        type: "url",
        required: true,
        placeholder: "instagram.com/pagename",
        showIf: { id: "handledPage", equals: "Yes" },
      },
      {
        id: "tools",
        label: "Any social media or productivity tools you've used?",
        sheet: "Tools",
        type: "multi",
        required: true,
        options: [
          "Meta Business Suite / Creator Studio",
          "Notion",
          "Google Sheets / Excel",
          "Canva",
          "Instagram / YouTube Insights",
          "Scheduling tools",
          OTHER,
        ],
        other: true,
      },
      {
        id: "excites",
        label: "Which parts of social media management excite you the most?",
        sheet: "Excited by",
        type: "multi",
        required: true,
        options: [
          "Content calendars & tracking deliverables",
          "Trend-spotting",
          "Coordinating editors, designers & writers",
          "Posting, community management & witty replies",
          "Digging into analytics",
        ],
      },
      {
        id: "favBrand",
        label: "Name a brand whose Instagram you love. What do they do well?",
        sheet: "Favourite brand",
        type: "textarea",
        required: true,
        placeholder: "e.g. Zomato. Their replies feel like a friend talking, not a brand.",
        minLength: 10,
        maxLength: 500,
      },
      {
        id: "trend",
        label: "A trend you noticed recently, and how a small brand could use it",
        sheet: "Trend idea",
        type: "textarea",
        placeholder: "Optional, but we love a good idea.",
        maxLength: 500,
      },
    ],
  },
  {
    slug: "copywriter",
    title: "Copywriter Intern",
    icon: "copy",
    type: "Internship",
    short: "Write hooks, captions and ads that convert.",
    summary: "Write captions, reel scripts, ad copy and website copy for the brands we work with.",
    youllDo: [
      "Write captions and reel scripts with strong hooks",
      "Draft ad copy and test different angles",
      "Write website and product copy for client sites",
    ],
    lookingFor: [
      "Clear, punchy writing in English (Hindi or Hinglish is a plus)",
      "Curiosity about brands and why people buy",
      "A few writing samples",
    ],
    sheetTab: "Careers - Copywriter",
    skills: [
      {
        id: "writeTypes",
        label: "What do you like to write?",
        sheet: "Writes",
        type: "multi",
        required: true,
        hint: "Pick all that apply.",
        options: [
          "Instagram captions",
          "Reel scripts & hooks",
          "Ad copy",
          "Website & landing pages",
          "Blogs & SEO articles",
          "Emails & newsletters",
          "Product descriptions",
        ],
      },
      { id: "languages", label: "Which languages do you write in?", sheet: "Languages", type: "multi", required: true, options: ["English", "Hindi", "Hinglish", OTHER], other: true },
      {
        id: "tools",
        label: "Tools you use",
        sheet: "Tools",
        type: "multi",
        options: ["Google Docs", "Notion", "ChatGPT / Claude", "Grammarly", "Canva", OTHER],
        other: true,
      },
      { id: "work", label: "Show us your best writing", sheet: "Writing samples", type: "url", required: true, placeholder: "docs.google.com/…", hint: workLinkHint },
      {
        id: "hook",
        label: "Quick one: write a 1-line reel hook for a local sweet shop's Diwali gift boxes.",
        sheet: "Hook task",
        type: "textarea",
        required: true,
        placeholder: "Your hook here…",
        minLength: 10,
        maxLength: 300,
      },
    ],
  },
];

export const getRole = (slug: string) => roles.find((r) => r.slug === slug);

export function roleSteps(role: Role): Step[] {
  return [
    basics,
    { id: "skills", title: "Your skills", intro: "The role-specific bit. Show us what you've got.", questions: role.skills },
    ending,
  ];
}

/* ───────────── Rules (shared by the form and the server) ───────────── */

export const otherKey = (id: string) => `${id}__other`;
/** For a file question: a link pasted instead of uploading. */
export const linkKey = (id: string) => `${id}__link`;

const str = (a: Answers, id: string) => {
  const v = a[id];
  return typeof v === "string" ? v.trim() : "";
};
const list = (a: Answers, id: string) => {
  const v = a[id];
  return Array.isArray(v) ? v : [];
};

export const isVisible = (q: Question, a: Answers) => !q.showIf || str(a, q.showIf.id) === q.showIf.equals;

export const visibleQuestions = (step: Step, a: Answers) => step.questions.filter((q) => isVisible(q, a));

/** Accepts "brand.com" as well as full links, and returns a full https link. */
export function normaliseUrl(v: string) {
  const s = v.trim();
  if (!s) return "";
  try {
    const u = new URL(/^https?:\/\//i.test(s) ? s : `https://${s}`);
    return u.hostname.includes(".") ? u.toString() : "";
  } catch {
    return "";
  }
}

/** Returns an error message, or null when the answer is fine. */
export function validate(q: Question, a: Answers): string | null {
  if (!isVisible(q, a)) return null;

  if (q.type === "multi") {
    const picked = list(a, q.id).filter((v) => q.options?.includes(v));
    if (q.required && picked.length === 0) return "Pick at least one.";
    if (q.other && picked.includes(OTHER) && !str(a, otherKey(q.id))) return "Tell us which other one.";
    return null;
  }
  if (q.type === "file") {
    // Holds the attached file's name; the file itself travels separately.
    const name = str(a, q.id);
    const link = str(a, linkKey(q.id));
    if (name) return fileOk(name) ? null : "Upload a PDF or Word file.";
    if (link) return normaliseUrl(link) ? null : "Paste a full link, like drive.google.com/…";
    return q.required ? "Attach your resume or paste a link." : null;
  }
  if (q.type === "single") {
    const v = str(a, q.id);
    if (!v) return q.required ? "Pick one." : null;
    if (!q.options?.includes(v)) return "Pick one of the options.";
    if (q.other && v === OTHER && !str(a, otherKey(q.id))) return "Tell us where.";
    return null;
  }

  const v = str(a, q.id);
  if (!v) return q.required ? "This one's required." : null;
  if (q.maxLength && v.length > q.maxLength) return `Keep it under ${q.maxLength} characters.`;
  if (q.minLength && v.length < q.minLength) return q.type === "textarea" ? "Add a little more detail." : "That looks too short.";

  switch (q.type) {
    case "email":
      return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v) ? null : "Enter a valid email.";
    case "tel": {
      const digits = v.replace(/\D/g, "");
      return digits.length >= 10 && digits.length <= 13 && /^[+\d\s()-]+$/.test(v) ? null : "Enter a valid phone number.";
    }
    case "url":
      return normaliseUrl(v) ? null : "Paste a full link, like drive.google.com/…";
    case "date": {
      const d = new Date(v);
      if (Number.isNaN(d.getTime())) return "Pick a valid date.";
      const years = (Date.now() - d.getTime()) / (365.25 * 24 * 3600 * 1000);
      return years >= 13 && years <= 70 ? null : "Check the date.";
    }
    default:
      return null;
  }
}

export function isAnswered(q: Question, a: Answers) {
  if (q.type === "multi") return list(a, q.id).length > 0 && validate(q, a) === null;
  if (q.type === "file") return (str(a, q.id) !== "" || str(a, linkKey(q.id)) !== "") && validate(q, a) === null;
  return str(a, q.id) !== "" && validate(q, a) === null;
}

/** The answer as one line of text for the sheet and the email. */
export function answerText(q: Question, a: Answers) {
  const other = str(a, otherKey(q.id));
  const swap = (v: string) => (v === OTHER && other ? `Other: ${other}` : v);
  if (q.type === "multi") return list(a, q.id).filter((v) => q.options?.includes(v)).map(swap).join(", ");
  if (q.type === "single") return swap(str(a, q.id));
  if (q.type === "url") return normaliseUrl(str(a, q.id));
  // An uploaded file's link is filled in by the sheet once it's saved to Drive.
  if (q.type === "file") return str(a, q.id) ? "" : normaliseUrl(str(a, linkKey(q.id)));
  return str(a, q.id);
}

import type { Metadata, Viewport } from "next";
import { Poppins } from "next/font/google";
import { brand, profile } from "@/content/profile";
import "./globals.css";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-poppins",
  display: "swap",
});

const description =
  "A team of professionals from multinational companies and marketing agencies offering web development, social media and marketing at a lower price. 20+ live projects delivered.";

export const metadata: Metadata = {
  metadataBase: new URL(profile.siteUrl),
  title: {
    default: `${brand.name} | Web Development, Social Media & Marketing`,
    template: `%s · ${brand.name}`,
  },
  description,
  keywords: [
    "web development agency", "Shopify developer", "website design India", "social media management",
    "digital marketing", "affordable web development", "freelance web developers", "Next.js developer",
  ],
  authors: [{ name: profile.name }],
  openGraph: {
    type: "website",
    title: `${brand.name} | Web Development, Social Media & Marketing`,
    description,
    url: profile.siteUrl,
    siteName: brand.name,
  },
  twitter: { card: "summary_large_image", title: brand.name, description },
};

export const viewport: Viewport = { themeColor: "#E3EEFC" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    // suppressHydrationWarning: browser extensions (e.g. ColorZilla's
    // cz-shortcut-listen, Grammarly) add attributes to <html>/<body> before
    // React loads. This ignores those attribute differences on these two tags
    // only; mismatches anywhere inside the page are still reported.
    <html lang="en" className={poppins.variable} suppressHydrationWarning>
      <body suppressHydrationWarning>{children}</body>
    </html>
  );
}

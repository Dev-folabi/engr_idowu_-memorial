import type { Metadata, Viewport } from "next";
// Self-hosted fonts (no request to Google). Includes the subsets needed for Yoruba (ẹ, ọ, ṣ).
import "@fontsource-variable/cormorant-garamond/wght.css";
import "@fontsource-variable/cormorant-garamond/wght-italic.css";
import "@fontsource-variable/manrope/wght.css";
import { SITE } from "@/content/site";
import "@/styles/base.css";
import "@/styles/theme-dawn.css";
import "@/styles/app.css";

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: { default: `In Loving Memory · ${SITE.name}`, template: `%s · ${SITE.name}` },
  description: `In loving memory of ${SITE.name} (${SITE.born} – ${SITE.died}). ${SITE.tagline}`,
  openGraph: {
    title: `In Loving Memory · ${SITE.name}`,
    description: `${SITE.tagline} ${SITE.born} – ${SITE.died}.`,
    images: [{ url: "/images/share-logo.jpg", width: 1200, height: 1200, alt: `${SITE.name} — Lives On, 1943 – 2026` }],
    type: "website",
  },
};

export const viewport: Viewport = { themeColor: "#f6faff", width: "device-width", initialScale: 1, viewportFit: "cover" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-GB" suppressHydrationWarning>
      <body className="dawn">{children}</body>
    </html>
  );
}

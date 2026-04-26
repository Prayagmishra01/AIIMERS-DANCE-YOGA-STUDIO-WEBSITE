import type { Metadata, Viewport } from "next";
import { Dancing_Script, Inter, Playfair_Display } from "next/font/google";
import "./globals.css";
import { SITE } from "@/lib/site";
import { getLocalBusinessJsonLd } from "@/lib/schema";

const dancing = Dancing_Script({
  subsets: ["latin"],
  variable: "--font-dancing",
  weight: ["600", "700"],
  display: "swap",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") ??
  "http://localhost:3000";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default:
      "Aiimers Dance & Yoga Studio | Yoga & Dance Classes in Hathoj, Jaipur",
    template: "%s | Aiimers Dance & Yoga Studio",
  },
  description:
    "Aiimers Dance & Yoga Studio in Hathoj, Jaipur — yoga classes in Jaipur, dance classes in Hathoj Jaipur, and weight loss yoga Jaipur. Certified trainer Ravish Malhotra. Fully equipped studio, 2 days free demo, limited discount for first 10 members. Call +91 8079044424.",
  keywords: [...SITE.keywords],
  authors: [{ name: SITE.name }],
  creator: SITE.name,
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: siteUrl,
    siteName: SITE.name,
    title:
      "Aiimers Dance & Yoga Studio | Yoga & Dance Classes in Hathoj, Jaipur",
    description:
      "Transform your body & mind with dance, yoga, and wellness under certified experts in Hathoj, Jaipur. Book your free demo today.",
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: "Aiimers Dance & Yoga Studio — Hathoj, Jaipur",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title:
      "Aiimers Dance & Yoga Studio | Yoga & Dance Classes in Hathoj, Jaipur",
    description:
      "Yoga classes in Jaipur, dance classes in Hathoj Jaipur, weight loss yoga Jaipur — book a free demo at Aiimers Studio.",
  },
  robots: {
    index: true,
    follow: true,
  },
  alternates: {
    canonical: siteUrl,
  },
  category: "health",
};

export const viewport: Viewport = {
  themeColor: "#6b1e2c",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = getLocalBusinessJsonLd();

  return (
    <html
      lang="en-IN"
      className={`${dancing.variable} ${playfair.variable} ${inter.variable} h-full scroll-smooth antialiased`}
    >
      <body className="font-sans min-h-full text-foreground">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {children}
      </body>
    </html>
  );
}

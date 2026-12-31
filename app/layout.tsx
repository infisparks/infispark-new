import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Space_Grotesk } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";
import "./studio.css";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://infisparks.com"),
  alternates: {
    canonical: "/",
  },
  title: {
    default: "INFISPARK | Best Custom Software Development & AI Agency in Mumbai, India",
    template: "%s | Infispark Mumbai"
  },
  description:
    "INFISPARK TECHNOLOGIES LLP is Mumbai's premier custom software development and AI agency (BKC, Bandra). We build bespoke web platforms, mobile apps, enterprise SaaS, e-commerce systems, and WhatsApp Business API integrations.",
  keywords: [
    "software agency in Mumbai",
    "custom software development company Mumbai",
    "best software company in Mumbai",
    "AI software development Mumbai",
    "mobile app development company Mumbai",
    "web development agency Bandra BKC Mumbai",
    "custom software developer India",
    "enterprise SaaS development Mumbai",
    "ecommerce software development Mumbai",
    "WhatsApp Business API provider Mumbai",
    "Infispark Technologies LLP",
    "Shaikh Mudassir",
    "Moin Zariwala"
  ],
  authors: [{ name: "Shaikh Mudassir" }, { name: "Moin Zariwala" }],
  creator: "INFISPARK TECHNOLOGIES LLP Team",
  publisher: "INFISPARK TECHNOLOGIES LLP",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  openGraph: {
    title: "INFISPARK TECHNOLOGIES LLP | Custom Software Development & IT Solutions Company India",
    description: "Scale your business with India's premier custom software and IT solutions agency. Beautiful design, native performance, and AI-integrated workflows.",
    url: "https://infisparks.com",
    siteName: "Infispark",
    images: [
      {
        url: "https://infisparks.com/whatsap.webp",
        width: 1200,
        height: 630,
        alt: "Infispark Custom Software Solutions Thumbnail",
      },
    ],
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "INFISPARK TECHNOLOGIES LLP | Custom Software Development & IT Solutions",
    description: "Scale your business with India's premier custom software and IT solutions agency.",
    images: ["https://infisparks.com/whatsap.webp"],
    creator: "@infispark",
  },
  other: {
    "instagram:card": "summary_large_image",
    "instagram:title": "INFISPARK TECHNOLOGIES LLP | Custom Software Development & IT Solutions Company India",
    "instagram:description": "Scale your business with India's premier custom software and IT solutions agency. Beautiful design, native performance, and AI-integrated workflows.",
    "instagram:image": "https://infisparks.com/whatsap.webp",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  icons: {
    icon: "/meta-logo.png",
    shortcut: "/meta-logo.png",
    apple: "/meta-logo.png",
  },
  verification: {
    google: "google-site-verification-id",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    name: "INFISPARK TECHNOLOGIES LLP",
    url: "https://infisparks.com",
    logo: "https://infisparks.com/newlogo-clean.png",
    image: "https://infisparks.com/whatsap.webp",
    description:
      "Mumbai's premier custom software development, mobile app, enterprise SaaS, and AI integration agency based in BKC, Bandra.",
    telephone: "+91-99583-99157",
    email: "infisparks@gmail.com",
    address: {
      "@type": "PostalAddress",
      streetAddress: "BKC G-Block, Bandra East",
      addressLocality: "Mumbai",
      addressRegion: "Maharashtra",
      postalCode: "400051",
      addressCountry: "IN",
    },
    areaServed: ["Mumbai", "Navi Mumbai", "Thane", "India", "Global"],
    founders: [
      { "@type": "Person", name: "Shaikh Mudassir" },
      { "@type": "Person", name: "Moin Zariwala" },
    ],
    priceRange: "$$",
  };

  return (
    <html lang="en" className={`${plusJakarta.variable} ${spaceGrotesk.variable} antialiased`}>
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {children}
        <Analytics />
      </body>
    </html>
  );
}

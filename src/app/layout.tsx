import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono, Playfair_Display } from "next/font/google";
import "./globals.css";
import { LenisProvider } from "@/components/LenisProvider";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  display: "swap",
  weight: ["400", "500", "600", "700", "800", "900"],
  style: ["normal", "italic"],
});

export const metadata: Metadata = {
  metadataBase: new URL('https://prasoonsharma.swaddesh.in'),
  title: "Prasoon Sharma | Co-Founder & COO of SwadDesh",
  description:
    "Prasoon Sharma is the Co-Founder & COO of SwadDesh. Explore his digital portfolio showcasing supply chain operations, artisan ecosystems, and venture leadership.",
  alternates: {
    canonical: "https://prasoonsharma.swaddesh.in/",
  },
  keywords: [
    "Prasoon Sharma",
    "Prasoon Sharma SwadDesh",
    "Prasoon Sharma Co-Founder",
    "Prasoon Sharma COO",
    "Prasoon Sharma SwadDesh Founder",
    "Prasoon Sharma SwadDesh Co-Founder",
    "Prasoon Sharma SwadDesh COO",
    "Prasoon Sharma Co-Founder & COO",
    "Prasoon Sharma SwadDesh Co-Founder & COO",
    "SwadDesh",
    "SwadDesh Co-Founder",
    "Operations",
    "Entrepreneurship",
    "Technology",
    "Projects",
    "Building SwadDesh",
    "Cold Chain Logistics",
    "Supply Chain Operations",
    "Artisan Food Network",
    "swaddesh.in",
  ],
  authors: [{ name: "Prasoon Sharma", url: "https://prasoonsharma.swaddesh.in" }],
  creator: "Prasoon Sharma",
  publisher: "Prasoon Sharma",
  openGraph: {
    type: "profile",
    locale: "en_US",
    url: "https://prasoonsharma.swaddesh.in/",
    title: "Prasoon Sharma | Co-Founder & COO of SwadDesh",
    description:
      "Prasoon Sharma is the Co-Founder & COO of SwadDesh. Explore his digital portfolio showcasing supply chain operations, artisan ecosystems, and venture leadership.",
    siteName: "Prasoon Sharma Portfolio",
    images: [
      {
        url: "/prasoon.png",
        width: 768,
        height: 1024,
        alt: "Prasoon Sharma | Co-Founder & COO of SwadDesh",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Prasoon Sharma | Co-Founder & COO of SwadDesh",
    description:
      "Prasoon Sharma is the Co-Founder & COO of SwadDesh. Explore his digital portfolio showcasing supply chain operations, artisan ecosystems, and venture leadership.",
    images: ["/prasoon.png"],
    creator: "@prasoon_sharma8",
  },
  icons: {
    icon: [
      { url: '/favicon.ico', sizes: 'any' },
      { url: '/favicon-16x16.png', sizes: '16x16', type: 'image/png' },
      { url: '/favicon-32x32.png', sizes: '32x32', type: 'image/png' },
      { url: '/icon.png', sizes: '256x256', type: 'image/png' },
    ],
    apple: [
      { url: '/apple-icon.png', sizes: '180x180', type: 'image/png' },
    ],
  },
  manifest: '/site.webmanifest',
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
};

export const viewport: Viewport = {
  themeColor: "#0C0709",
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": "https://prasoonsharma.swaddesh.in/#website",
      "url": "https://prasoonsharma.swaddesh.in/",
      "name": "Prasoon Sharma | Co-Founder & COO of SwadDesh",
      "description":
        "Personal digital portfolio and operations leadership showcase of Prasoon Sharma, Co-Founder & COO of SwadDesh.",
      "publisher": {
        "@id": "https://prasoonsharma.swaddesh.in/#person",
      },
      "inLanguage": "en-US",
    },
    {
      "@type": "ProfilePage",
      "@id": "https://prasoonsharma.swaddesh.in/#webpage",
      "url": "https://prasoonsharma.swaddesh.in/",
      "name": "Prasoon Sharma | Co-Founder & COO of SwadDesh",
      "isPartOf": {
        "@id": "https://prasoonsharma.swaddesh.in/#website",
      },
      "about": {
        "@id": "https://prasoonsharma.swaddesh.in/#person",
      },
      "mainEntity": {
        "@id": "https://prasoonsharma.swaddesh.in/#person",
      },
      "description":
        "Prasoon Sharma is the Co-Founder & COO of SwadDesh. Explore his digital portfolio showcasing supply chain operations, artisan ecosystems, and venture leadership.",
      "inLanguage": "en-US",
    },
    {
      "@type": "Person",
      "@id": "https://prasoonsharma.swaddesh.in/#person",
      "name": "Prasoon Sharma",
      "givenName": "Prasoon",
      "familyName": "Sharma",
      "url": "https://prasoonsharma.swaddesh.in/",
      "image": "https://prasoonsharma.swaddesh.in/prasoon.png",
      "jobTitle": "Co-Founder & COO",
      "description":
        "Co-Founder & Chief Operating Officer (COO) of SwadDesh. Engineering scale, cold chain logistics, vendor ecosystems, and nationwide culinary fulfillment for India's regional food heritage.",
      "worksFor": {
        "@id": "https://swaddesh.in/#organization",
      },
      "sameAs": [
        "https://linkedin.com/in/prasoon-sharma",
        "https://instagram.com/prasoon_sharma8",
        "https://github.com/swaddesh",
      ],
      "knowsAbout": [
        "Cold Chain Logistics",
        "Supply Chain Operations",
        "Artisan Food Networks",
        "Venture Operations & Scale",
        "E-Commerce Fulfillment",
        "Vendor Onboarding & Governance",
        "Route Optimization",
        "SLA Governance",
      ],
      "nationality": {
        "@type": "Country",
        "name": "India",
      },
    },
    {
      "@type": "Organization",
      "@id": "https://swaddesh.in/#organization",
      "name": "SwadDesh",
      "url": "https://swaddesh.in",
      "logo": "https://swaddesh.in/logo.png",
      "description":
        "Desh ka Swaad, Tradition ke Saath. Delivering India's authentic, preservative-free regional delicacies straight from heritage sweet makers through precision cold-chain transit.",
      "founder": [
        {
          "@id": "https://prasoonsharma.swaddesh.in/#person",
        },
      ],
      "sameAs": [
        "https://instagram.com/swaddesh.in",
        "https://github.com/swaddesh",
      ],
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark scroll-smooth lenis">
      <head>
        <link rel="icon" href="/favicon.ico?v=3" sizes="any" />
        <link rel="icon" type="image/png" sizes="32x32" href="/favicon-32x32.png?v=3" />
        <link rel="icon" type="image/png" sizes="16x16" href="/favicon-16x16.png?v=3" />
        <link rel="apple-touch-icon" sizes="180x180" href="/apple-icon.png?v=3" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} ${playfair.variable} bg-[#0C0709] text-[#FAF7F2] antialiased selection:bg-[#5A0F1C] selection:text-[#F3E5AB]`}
      >
        <LenisProvider>{children}</LenisProvider>
      </body>
    </html>
  );
}

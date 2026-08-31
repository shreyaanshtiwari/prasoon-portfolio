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
  title: "Prasoon Sharma — Co-Founder & COO of SwadDesh",
  description:
    "Personal digital portfolio and operations leadership showcase of Prasoon Sharma. Co-Founder & Chief Operating Officer (COO) of SwadDesh. Engineering scale, supply chains, and artisan networks for India's regional food heritage.",
  keywords: [
    "Prasoon Sharma",
    "Prasoon",
    "SwadDesh",
    "Co-Founder",
    "COO",
    "Chief Operating Officer",
    "Operations & Strategy",
    "Supply Chain Management",
    "Cold Chain Logistics",
    "Artisan Food Network",
    "Indian Heritage Food",
    "Startups India",
    "swaddesh.in",
  ],
  authors: [{ name: "Prasoon Sharma", url: "https://linkedin.com/in/prasoon-sharma" }],
  creator: "Prasoon Sharma",
  openGraph: {
    title: "Prasoon Sharma — Co-Founder & COO of SwadDesh",
    description:
      "Operational rigor. Cultural mission. Explore the supply chain architecture, vendor ecosystem, and leadership journey of Prasoon Sharma.",
    type: "website",
    locale: "en_US",
    siteName: "Prasoon Sharma Portfolio",
  },
  twitter: {
    card: "summary_large_image",
    title: "Prasoon Sharma — Co-Founder & COO of SwadDesh",
    description:
      "Operational rigor. Cultural mission. Scaling India's regional food heritage into a nationwide ecosystem.",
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
  },
};

export const viewport: Viewport = {
  themeColor: "#0C0709",
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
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
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} ${playfair.variable} bg-[#0C0709] text-[#FAF7F2] antialiased selection:bg-[#5A0F1C] selection:text-[#F3E5AB]`}
      >
        <LenisProvider>{children}</LenisProvider>
      </body>
    </html>
  );
}

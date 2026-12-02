import type { Metadata, Viewport } from "next";
import { SITE } from "@/lib/site";
import { Inter, Poppins, Geist } from "next/font/google";
import "./globals.css";
import { GridBackground } from "@/components/ui/GridBackground";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { BackToTop } from "@/components/ui/BackToTop";
import { WhatsAppFloat } from "@/components/ui/WhatsAppFloat";
import { Toaster } from "@/components/ui/sonner";
import { cn } from "@/lib/utils";

const geist = Geist({subsets:['latin'],variable:'--font-sans'});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-poppins",
});

const BASE = SITE.url;

export const metadata: Metadata = {
  metadataBase: new URL(BASE),
  title: {
    default: SITE.title,
    template: `%s | ${SITE.name}`,
  },
  description: SITE.description,
  keywords: [
    "Software House",
    "Jasa Pembuatan Website",
    "Web Development",
    "Mobile App Development",
    "UI/UX Design",
    "Custom Software",
    "Software House Bandung",
    "Bandung",
    "Indonesia",
    SITE.name,
  ],
  authors: [{ name: SITE.name, url: BASE }],
  creator: SITE.name,
  publisher: SITE.name,
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: SITE.title,
    description: SITE.description,
    url: BASE,
    siteName: SITE.name,
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: `${SITE.name} — Simplify Operations. Build Better Systems.`,
      },
    ],
    locale: SITE.locale,
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: SITE.title,
    description: SITE.description,
    images: ["/og-image.jpg"],
    creator: "@celiiumstudio",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  formatDetection: {
    telephone: true,
    address: true,
    email: true,
  },
};

/** Next 15 memisahkan viewport dari metadata. themeColor mewarnai bilah
 *  browser di Android dan Safari iOS. */
export const viewport: Viewport = {
  themeColor: "#0373FF",
  colorScheme: "light",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id-ID" className={cn(inter.variable, poppins.variable, "font-sans", geist.variable)}>
      <body className="antialiased flex flex-col min-h-screen relative bg-white">
        <GridBackground />
        <Navbar />
        <main className="flex-1 pt-20">{children}</main>
        <Footer />
        <BackToTop />
        <WhatsAppFloat />
        <Toaster />
      </body>
    </html>
  );
}

import type { Metadata } from "next";
import { Inter, Poppins, Geist } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { BackToTop } from "@/components/ui/BackToTop";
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

const baseUrl = "https://celiiumstudio.com";

export const metadata: Metadata = {
  metadataBase: new URL(baseUrl),
  title: {
    default: "Celiium Studio | Modern Software House & Digital Solutions",
    template: "%s | Celiium Studio",
  },
  description:
    "Celiium Studio membantu bisnis membangun solusi digital modern melalui layanan pengembangan software end-to-end dengan proses transparan dan teknologi terkini.",
  keywords: ["Software House", "Web Development", "Mobile App Development", "UI/UX Design", "Jakarta", "Indonesia", "Celiium Studio"],
  alternates: {
    canonical: baseUrl,
  },
  icons: {
    icon: "/images/Logo Celiium Studio No BG.png",
    apple: "/images/Logo Celiium Studio No BG.png",
  },
  openGraph: {
    title: "Celiium Studio | Modern Software House",
    description: "Membantu bisnis membangun solusi digital modern melalui layanan pengembangan software end-to-end.",
    url: baseUrl,
    siteName: "Celiium Studio",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Celiium Studio - Transformasi Digital Bisnis Anda",
      },
    ],
    locale: "id_ID",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Celiium Studio | Modern Software House",
    description: "Membantu bisnis membangun solusi digital modern melalui layanan pengembangan software end-to-end.",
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
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" className={cn(inter.variable, poppins.variable, "font-sans", geist.variable)}>
      <body className="antialiased flex flex-col min-h-screen">
        <Navbar />
        <main className="flex-1 pt-20">{children}</main>
        <Footer />
        <BackToTop />
        <Toaster />
      </body>
    </html>
  );
}

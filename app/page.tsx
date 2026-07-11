import { HeroSection } from "@/components/sections/HeroSection";
import { TrustedBySection } from "@/components/sections/TrustedBySection";
import dynamic from "next/dynamic";

const AboutSection = dynamic(() => import("@/components/sections/AboutSection").then(mod => mod.AboutSection), { ssr: true });
const ServicesSection = dynamic(() => import("@/components/sections/ServicesSection").then(mod => mod.ServicesSection), { ssr: true });
const PricingSection = dynamic(() => import("@/components/sections/PricingSection").then(mod => mod.PricingSection), { ssr: true });
const PortfolioSection = dynamic(() => import("@/components/sections/PortfolioSection").then(mod => mod.PortfolioSection), { ssr: true });
const TestimonialsSection = dynamic(() => import("@/components/sections/TestimonialsSection").then(mod => mod.TestimonialsSection), { ssr: true });
const FAQSection = dynamic(() => import("@/components/sections/FAQSection").then(mod => mod.FAQSection), { ssr: true });
const ContactSection = dynamic(() => import("@/components/sections/ContactSection").then(mod => mod.ContactSection), { ssr: true });

import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Celiium Studio | Jasa Pembuatan Website & Aplikasi Modern",
  description: "Celiium Studio adalah software house terbaik di Indonesia untuk pembuatan website, aplikasi mobile, dan desain UI/UX. Hubungi kami untuk konsultasi gratis.",
  alternates: {
    canonical: "/",
  },
};

export default function Home() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "name": "Celiium Studio",
    "image": "https://celiiumstudio.com/og-image.jpg",
    "description": "Software house penyedia layanan pembuatan website, aplikasi mobile, dan UI/UX design.",
    "url": "https://celiiumstudio.com",
    "telephone": "+6281234567890",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "Jl. Teknologi No. 10",
      "addressLocality": "Jakarta Selatan",
      "addressCountry": "ID"
    },
    "priceRange": "$$",
    "sameAs": [
      "https://instagram.com/celiiumstudio",
      "https://linkedin.com/company/celiiumstudio"
    ]
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <HeroSection />
      <TrustedBySection />
      <AboutSection />
      <ServicesSection />
      <PricingSection />
      <PortfolioSection />
      <TestimonialsSection />
      <FAQSection />
      <ContactSection />
    </>
  );
}

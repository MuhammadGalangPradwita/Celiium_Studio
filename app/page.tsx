import { HeroSection } from "@/components/sections/HeroSection";
import dynamic from "next/dynamic";

const AboutSection = dynamic(() => import("@/components/sections/AboutSection").then(mod => mod.AboutSection), { ssr: true });
const ServicesSection = dynamic(() => import("@/components/sections/ServicesSection").then(mod => mod.ServicesSection), { ssr: true });
const PricingSection = dynamic(() => import("@/components/sections/PricingSection").then(mod => mod.PricingSection), { ssr: true });
const PortfolioSection = dynamic(() => import("@/components/sections/PortfolioSection").then(mod => mod.PortfolioSection), { ssr: true });
const TestimonialsSection = dynamic(() => import("@/components/sections/TestimonialsSection").then(mod => mod.TestimonialsSection), { ssr: true });
const FAQSection = dynamic(() => import("@/components/sections/FAQSection").then(mod => mod.FAQSection), { ssr: true });
const ContactSection = dynamic(() => import("@/components/sections/ContactSection").then(mod => mod.ContactSection), { ssr: true });

import type { Metadata } from "next";
import { FAQS } from "@/lib/data/faq";
import { SITE, absoluteUrl } from "@/lib/site";

export const metadata: Metadata = {
  title: "Celiium Studio | Jasa Pembuatan Website & Aplikasi Modern",
  description: "Celiium Studio adalah software house terbaik di Indonesia untuk pembuatan website, aplikasi mobile, dan desain UI/UX. Hubungi kami untuk konsultasi gratis.",
  alternates: {
    canonical: "/",
  },
};

export default function Home() {
  /** Structured data. Nama, alamat, dan telepon disamakan persis dengan
   *  yang tampil di section Kontak — sebelumnya di sini tertulis alamat
   *  Jakarta dan nomor +6281234567890 yang tidak ada di halaman mana pun. */
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "ProfessionalService",
        "@id": `${SITE.url}/#business`,
        name: "Celiium Studio",
        image: absoluteUrl("/og-image.jpg"),
        logo: absoluteUrl("/images/Logo Celiium Studio No BG.png"),
        description:
          "Software house yang membantu bisnis membangun website, aplikasi mobile, UI/UX design, dan custom software.",
        url: SITE.url,
        telephone: SITE.contact.phone,
        email: SITE.contact.email,
        priceRange: SITE.priceRange,
        address: {
          "@type": "PostalAddress",
          streetAddress: SITE.address.street,
          addressLocality: SITE.address.locality,
          addressRegion: SITE.address.region,
          postalCode: SITE.address.postalCode,
          addressCountry: SITE.address.country,
        },
        areaServed: { "@type": "Country", name: "Indonesia" },
        openingHoursSpecification: [
          {
            "@type": "OpeningHoursSpecification",
            dayOfWeek: [...SITE.openingHours.days],
            opens: SITE.openingHours.opens,
            closes: SITE.openingHours.closes,
          },
        ],
        sameAs: [SITE.social.instagram, SITE.social.linkedin],
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: "Layanan Celiium Studio",
          itemListElement: SITE.services.map((nama) => ({
            "@type": "Offer",
            itemOffered: { "@type": "Service", name: nama },
          })),
        },
      },
      {
        "@type": "WebSite",
        "@id": `${SITE.url}/#website`,
        url: SITE.url,
        name: "Celiium Studio",
        inLanguage: SITE.language,
        publisher: { "@id": `${SITE.url}/#business` },
      },
      {
        "@type": "FAQPage",
        "@id": `${SITE.url}/#faq`,
        mainEntity: FAQS.map((item) => ({
          "@type": "Question",
          name: item.q,
          acceptedAnswer: { "@type": "Answer", text: item.a },
        })),
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <HeroSection />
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

"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Container } from "@/components/ui/Container";
import { CheckCircle2, ArrowRight } from "lucide-react";
import Link from "next/link";
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";

const PRICING_PLANS = [
  {
    name: "Essential",
    category: "Website",
    price: "Rp 1.750.000",
    desc: "Cocok untuk UMKM & Campaign Marketing",
    features: ["1-2 Halaman (Single Page)", "Responsive Design (Mobile & Desktop)", "Modern UI Design", "Contact Form", "Basic On-Page SEO", "Social Media Integration", "WhatsApp Integration", "Domain + Hosting 1 Tahun", "Email Bisnis 1 Tahun", "Gratis Revisi Minor", "Gratis 1x Revisi Mayor", "Gratis Maintenance 7 Hari"],
    time: "3-5 Hari",
    isPopular: false,
  },
  {
    name: "Business",
    category: "Website",
    price: "Rp 2.800.000",
    desc: "Representasi perusahaan profesional",
    features: ["4-6 Halaman (Multi Page)", "Responsive Design (Mobile & Desktop)", "Premium UI Design", "Contact Form", "Gallery", "Basic SEO", "Google Maps Integration", "Social Media Integration", "WhatsApp Integration", "Domain + Hosting 1 Tahun", "Email Bisnis 1 Tahun", "Gratis Revisi Minor", "Gratis 2x Revisi Mayor", "Gratis Maintenance 14 Hari"],
    time: "7-14 Hari",
    isPopular: true,
  },
  {
    name: "Custom",
    category: "Website",
    price: "By Quotation",
    desc: "Dashboard Custom",
    features: ["Jumlah Halaman Fleksibel", "Responsive Design (Mobile & Desktop)", "Custom UI Design", "Dashboard Admin", "Multi Role User (Optional)", "CMS (Optional)", "Optimisasi SEO", "Payment Gateway (Optional)", "Third Party Api (Optional)", "Domain + Hosting 1 Tahun", "Email Bisnis 1 Tahun", "Gratis Revisi Minor", "Gratis 3x Revisi Mayor", "Dokumentasi System", "Training Admin", "Gratis Maintenance 1 Bulan"],
    time: "Custom (TBD)",
    isPopular: false,
  },
  {
    name: "Essential",
    category: "Mobile",
    price: "Rp 4.800.000",
    desc: "Cocok untuk MVP & aplikasi sederhana",
    features: [
      "2-4 Halaman (Screen)",
      "Android APK",
      "Responsive Mobile UI",
      "Modern UI Design",
      "Navigation & Authentication",
      "Firebase Integration",
      "Basic API Integration",
      "Gratis Revisi Minor",
      "Gratis 1x Revisi Mayor",
      "Gratis Maintenance 7 Hari"
    ],
    time: "7-14 Hari",
    isPopular: false,
  },
  {
    name: "Business",
    category: "Mobile",
    price: "Rp 13.000.000",
    desc: "Aplikasi bisnis dengan fitur lebih lengkap",
    features: [
      "5-10 Halaman (Screen)",
      "Android APK",
      "Premium UI Design",
      "Authentication",
      "REST API Integration",
      "Push Notification",
      "Dashboard Admin",
      "Google Maps Integration",
      "Firebase Integration",
      "Gratis Revisi Minor",
      "Gratis 2x Revisi Mayor",
      "Gratis Maintenance 14 Hari"
    ],
    time: "2-4 Minggu",
    isPopular: true,
  },
  {
    name: "Custom",
    category: "Mobile",
    price: "By Quotation",
    desc: "Aplikasi custom sesuai kebutuhan bisnis",
    features: [
      "Jumlah Screen Fleksibel",
      "Android & iOS (Opsional)",
      "Custom UI/UX Design",
      "Dashboard Admin",
      "Multi Role User",
      "CMS (Opsional)",
      "Payment Gateway (Opsional)",
      "Third Party API (Opsional)",
      "Firebase Integration",
      "Push Notification",
      "Dokumentasi Sistem",
      "Training Admin",
      "Gratis Revisi Minor",
      "Gratis 3x Revisi Mayor",
      "Gratis Maintenance 1 Bulan"
    ],
    time: "Custom (TBD",
    isPopular: false,
  },
  {
    name: "Essential",
    category: "UI/UX",
    price: "Rp 500.000",
    desc: "Cocok untuk landing page & MVP",
    features: [
      "2-4 Screen Design",
      "Modern UI Design",
      "Mobile / Desktop Design",
      "Interactive Prototype",
      "Design System Basic",
      "Asset Export",
      "Gratis Revisi Minor",
      "Gratis 1x Revisi Mayor"
    ],
    time: "2-5 Hari",
    isPopular: false,
  },
  {
    name: "Business",
    category: "UI/UX",
    price: "Rp 2.350.000",
    desc: "Desain profesional untuk website & aplikasi",
    features: [
      "5-15 Screen Design",
      "Premium UI Design",
      "UX Research Basic",
      "Wireframe",
      "Interactive Prototype",
      "Design System",
      "Developer Handoff",
      "Asset Export",
      "Gratis Revisi Minor",
      "Gratis 2x Revisi Mayor"
    ],
    time: "5-10 Hari",
    isPopular: true,
  },
  {
    name: "Custom",
    category: "UI/UX",
    price: "Rp. 5.200.000",
    desc: "UI/UX sesuai kebutuhan bisnis",
    features: [
      "Jumlah Screen Fleksibel",
      "UI/UX Research",
      "User Flow",
      "Information Architecture",
      "Wireframe",
      "Custom UI Design",
      "Interactive Prototype",
      "Design System Lengkap",
      "Developer Handoff",
      "Gratis Revisi Minor",
      "Gratis 3x Revisi Mayor"
    ],
    time: "Custom (TBD)",
    isPopular: false,
  },
];

const CATEGORIES = ["Website", "Mobile", "UI/UX"];

export function PricingSection() {
  const [activeCategory, setActiveCategory] = useState("Website");

  const filteredPlans = PRICING_PLANS.filter(plan => plan.category === activeCategory);

  return (
    <section id="pricing" className="py-20 lg:py-32 bg-gray-50 relative overflow-hidden">
      <div className="absolute top-1/4 right-0 w-[30%] h-[30%] rounded-full bg-blue-100/50 blur-[120px] pointer-events-none" />

      <Container>
        <div className="text-center max-w-2xl mx-auto mb-16 relative z-10">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl lg:text-4xl font-bold text-secondary font-heading mb-4"
          >
            Paket Layanan
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-gray-600 text-lg mb-8"
          >
            Harga yang transparan untuk hasil yang maksimal.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex flex-wrap justify-center gap-2 mb-8"
          >
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-all duration-300 ${activeCategory === cat
                  ? "bg-secondary text-white shadow-md"
                  : "bg-white text-gray-600 hover:bg-gray-100 border border-gray-200"
                  }`}
              >
                {cat}
              </button>
            ))}
          </motion.div>
        </div>

        <motion.div layout className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 relative z-10">
          {filteredPlans.map((plan, index) => (
            <motion.div
              key={plan.name}
              layout
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="h-full"
            >
              <Card className={`h-full flex flex-col relative transition-all duration-300 hover:-translate-y-2 hover:shadow-xl ${plan.isPopular ? 'border-primary shadow-md' : 'border-gray-200'}`}>
                {plan.isPopular && (
                  <div className="absolute -top-0 inset-x-0 flex justify-center">
                    <Badge variant="default" className="bg-primary hover:bg-primary shadow-sm px-3 py-0.5">
                      MOST POPULAR
                    </Badge>
                  </div>
                )}

                <CardHeader className="pb-4">
                  <CardTitle className="text-xl font-bold font-heading">{plan.name}</CardTitle>
                  <CardDescription className="min-h-[40px] text-gray-500">{plan.desc}</CardDescription>
                  <div className="mt-4 flex items-baseline gap-1">
                    {/* <span className="text-sm font-medium text-gray-500">Mulai</span> */}
                    <span className="text-3xl font-bold text-secondary font-heading">{plan.price}</span>
                  </div>
                  <Badge variant="outline" className="w-fit mt-2 bg-blue-50 text-primary border-blue-100">
                    Estimasi: {plan.time}
                  </Badge>
                </CardHeader>

                <CardContent className="flex-1">
                  <ul className="space-y-3">
                    {plan.features.map((feature, idx) => (
                      <li key={idx} className="flex items-start gap-3">
                        <CheckCircle2 className="w-5 h-5 text-primary flex-shrink-0" />
                        <span className="text-gray-600 text-sm leading-tight">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>

                <CardFooter className="pt-6">
                  <Link
                    href="/#contact"
                    className={buttonVariants({ variant: plan.isPopular ? "default" : "outline", className: `w-full group ${plan.isPopular ? 'bg-primary hover:bg-blue-700 text-white' : ''}` })}
                  >
                    Konsultasi Sekarang
                    <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                  </Link>
                </CardFooter>
              </Card>
            </motion.div>
          ))}
        </motion.div>
      </Container>
    </section>
  );
}

"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Container } from "@/components/ui/Container";
import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { DisplayHeading } from "@/components/ui/DisplayHeading";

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
    price: "By Quotation",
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

function Tick({ popular }: { popular: boolean }) {
  return (
    <span
      aria-hidden="true"
      className={`mt-[1px] grid h-5 w-5 flex-none place-items-center rounded-full ${
        popular
          ? "bg-gradient-to-br from-[#0373FF] to-[#A78BFA]"
          : "bg-[#0373FF]"
      }`}
    >
      <svg viewBox="0 0 16 16" className="h-3 w-3" fill="none">
        <path
          d="M3.5 8.4 6.4 11.3 12.5 5"
          stroke="#fff"
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </span>
  );
}

export function PricingSection() {
  const [activeCategory, setActiveCategory] = useState("Website");

  const filteredPlans = PRICING_PLANS.filter(
    (plan) => plan.category === activeCategory
  );

  return (
    <section
      id="pricing"
      className="relative overflow-hidden bg-transparent py-20 lg:py-28"
    >
      <div className="pointer-events-none absolute right-0 top-1/4 h-[30%] w-[30%] rounded-full bg-blue-100/50 blur-[120px]" />

      <Container>
        <div className="relative z-10 mb-8">
          <DisplayHeading
            line1="PRICING"
            note="Harga yang transparan untuk hasil yang maksimal."
          />
        </div>

        {/* Pemilih kategori — pill biru meluncur mengikuti pilihan */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="relative z-10 mb-14 lg:mb-16 flex justify-center"
        >
          <div className="inline-flex rounded-full border border-gray-200 bg-white p-1.5 shadow-[0_18px_40px_-30px_rgba(20,30,70,0.6)]">
            {CATEGORIES.map((cat) => {
              const active = activeCategory === cat;
              return (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className="relative rounded-full px-5 py-2 text-sm font-semibold"
                >
                  {active && (
                    <motion.span
                      layoutId="pricing-pill"
                      transition={{ type: "spring", stiffness: 420, damping: 34 }}
                      className="absolute inset-0 rounded-full bg-[#0373FF] shadow-sm"
                    />
                  )}
                  <span
                    className={`relative z-10 transition-colors duration-200 ${
                      active ? "text-white" : "text-gray-500 hover:text-secondary"
                    }`}
                  >
                    {cat}
                  </span>
                </button>
              );
            })}
          </div>
        </motion.div>

        <div className="relative z-10 grid items-start gap-6 md:grid-cols-2 lg:grid-cols-3 lg:gap-5">
          <AnimatePresence mode="popLayout">
            {filteredPlans.map((plan, index) => {
              const popular = plan.isPopular;

              return (
                <motion.div
                  key={`${plan.category}-${plan.name}`}
                  layout
                  initial={{ opacity: 0, y: 40 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -24 }}
                  whileHover={{ y: -8 }}
                  transition={{
                    duration: 0.5,
                    delay: index * 0.09,
                    ease: [0.22, 0.7, 0.3, 1],
                  }}
                  className={`relative flex h-full flex-col rounded-[26px] p-7 sm:p-8 ${
                    popular
                      ? "z-10 bg-secondary text-white shadow-[0_55px_95px_-45px_rgba(13,24,54,0.9)] lg:-mt-10 lg:py-11"
                      : "border border-gray-100 bg-white shadow-[0_30px_60px_-45px_rgba(20,30,70,0.5)] lg:mt-10"
                  }`}
                >
                  {/* Cahaya lembut di balik kartu populer */}
                  {popular && (
                    <motion.span
                      aria-hidden="true"
                      animate={{ opacity: [0.45, 0.95, 0.45] }}
                      transition={{
                        duration: 4.5,
                        repeat: Infinity,
                        ease: "easeInOut",
                      }}
                      className="pointer-events-none absolute -inset-5 -z-10 rounded-[34px] bg-[radial-gradient(55%_50%_at_50%_0%,rgba(3,115,255,0.45),transparent_72%)] blur-xl"
                    />
                  )}

                  {/* Nama paket + badge */}
                  <div className="flex items-start justify-between gap-3">
                    <h3 className="font-heading text-xl font-bold">
                      {/* warna dipasang di span: aturan h1-h6 di globals.css
                          berada di luar cascade layer sehingga menimpa utility */}
                      <span
                        className={popular ? "text-[#8FB6FF]" : "text-secondary"}
                      >
                        {plan.name}
                      </span>
                    </h3>
                    {popular && (
                      <motion.span
                        animate={{ y: [0, -3, 0] }}
                        transition={{
                          duration: 3.4,
                          repeat: Infinity,
                          ease: "easeInOut",
                        }}
                        className="flex-none rounded-full bg-white/10 px-3.5 py-1.5 text-xs font-semibold text-[#C4B5FD] ring-1 ring-white/15"
                      >
                        Most Popular
                      </motion.span>
                    )}
                  </div>

                  {/* Harga */}
                  <motion.p
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.45, delay: index * 0.09 + 0.12 }}
                    className={`font-heading mt-3 text-[32px] font-bold leading-tight tracking-[-0.02em] ${
                      popular ? "text-white" : "text-secondary"
                    }`}
                  >
                    {plan.price}
                  </motion.p>

                  {/* Deskripsi */}
                  <p
                    className={`mt-2 min-h-[44px] text-sm leading-relaxed ${
                      popular ? "text-white/70" : "text-gray-500"
                    }`}
                  >
                    {plan.desc}
                  </p>

                  {/* Estimasi pengerjaan */}
                  <span
                    className={`mt-3 inline-flex w-fit rounded-full px-3 py-1 text-xs font-medium ${
                      popular
                        ? "bg-white/10 text-white/80"
                        : "bg-blue-50 text-[#0373FF]"
                    }`}
                  >
                    Estimasi: {plan.time}
                  </span>

                  {/* Tombol */}
                  <Link
                    href="/#contact"
                    className={`group mt-6 inline-flex h-12 w-full items-center justify-center rounded-[14px] text-sm font-semibold transition-all duration-300 ${
                      popular
                        ? "bg-gradient-to-r from-[#0373FF] to-[#A78BFA] bg-[length:160%_100%] bg-left text-white hover:bg-right"
                        : "bg-[#0373FF] text-white hover:bg-[#0362dd]"
                    }`}
                  >
                    Konsultasi Sekarang
                    <ArrowRight className="ml-2 h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                  </Link>

                  {/* Pemisah */}
                  <div
                    className={`my-7 h-px w-full ${
                      popular ? "bg-white/15" : "bg-gray-100"
                    }`}
                  />

                  <p
                    className={`text-base font-medium ${
                      popular ? "text-white" : "text-secondary"
                    }`}
                  >
                    Yang termasuk :
                  </p>

                  <ul className="mt-5 space-y-3.5">
                    {plan.features.map((feature, idx) => (
                      <motion.li
                        key={idx}
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{
                          duration: 0.32,
                          delay: 0.2 + idx * 0.035,
                        }}
                        className="flex items-start gap-3"
                      >
                        <Tick popular={popular} />
                        <span
                          className={`text-sm leading-snug ${
                            popular ? "text-white/85" : "text-gray-600"
                          }`}
                        >
                          {feature}
                        </span>
                      </motion.li>
                    ))}
                  </ul>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>
      </Container>
    </section>
  );
}

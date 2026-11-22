"use client";

import { motion } from "framer-motion";
import { Container } from "@/components/ui/Container";
import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { SectionHeading } from "@/components/ui/SectionHeading";

type Mockup = "browser" | "phone" | "artboard" | "diagram";

type Service = {
  title: string;
  desc: string;
  /** Deliverable utama — diambil dari paket di section Harga */
  features: string[];
  price: string;
  time: string;
  cta: { label: string; href: string };
  mockup: Mockup;
  from: string;
  to: string;
};

const SERVICES: Service[] = [
  {
    title: "Website Development",
    desc: "Landing Page, Company Profile, Corporate Website, Dashboard, ERP, dan CRM.",
    features: [
      "Responsive mobile & desktop",
      "Basic On-Page SEO",
      "Domain + hosting 1 tahun",
    ],
    price: "Mulai Rp 1.750.000",
    time: "3-5 hari",
    cta: { label: "Lihat paket", href: "/#pricing" },
    mockup: "browser",
    from: "#0373FF",
    to: "#5B9BFF",
  },
  {
    title: "Mobile App Development",
    desc: "Aplikasi Android & iOS native atau cross-platform menggunakan Flutter.",
    features: ["Android APK siap rilis", "Navigation & Authentication"],
    price: "Mulai Rp 4.800.000",
    time: "7-14 hari",
    cta: { label: "Lihat paket", href: "/#pricing" },
    mockup: "phone",
    from: "#4F6FF5",
    to: "#93A9FF",
  },
  {
    title: "UI/UX Design",
    desc: "User Research, Wireframing, High Fidelity Prototyping, dan Design System.",
    features: ["Interactive Prototype", "Design System Basic"],
    price: "Mulai Rp 500.000",
    time: "2-5 hari",
    cta: { label: "Lihat contoh", href: "/#portfolio" },
    mockup: "artboard",
    from: "#8B5CF6",
    to: "#C4B5FD",
  },
  {
    title: "Custom Software",
    desc: "SaaS, Sistem Otomatisasi, dan Integrasi API yang kompleks.",
    features: ["Dashboard Admin & multi role", "Dokumentasi sistem"],
    price: "By Quotation",
    time: "Custom",
    cta: { label: "Diskusikan kebutuhan", href: "/#contact" },
    mockup: "diagram",
    from: "#0373FF",
    to: "#A78BFA",
  },
];

/* ---------- Mockup kecil, digambar murni dengan elemen biasa ---------- */

function BrowserMockup() {
  return (
    <div className="absolute inset-x-7 bottom-[-44px] top-7 overflow-hidden rounded-t-2xl bg-white shadow-[0_24px_50px_-24px_rgba(10,20,50,0.45)]">
      <div className="flex h-7 items-center gap-1.5 border-b border-gray-100 bg-[#F6F7F9] px-3">
        <span className="h-[7px] w-[7px] rounded-full bg-[#d7dbe3]" />
        <span className="h-[7px] w-[7px] rounded-full bg-[#d7dbe3]" />
        <span className="h-[7px] w-[7px] rounded-full bg-[#d7dbe3]" />
        <span className="ml-2 h-[11px] flex-1 rounded-full bg-[#e9edf4]" />
      </div>
      <div className="p-4">
        <div className="mb-3 h-14 rounded-lg bg-gradient-to-br from-[#dbeafe] to-[#ede9fe]" />
        <div className="mb-2 h-2 w-[70%] rounded-full bg-[#e9edf4]" />
        <div className="mb-3 h-2 w-[45%] rounded-full bg-[#e9edf4]" />
        <div className="grid grid-cols-3 gap-2">
          <div className="h-8 rounded-md bg-[#f1f4f9]" />
          <div className="h-8 rounded-md bg-[#f1f4f9]" />
          <div className="h-8 rounded-md bg-[#f1f4f9]" />
        </div>
      </div>
    </div>
  );
}

function PhoneMockup() {
  return (
    <div className="absolute left-1/2 top-6 h-[150px] w-[104px] -translate-x-1/2 overflow-hidden rounded-2xl bg-white p-2.5 shadow-[0_20px_40px_-18px_rgba(10,20,50,0.5)]">
      <span className="mx-auto mb-2 block h-1 w-8 rounded-full bg-[#e5e9f0]" />
      <div className="mb-1.5 h-[22px] rounded-md bg-gradient-to-r from-[#dbeafe] to-[#ede9fe]" />
      <div className="mb-1.5 h-[22px] rounded-md bg-[#f1f4f9]" />
      <div className="mb-1.5 h-[22px] rounded-md bg-[#f1f4f9]" />
      <div className="h-[22px] rounded-md bg-[#f1f4f9]" />
    </div>
  );
}

function ArtboardMockup() {
  return (
    <div className="absolute left-1/2 top-1/2 h-[68%] w-[78%] -translate-x-1/2 -translate-y-1/2 grid grid-cols-[30px_1fr] gap-2.5 rounded-xl bg-white p-3 shadow-[0_20px_40px_-20px_rgba(10,20,50,0.4)]">
      <div className="rounded-md bg-[#f3f4f8]" />
      <div className="grid grid-rows-[auto_1fr] gap-2">
        <div className="h-3.5 rounded bg-[#eceff5]" />
        <div className="grid grid-cols-2 gap-2">
          <div className="rounded-md bg-gradient-to-br from-[#ede9fe] to-[#dbeafe]" />
          <div className="rounded-md bg-[#f3f4f8]" />
        </div>
      </div>
    </div>
  );
}

function DiagramMockup() {
  const node =
    "rounded-lg bg-white px-2.5 py-1.5 text-[10.5px] font-semibold text-secondary shadow-[0_10px_24px_-12px_rgba(10,20,50,0.5)]";
  return (
    <div className="absolute inset-0 grid place-items-center">
      <div className="flex items-center gap-2">
        <span className={node}>App</span>
        <span className="h-px w-5 bg-white/70" />
        <span className={node}>API</span>
        <span className="h-px w-5 bg-white/70" />
        <span className={node}>DB</span>
      </div>
    </div>
  );
}

function Visual({
  service,
  className = "",
}: {
  service: Service;
  className?: string;
}) {
  return (
    <div
      className={`relative overflow-hidden rounded-[18px] ${className}`}
      style={{
        backgroundImage: `linear-gradient(135deg, ${service.from}, ${service.to})`,
      }}
    >
      {/* garis grid tipis, senada dengan background halaman */}
      <span
        aria-hidden="true"
        className="absolute inset-0 opacity-25"
        style={{
          backgroundImage:
            "linear-gradient(to right,rgba(255,255,255,.35) 1px,transparent 1px)," +
            "linear-gradient(to bottom,rgba(255,255,255,.35) 1px,transparent 1px)",
          backgroundSize: "50px 50px",
        }}
      />
      <div className="absolute inset-0 transition-transform duration-500 group-hover:scale-[1.03]">
        {service.mockup === "browser" && <BrowserMockup />}
        {service.mockup === "phone" && <PhoneMockup />}
        {service.mockup === "artboard" && <ArtboardMockup />}
        {service.mockup === "diagram" && <DiagramMockup />}
      </div>
    </div>
  );
}

function Tick() {
  return (
    <span
      aria-hidden="true"
      className="mt-[3px] grid h-[17px] w-[17px] flex-none place-items-center rounded-full bg-[#0373FF]"
    >
      <svg viewBox="0 0 16 16" className="h-2.5 w-2.5" fill="none">
        <path
          d="M3.5 8.4 6.4 11.3 12.5 5"
          stroke="#fff"
          strokeWidth="2.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </span>
  );
}

function Detail({ service }: { service: Service }) {
  return (
    <>
      <ul className="mt-4 grid gap-2.5">
        {service.features.map((f) => (
          <li
            key={f}
            className="flex items-start gap-2.5 text-[13.5px] leading-snug text-gray-600"
          >
            <Tick />
            {f}
          </li>
        ))}
      </ul>

      <div className="mt-4 flex flex-wrap gap-2">
        <span className="rounded-full bg-[#EEF4FF] px-3 py-1.5 text-xs font-semibold text-[#0373FF]">
          {service.price}
        </span>
        <span className="rounded-full bg-[#F5F3FF] px-3 py-1.5 text-xs font-semibold text-[#7C3AED]">
          {service.time}
        </span>
      </div>

      <span className="mt-5 inline-flex items-center gap-2 text-[15px] font-semibold text-secondary">
        {service.cta.label}
        <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
      </span>
    </>
  );
}

export function ServicesSection() {
  const [featured, ...rest] = SERVICES;

  return (
    <section id="services" className="bg-transparent py-20 lg:py-28">
      <Container>
        <div className="mb-14 lg:mb-16">
          <SectionHeading
            eyebrow="Service"
            align="left"
            quote="Solusi digital end-to-end untuk memenuhi kebutuhan spesifik bisnis Anda, dirancang dengan teknologi terbaik."
          />
        </div>

        <div className="grid gap-6 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)]">
          {/* ===== Kartu besar (kiri) ===== */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.55 }}
            className="flex"
          >
            <Link
              href={featured.cta.href}
              className="group flex w-full flex-col rounded-[26px] border border-gray-100 bg-white p-4 shadow-[0_30px_60px_-45px_rgba(20,30,70,0.5)] transition-transform duration-300 hover:-translate-y-1"
            >
              <Visual service={featured} className="min-h-[300px] flex-1" />

              <div className="px-3 pb-3 pt-7">
                <h3 className="font-heading text-2xl font-bold tracking-[-0.01em]">
                  <span className="text-secondary">{featured.title}</span>
                </h3>
                <p className="mt-2.5 text-[15px] leading-relaxed text-gray-500">
                  {featured.desc}
                </p>
                <Detail service={featured} />
              </div>
            </Link>
          </motion.div>

          {/* ===== Kartu mendatar (kanan) ===== */}
          <div className="flex flex-col gap-6">
            {rest.map((service, index) => (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.5, delay: 0.1 + index * 0.1 }}
                className="flex-1"
              >
                <Link
                  href={service.cta.href}
                  className="group flex h-full flex-col gap-5 rounded-[26px] border border-gray-100 bg-white p-4 shadow-[0_30px_60px_-45px_rgba(20,30,70,0.5)] transition-transform duration-300 hover:-translate-y-1 sm:flex-row sm:items-stretch"
                >
                  <Visual
                    service={service}
                    className="min-h-[190px] sm:w-[42%] sm:flex-none"
                  />

                  <div className="flex flex-col justify-center px-3 pb-3 sm:py-4 sm:pr-5">
                    <h3 className="font-heading text-xl font-bold tracking-[-0.01em]">
                      <span className="text-secondary">{service.title}</span>
                    </h3>
                    <p className="mt-2 text-[14.5px] leading-relaxed text-gray-500">
                      {service.desc}
                    </p>
                    <Detail service={service} />
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}

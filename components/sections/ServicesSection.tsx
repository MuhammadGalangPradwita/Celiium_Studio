"use client";

import { motion } from "framer-motion";
import { Container } from "@/components/ui/Container";
import { Monitor, Smartphone, PenTool, Database, ShieldCheck, ArrowRight } from "lucide-react";
import Link from "next/link";

const SERVICES = [
  {
    icon: Monitor,
    title: "Website Development",
    desc: "Landing Page, Company Profile, Corporate Website, Dashboard, ERP, danCRM.",
    color: "text-blue-600",
    bgColor: "bg-blue-50",
  },
  {
    icon: Smartphone,
    title: "Mobile App Development",
    desc: "Aplikasi Android & iOS native atau cross-platform menggunakan Flutter.",
    color: "text-cyan-600",
    bgColor: "bg-cyan-50",
  },
  {
    icon: PenTool,
    title: "UI/UX Design",
    desc: "User Research, Wireframing, High Fidelity Prototyping, dan Design System.",
    color: "text-purple-600",
    bgColor: "bg-purple-50",
  },
  {
    icon: Database,
    title: "Custom Software",
    desc: "SaaS, Sistem Otomatisasi, dan Integrasi API yang kompleks.",
    color: "text-orange-600",
    bgColor: "bg-orange-50",
  },
];

export function ServicesSection() {
  return (
    <section id="services" className="py-20 lg:py-32 bg-gray-50">
      <Container>
        <div className="text-center max-w-2xl mx-auto mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl lg:text-4xl font-bold text-secondary font-heading mb-4"
          >
            Layanan Kami
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-gray-600 text-lg"
          >
            Solusi digital end-to-end untuk memenuhi kebutuhan spesifik bisnis Anda, dirancang dengan teknologi terbaik.
          </motion.p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {SERVICES.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-white rounded-2xl p-8 shadow-sm hover:shadow-[0_20px_40px_rgb(0,0,0,0.06)] hover:-translate-y-1 transition-all duration-300 group"
            >
              <div className={`w-14 h-14 ${service.bgColor} rounded-xl flex items-center justify-center mb-6`}>
                <service.icon className={`w-7 h-7 ${service.color}`} />
              </div>
              <h3 className="text-xl font-bold text-secondary font-heading mb-3">{service.title}</h3>
              <p className="text-gray-500 mb-6 leading-relaxed">
                {service.desc}
              </p>
              <Link 
                href="/#contact" 
                className="inline-flex items-center gap-2 text-sm font-semibold text-primary group-hover:text-blue-700 transition-colors"
              >
                Pelajari Lebih Lanjut
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  );
}

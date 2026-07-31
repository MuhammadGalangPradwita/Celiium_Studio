"use client";

import { motion, Variants } from "framer-motion";
import Link from "next/link";
import { ArrowRight, Code2, Layout, Smartphone } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { cn } from "@/lib/utils";

const getMonthsExperience = () => {
  const startDate = new Date("2026-03-01"); // Celiium Studio start date
  const currentDate = new Date();
  const months = (currentDate.getFullYear() - startDate.getFullYear()) * 12 + (currentDate.getMonth() - startDate.getMonth());
  return `${Math.max(4, months)}+`;
};

const STATS = [
  { value: "3+", label: "Project Completed" },
  { value: "3+", label: "Happy Clients" },
  { value: getMonthsExperience(), label: "Months Experience" },
  { value: "98%", label: "Client Satisfaction" },
];

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2,
    },
  },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: "easeOut",
    },
  },
};

export function HeroSection() {
  return (
    <section className="relative pt-32 pb-20 lg:pt-20 lg:pb-32 overflow-hidden bg-white">
      {/* Premium Background Gradients */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden -z-10 pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-blue-100/50 blur-[120px]" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] rounded-full bg-cyan-100/50 blur-[120px]" />
      </div>

      <Container>
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-8 items-center">

          {/* Left Content */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="max-w-2xl"
          >
            <motion.div variants={itemVariants} className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 text-primary text-sm font-medium mb-6 border border-blue-100">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
              </span>
              Transformasi Digital Bisnis Anda
            </motion.div>

            <motion.h1
              variants={itemVariants}
              className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-[1.15] text-secondary font-heading mb-6"
            >
              Bangun Solusi <br className="hidden sm:block" />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent">
                Digital Modern
              </span>{" "}
              Bersama Kami
            </motion.h1>

            <motion.p
              variants={itemVariants}
              className="text-lg text-gray-600 mb-8 max-w-xl leading-relaxed"
            >
              Celiium Studio membantu bisnis Anda berkembang melalui layanan pengembangan website, aplikasi mobile, dan UI/UX Design dengan teknologi terkini.
            </motion.p>

            <motion.div variants={itemVariants} className="flex flex-col sm:flex-row gap-4">
              <Link
                href="/#contact"
                className="inline-flex items-center justify-center px-8 py-4 text-lg font-semibold text-white bg-primary rounded-full hover:bg-blue-700 transition-colors hover:scale-105"
              >
                Konsultasi Gratis
              </Link>
              <Link
                href="/#portfolio"
                className="inline-flex items-center justify-center px-8 py-4 text-lg font-semibold text-secondary bg-white border border-gray-200 rounded-full hover:bg-gray-50 transition-colors hover:scale-105"
              >
                Lihat Portofolio
              </Link>
            </motion.div>
          </motion.div>

          {/* Right Content - Abstract Hero Graphic */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative lg:h-[600px] hidden md:block"
          >
            <div className="absolute inset-0 bg-gradient-to-tr from-blue-50 to-cyan-50 rounded-3xl overflow-hidden border border-white shadow-[0_20px_60px_-15px_rgba(0,0,0,0.05)]">
              {/* Decorative Elements simulating a modern UI */}
              <div className="absolute top-8 left-8 right-8 bottom-8 rounded-2xl bg-white shadow-sm border border-gray-100 overflow-hidden flex flex-col">
                <div className="h-12 border-b border-gray-50 flex items-center px-4 gap-2">
                  <div className="w-3 h-3 rounded-full bg-red-400" />
                  <div className="w-3 h-3 rounded-full bg-yellow-400" />
                  <div className="w-3 h-3 rounded-full bg-green-400" />
                </div>
                <div className="p-8 grid grid-cols-2 gap-6 opacity-80 h-full">
                  <div className="space-y-4">
                    <div className="h-8 w-3/4 bg-gray-100 rounded-lg animate-pulse" />
                    <div className="h-4 w-full bg-gray-50 rounded animate-pulse" />
                    <div className="h-4 w-5/6 bg-gray-50 rounded animate-pulse" />
                    <div className="h-32 w-full bg-blue-50 rounded-xl mt-6 flex items-center justify-center">
                      <Code2 className="w-8 h-8 text-primary/40" />
                    </div>
                  </div>
                  <div className="space-y-6">
                    <div className="h-24 w-full bg-cyan-50 rounded-xl flex items-center justify-center">
                      <Layout className="w-8 h-8 text-accent/40" />
                    </div>
                    <div className="h-24 w-full bg-purple-50 rounded-xl flex items-center justify-center">
                      <Smartphone className="w-8 h-8 text-purple-400/40" />
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Floating Badge */}
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
              className="absolute -left-6 top-1/4 bg-white p-4 rounded-2xl shadow-[0_20px_40px_rgb(0,0,0,0.08)] border border-gray-100 flex items-center gap-4"
            >
              <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                <span className="text-xl font-bold text-primary">98%</span>
              </div>
              <div>
                <p className="text-sm font-semibold text-secondary">Client Satisfaction</p>
                <p className="text-xs text-gray-500">Based on recent projects</p>
              </div>
            </motion.div>
          </motion.div>
        </div>

        {/* Company Statistics */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="mt-20 pt-10 border-t border-gray-100"
        >
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 lg:gap-12 text-center md:text-left">
            {STATS.map((stat, index) => (
              <div key={index} className="flex flex-col gap-2">
                <span className="text-3xl lg:text-4xl font-bold text-secondary font-heading">
                  {stat.value}
                </span>
                <span className="text-sm font-medium text-gray-500 uppercase tracking-wider">
                  {stat.label}
                </span>
              </div>
            ))}
          </div>
        </motion.div>
      </Container>
    </section>
  );
}

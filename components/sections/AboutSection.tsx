"use client";

import { useEffect, useRef, useState } from "react";
import { animate, motion, useInView } from "framer-motion";
import { Container } from "@/components/ui/Container";
import { CheckCircle2, Shield, Zap, Clock, Users, TrendingUp } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";

const VALUES = [
  { icon: Users, title: "Tim Berpengalaman", desc: "Didukung oleh Tim berpengalaman di bidang pengembangan perangkat lunak." },
  { icon: Zap, title: "Teknologi Modern", desc: "Menggunakan stack teknologi terbaru yang cepat dan aman." },
  { icon: Shield, title: "Garansi Maintenance", desc: "Dukungan penuh setelah proyek selesai." },
  { icon: Clock, title: "Tepat Waktu", desc: "Komitmen kami untuk menyelesaikan proyek sesuai jadwal." },
];

const BARS: [number, number][] = [
  [10, 26],
  [38, 46],
  [66, 18],
  [94, 38],
  [122, 30],
  [150, 52],
  [178, 22],
  [196, 40],
];

/** Angka yang berhitung naik saat masuk layar */
function CountUp({
  to,
  suffix = "",
  duration = 1.2,
}: {
  to: number;
  suffix?: string;
  duration?: number;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (!inView) return;
    const controls = animate(0, to, {
      duration,
      ease: "easeOut",
      onUpdate: (v) => setValue(Math.round(v)),
    });
    return () => controls.stop();
  }, [inView, to, duration]);

  return (
    <span ref={ref}>
      {value}
      {suffix}
    </span>
  );
}

/** Kartu melayang dengan gerak naik-turun halus */
function Floating({
  children,
  className,
  delay = 0,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 18, scale: 0.96 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.55, delay }}
      className={className}
    >
      <motion.div
        animate={{ y: [0, -9, 0] }}
        transition={{
          duration: 5.5,
          repeat: Infinity,
          ease: "easeInOut",
          delay,
        }}
        whileHover={{ scale: 1.03 }}
        className="rounded-2xl bg-white shadow-[0_24px_50px_-28px_rgba(20,30,70,0.45)] ring-1 ring-black/[0.03]"
      >
        {children}
      </motion.div>
    </motion.div>
  );
}

export function AboutSection() {
  const [panelInView, setPanelInView] = useState(false);

  return (
    <section id="about" className="bg-transparent py-20 lg:py-28">
      <Container>
        <SectionHeading
          eyebrow="About"
          align="left"
          quote="“We Build Technology Around The Way Your Business Works”."
          className="mb-14 lg:mb-16"
        />
        <div className="grid items-stretch gap-8 lg:grid-cols-2 lg:gap-10">
          {/* ===== Kolom teks ===== */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            className="flex flex-col justify-center rounded-[28px] border border-gray-100 bg-white p-7 shadow-[0_30px_70px_-50px_rgba(20,30,70,0.5)] sm:p-9"
          >
            <div className="mb-8 space-y-5 text-lg leading-relaxed text-gray-600">
              {[
                "Celiium Studio berkomitmen untuk membantu bisnis dan perusahaan melakukan transformasi digital melalui solusi teknologi yang inovatif dan terukur.",
                "Kami percaya bahwa setiap bisnis memiliki keunikannya sendiri, oleh karena itu kami selalu menghadirkan solusi kustom yang disesuaikan dengan kebutuhan spesifik klien kami, dari startup hingga instansi pemerintah.",
              ].map((text, i) => (
                <motion.p
                  key={i}
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-80px" }}
                  transition={{ duration: 0.5, delay: 0.15 + i * 0.12 }}
                >
                  {text}
                </motion.p>
              ))}
            </div>

            <div className="space-y-4">
              {[
                {
                  title: "Visi Kami",
                  desc: "Menjadi mitra transformasi digital terbaik yang menghasilkan produk teknologi berdampak tinggi.",
                  color: "text-[#0373FF]",
                },
                {
                  title: "Misi Kami",
                  desc: "Memberikan layanan end-to-end dengan kualitas premium, komunikasi transparan, dan teknologi terkini.",
                  color: "text-[#A78BFA]",
                },
              ].map((item, i) => (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, x: -14 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-60px" }}
                  transition={{ duration: 0.45, delay: 0.4 + i * 0.12 }}
                  className="flex items-start gap-3"
                >
                  <CheckCircle2
                    className={`mt-1 h-6 w-6 flex-shrink-0 ${item.color}`}
                  />
                  <div>
                    <h4 className="font-semibold">
                      <span className="text-secondary">{item.title}</span>
                    </h4>
                    <p className="text-sm text-gray-600">{item.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* ===== Panel kartu melayang ===== */}
          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6 }}
            onViewportEnter={() => setPanelInView(true)}
            className="relative isolate h-full min-h-[400px] w-full overflow-hidden rounded-[32px] bg-gradient-to-b from-[#EDF3FF] to-[#F5F2FF] lg:min-h-[480px]"
          >
            {/* Cahaya di tengah panel */}
            <motion.span
              aria-hidden="true"
              animate={{ opacity: [0.55, 0.9, 0.55], scale: [1, 1.08, 1] }}
              transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
              className="pointer-events-none absolute left-1/2 top-1/2 -z-10 h-[46%] w-[46%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(124,92,246,0.55),rgba(3,115,255,0.35)_45%,transparent_72%)] blur-2xl"
            />

            {/* 1. Pill kepuasan klien — cincin terisi + angka berhitung */}
            <Floating className="absolute left-[5%] top-[7%] w-[40%]" delay={0}>
              <div className="flex items-center gap-3 px-4 py-3">
                <svg viewBox="0 0 36 36" className="h-8 w-8 flex-none">
                  <circle
                    cx="18"
                    cy="18"
                    r="15"
                    fill="none"
                    stroke="#E8ECF5"
                    strokeWidth="6"
                  />
                  <motion.circle
                    cx="18"
                    cy="18"
                    r="15"
                    fill="none"
                    stroke="#0373FF"
                    strokeWidth="6"
                    strokeLinecap="round"
                    transform="rotate(-90 18 18)"
                    initial={false}
                    animate={{ pathLength: panelInView ? 0.98 : 0 }}
                    transition={{ duration: 1.3, ease: "easeOut", delay: 0.3 }}
                  />
                </svg>
                <div className="min-w-0">
                  <p className="font-heading text-lg font-bold leading-none text-secondary">
                    <CountUp to={98} suffix="%" />
                  </p>
                  <p className="mt-1 truncate text-[11px] text-gray-400">
                    Kepuasan klien
                  </p>
                </div>
              </div>
            </Floating>

            {/* 2. Kartu project selesai — batang tumbuh dari bawah */}
            <Floating className="absolute right-[3%] top-[16%] w-[62%]" delay={0.15}>
              <div className="px-5 py-4">
                <p className="text-[11px] text-gray-400">Project selesai</p>
                <div className="mt-1 flex items-end justify-between gap-3">
                  <p className="font-heading flex items-center gap-1 text-xl font-bold leading-none text-secondary">
                    <CountUp to={3} suffix="+" duration={0.9} />
                    <motion.span
                      animate={{ y: [0, -3, 0] }}
                      transition={{
                        duration: 2.4,
                        repeat: Infinity,
                        ease: "easeInOut",
                      }}
                    >
                      <TrendingUp className="h-4 w-4 text-[#0373FF]" />
                    </motion.span>
                  </p>
                  <p className="text-[11px] font-medium text-gray-400">
                    3+ Klien
                  </p>
                </div>

                <svg viewBox="0 0 220 70" className="mt-4 h-[70px] w-full">
                  {BARS.map(([x, h], i) => (
                    <motion.rect
                      key={i}
                      x={x}
                      width="14"
                      rx="4"
                      fill={i % 2 === 0 ? "#0373FF" : "#DCE6F8"}
                      initial={false}
                      animate={
                        panelInView
                          ? { height: h, y: 62 - h }
                          : { height: 0, y: 62 }
                      }
                      transition={{
                        duration: 0.6,
                        delay: 0.35 + i * 0.07,
                        ease: [0.22, 0.7, 0.3, 1],
                      }}
                    />
                  ))}
                  <line
                    x1="0"
                    y1="63"
                    x2="220"
                    y2="63"
                    stroke="#EEF1F6"
                    strokeWidth="1.5"
                  />
                </svg>
              </div>
            </Floating>

            {/* 3. Kartu pengalaman — garis menggambar sendiri */}
            <Floating className="absolute bottom-[14%] left-[2%] w-[54%]" delay={0.3}>
              <div className="px-5 py-4">
                <div className="flex items-start justify-between gap-2">
                  <p className="font-heading text-[13px] font-semibold leading-tight text-secondary">
                    Pengalaman
                    <br />
                    Tim
                  </p>
                  <span className="rounded-full bg-[#EEF4FF] px-2 py-0.5 text-[10px] font-semibold text-[#0373FF]">
                    <CountUp to={8} suffix="+ Bulan" duration={0.9} />
                  </span>
                </div>

                <svg viewBox="0 0 200 70" className="mt-3 h-[62px] w-full">
                  <defs>
                    <linearGradient id="about-line" x1="0" y1="0" x2="1" y2="0">
                      <stop offset="0" stopColor="#0373FF" />
                      <stop offset="1" stopColor="#A78BFA" />
                    </linearGradient>
                  </defs>
                  <motion.path
                    d="M4 54 C 26 50, 34 24, 56 34 S 92 56, 112 36 S 150 10, 196 14"
                    fill="none"
                    stroke="url(#about-line)"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    initial={false}
                    animate={{ pathLength: panelInView ? 1 : 0 }}
                    transition={{ duration: 1.5, ease: "easeInOut", delay: 0.4 }}
                  />
                  <motion.circle
                    cx="196"
                    cy="14"
                    r="4"
                    fill="#A78BFA"
                    initial={false}
                    animate={
                      panelInView
                        ? { scale: 1, opacity: 1 }
                        : { scale: 0, opacity: 0 }
                    }
                    transition={{ duration: 0.35, delay: 1.85 }}
                    style={{ transformOrigin: "196px 14px" }}
                  />
                </svg>
              </div>
            </Floating>

            {/* 4. Pill lebar — garis skeleton berdenyut */}
            <Floating className="absolute bottom-[5%] right-[4%] w-[58%]" delay={0.45}>
              <div className="flex items-center gap-3 px-4 py-3">
                <motion.span
                  animate={{ scale: [1, 1.08, 1] }}
                  transition={{
                    duration: 3,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                  className="grid h-10 w-10 flex-none place-items-center rounded-full bg-gradient-to-br from-[#0373FF] to-[#A78BFA] text-xs font-bold text-white"
                >
                  C
                </motion.span>
                <span className="flex-1 space-y-1.5" aria-hidden="true">
                  <motion.span
                    className="block h-2 rounded-full bg-gray-100"
                    initial={false}
                    animate={{ width: panelInView ? "100%" : 0 }}
                    transition={{ duration: 0.7, delay: 0.7 }}
                  />
                  <motion.span
                    className="block h-2 rounded-full bg-gray-100"
                    initial={false}
                    animate={{ width: panelInView ? "60%" : 0 }}
                    transition={{ duration: 0.7, delay: 0.85 }}
                  />
                </span>
                <p className="font-heading flex-none text-base font-bold text-secondary">
                  <CountUp to={3} suffix="+" duration={0.9} />
                </p>
              </div>
            </Floating>
          </motion.div>
        </div>

        {/* ===== Nilai-nilai ===== */}
        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:mt-16 lg:grid-cols-4">
          {VALUES.map((value, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: index * 0.08 }}
              whileHover={{ y: -6 }}
              className="group rounded-2xl border border-transparent bg-gray-50 p-6 transition-colors duration-300 hover:border-gray-100 hover:bg-white hover:shadow-[0_8px_30px_rgb(0,0,0,0.04)]"
            >
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-white text-[#0373FF] shadow-sm transition-transform duration-300 group-hover:scale-110">
                <value.icon className="h-6 w-6" />
              </div>
              <h3 className="mb-2 font-semibold">
                <span className="text-secondary">{value.title}</span>
              </h3>
              <p className="text-sm leading-relaxed text-gray-500">
                {value.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  );
}

"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Container } from "@/components/ui/Container";
import { ArrowRight, ExternalLink, ImageOff } from "lucide-react";
import Link from "next/link";
import Image from "next/image";

import { CATEGORIES, PORTFOLIO_ITEMS } from "@/lib/data/portfolio";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function PortfolioSection() {
  const [activeCategory, setActiveCategory] = useState("All");
  // Dipicu saat grid masuk layar. Dipakai sebagai target `animate`, bukan
  // `whileInView` per kartu, supaya kartu yang baru muncul saat ganti filter
  // tetap ikut beranimasi.
  const [revealed, setRevealed] = useState(false);
  const [gagalMuat, setGagalMuat] = useState<number[]>([]);

  const filteredItems =
    activeCategory === "All"
      ? PORTFOLIO_ITEMS
      : PORTFOLIO_ITEMS.filter((item) => item.category === activeCategory);

  return (
    <section id="portfolio" className="bg-transparent py-20 lg:py-28">
      <Container>
        <div className="mb-14 flex flex-col justify-between gap-6 md:flex-row md:items-end lg:mb-16">
          <div className="max-w-2xl">
            <SectionHeading
              eyebrow="Work"
              align="left"
              quote="Lihat bagaimana kami membantu klien mencapai tujuan bisnis mereka."
            />
          </div>

          {/* Transform animasi masuk ditaruh di pembungkus luar.
              Kalau dipasang di elemen yang sama dengan tombol, posisi pill
              `layoutId` ikut meleset karena induknya punya transform. */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="shrink-0"
          >
            <div className="isolate inline-flex flex-wrap gap-1 rounded-full border border-gray-200 bg-white p-1.5 shadow-[0_18px_40px_-30px_rgba(20,30,70,0.6)]">
              {CATEGORIES.map((cat) => {
                const aktif = activeCategory === cat;
                return (
                  <button
                    key={cat}
                    onClick={() => setActiveCategory(cat)}
                    className="relative rounded-full px-4 py-2 text-sm font-semibold whitespace-nowrap"
                  >
                    {aktif && (
                      <motion.span
                        layoutId="portfolio-pill"
                        transition={{
                          type: "spring",
                          stiffness: 420,
                          damping: 34,
                        }}
                        className="absolute inset-0 rounded-full bg-[#0373FF]"
                      />
                    )}
                    <span
                      className={`relative z-10 transition-colors duration-200 ${
                        aktif
                          ? "text-white"
                          : "text-gray-500 hover:text-secondary"
                      }`}
                    >
                      {cat}
                    </span>
                  </button>
                );
              })}
            </div>
          </motion.div>
        </div>

        <motion.div
          layout
          onViewportEnter={() => setRevealed(true)}
          viewport={{ once: true, margin: "-80px" }}
          className="grid gap-8 sm:grid-cols-2"
        >
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item, index) => (
              <motion.article
                key={item.id}
                layout
                initial={{ opacity: 0, y: 28, scale: 0.96 }}
                animate={
                  revealed
                    ? { opacity: 1, y: 0, scale: 1 }
                    : { opacity: 0, y: 28, scale: 0.96 }
                }
                exit={{ opacity: 0, y: -16, scale: 0.96 }}
                transition={{
                  duration: 0.5,
                  delay: revealed ? index * 0.1 : 0,
                  ease: [0.22, 0.7, 0.3, 1],
                }}
                whileHover={{ y: -8 }}
                className="group relative overflow-hidden rounded-3xl bg-white shadow-[0_30px_60px_-45px_rgba(20,30,70,0.5)] ring-1 ring-gray-100 transition-shadow duration-500 hover:shadow-[0_40px_70px_-40px_rgba(20,30,70,0.55)]"
              >
                {/* Gambar */}
                <div className="relative h-64 w-full overflow-hidden bg-gradient-to-br from-[#EEF3FF] to-[#F5F2FF] sm:h-72">
                  {gagalMuat.includes(item.id) ? (
                    <div className="flex h-full w-full flex-col items-center justify-center gap-2 text-gray-400">
                      <ImageOff className="h-7 w-7" />
                      <span className="px-6 text-center text-xs">
                        Gambar pratinjau belum tersedia
                      </span>
                    </div>
                  ) : (
                    <Image
                      src={item.image}
                      alt={`Pratinjau ${item.title}`}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 540px"
                      className="object-cover transition-transform duration-700 group-hover:scale-[1.06]"
                      onError={() =>
                        setGagalMuat((prev) =>
                          prev.includes(item.id) ? prev : [...prev, item.id]
                        )
                      }
                    />
                  )}

                  {/* Lapisan hover */}
                  <div className="absolute inset-0 z-10 flex items-center justify-center bg-secondary/0 transition-colors duration-500 group-hover:bg-secondary/45">
                    <a
                      href={item.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="pointer-events-none flex translate-y-4 items-center gap-2 rounded-full bg-white px-6 py-3 font-semibold text-secondary opacity-0 shadow-lg transition-all duration-300 group-hover:pointer-events-auto group-hover:translate-y-0 group-hover:opacity-100 hover:scale-105"
                      aria-label={`Lihat detail ${item.title}`}
                    >
                      Lihat Detail <ExternalLink className="h-4 w-4" />
                    </a>
                  </div>
                </div>

                {/* Keterangan */}
                <div className="p-8">
                  <div className="mb-4 flex gap-2">
                    <span className="rounded-full bg-gray-100 px-3 py-1 text-xs font-semibold text-gray-600">
                      {item.category}
                    </span>
                    <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-[#0373FF]">
                      {item.industry}
                    </span>
                  </div>
                  <h3 className="font-heading mb-2 text-2xl font-bold">
                    <span className="text-secondary">{item.title}</span>
                  </h3>
                  {item.tech && (
                    <p className="text-sm text-gray-500">
                      Tech Stack: {item.tech}
                    </p>
                  )}
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Pesan saat filter kosong */}
        {filteredItems.length === 0 && (
          <p className="py-16 text-center text-gray-400">
            Belum ada proyek pada kategori ini.
          </p>
        )}

        <div className="mt-12 text-center">
          <Link
            href="/portfolio"
            className="group inline-flex items-center gap-2 font-semibold text-[#0373FF] transition-colors hover:text-blue-700"
          >
            Lihat Semua Proyek
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>
      </Container>
    </section>
  );
}

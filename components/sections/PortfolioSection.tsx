"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Container } from "@/components/ui/Container";
import { ArrowRight, ExternalLink } from "lucide-react";
import Link from "next/link";
import Image from "next/image";

import { CATEGORIES, PORTFOLIO_ITEMS } from "@/lib/data/portfolio";

export function PortfolioSection() {
  const [activeCategory, setActiveCategory] = useState("All");

  const filteredItems = activeCategory === "All"
    ? PORTFOLIO_ITEMS
    : PORTFOLIO_ITEMS.filter(item => item.category === activeCategory);

  return (
    <section id="portfolio" className="py-20 lg:py-32 bg-gray-50">
      <Container>
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div className="max-w-2xl">
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-3xl lg:text-4xl font-bold text-secondary font-heading mb-4"
            >
              Karya Terbaik Kami
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-gray-600 text-lg"
            >
              Lihat bagaimana kami membantu klien mencapai tujuan bisnis mereka.
            </motion.p>
          </div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide"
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

        <motion.div layout className="grid sm:grid-cols-2 lg:grid-cols-2 gap-8">
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item) => (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4 }}
                className="group relative bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-500"
              >
                {/* Image using next/image */}
                <div className={`w-full h-64 sm:h-80 flex items-center justify-center relative overflow-hidden bg-gray-100`}>
                  <Image
                    src={item.image}
                    alt={`Preview of ${item.title}`}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-700"
                    sizes="(max-width: 768px) 100vw, 50vw"
                  />
                  <div className="absolute inset-0 bg-secondary/0 group-hover:bg-secondary/40 transition-colors duration-500 flex items-center justify-center z-10">
                    <button
                      onClick={(e) => {
                        e.preventDefault();
                        if (item.link) window.location.href = item.link;
                      }}
                      className="opacity-0 group-hover:opacity-100 translate-y-4 group-hover:translate-y-0 bg-white text-secondary px-6 py-3 rounded-full font-semibold flex items-center gap-2 transition-all duration-300 hover:scale-105"
                      aria-label={`Lihat detail ${item.title}`}
                    >
                      Lihat Detail <ExternalLink className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                <div className="p-8">
                  <div className="flex gap-2 mb-4">
                    <span className="px-3 py-1 bg-gray-100 text-gray-600 rounded-full text-xs font-semibold">{item.category}</span>
                    <span className="px-3 py-1 bg-blue-50 text-primary rounded-full text-xs font-semibold">{item.industry}</span>
                  </div>
                  <h3 className="text-2xl font-bold text-secondary font-heading mb-2">{item.title}</h3>
                  <p className="text-gray-500 text-sm">Tech Stack: {item.tech}</p>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        <div className="mt-16 text-center">
          <Link href="/portfolio" className="inline-flex items-center gap-2 text-primary font-semibold hover:text-blue-700 transition-colors">
            Lihat Semua Proyek <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </Container>
    </section>
  );
}

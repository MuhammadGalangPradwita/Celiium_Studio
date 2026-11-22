"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  /** Label kecil di atas judul, mis. "About", "Work", "Customer Says" */
  eyebrow: string;
  /** Kalimat abu di bawah judul */
  quote?: string;
  /** Perataan blok judul. Desain memakai kiri & kanan bergantian antar-section. */
  align?: "left" | "right" | "center";
  className?: string;
}

export function SectionHeading({
  eyebrow,
  quote,
  align = "left",
  className,
}: SectionHeadingProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className={cn(
        "table max-w-full",
        align === "right" && "ml-auto text-right",
        align === "left" && "mr-auto text-left",
        align === "center" && "mx-auto text-center",
        className
      )}
    >
      {/* Judul: eyebrow + nama brand dibungkus satu <h2> supaya tiap section
          punya heading yang unik dan deskriptif, bukan "Celiium Studio" semua. */}
      <h2>
        <span
          className={cn(
            "font-heading block text-[22px] font-extrabold uppercase leading-none tracking-[0.28em] text-secondary sm:text-[28px] lg:text-[38px]",
            align === "right" && "-mr-[0.28em]"
          )}
        >
          {eyebrow}
        </span>
        <span className="font-heading mt-2.5 block whitespace-nowrap text-4xl font-extrabold leading-[1.15] tracking-[-0.025em] sm:text-5xl lg:text-[66px]">
          <span className="text-[#0373FF]">Celiium</span>{" "}
          <span className="bg-gradient-to-r from-[#97A8FD] to-[#C595FA] bg-clip-text text-transparent">
            Studio
          </span>
        </span>
      </h2>


      {/* Kalimat pendukung, rata tengah terhadap judul */}
      {quote && (
        <p className="mt-5 text-center text-sm leading-relaxed text-gray-500 sm:text-base lg:text-xl">
          {quote}
        </p>
      )}
    </motion.div>
  );
}

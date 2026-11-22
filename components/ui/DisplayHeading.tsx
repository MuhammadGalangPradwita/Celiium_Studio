"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

/** Titik sudut kotak seleksi ala Figma */
const HANDLES = [
  "-left-[6px] -top-[6px]",
  "-right-[6px] -top-[6px]",
  "-left-[6px] -bottom-[6px]",
  "-right-[6px] -bottom-[6px]",
];

interface DisplayHeadingProps {
  /** Baris pertama, warna gelap */
  line1: string;
  /** Baris kedua, warna pudar. Boleh dikosongkan untuk judul dua baris. */
  line2?: string;
  /** Baris ketiga di dalam kartu putih, bergradasi */
  highlight?: string;
  /** Kalimat abu di bawah judul */
  note?: string;
  className?: string;
}

export function DisplayHeading({
  line1,
  highlight = "Celiium Studio",
  note,
  className,
}: DisplayHeadingProps) {
  return (
    <div className={cn("relative mx-auto max-w-3xl text-center", className)}>
      <h2 className="font-heading text-[clamp(2.25rem,6.5vw,4.5rem)] font-bold leading-[1.12] tracking-[-0.03em]">
        {/* Baris 1 */}
        <motion.span
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.55, delay: 0.08 }}
          className="block text-secondary"
        >
          {line1}
        </motion.span>

        {/* Baris 2 — pudar */}
        <motion.span
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.55, delay: 0.16 }}
          className="mt-1 block text-gray-300"
        >
        </motion.span>

        {/* Baris 3 — kartu putih + kotak seleksi */}
        <motion.span
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.55, delay: 0.24 }}
          className="relative mt-4 inline-block"
        >
          <span className="relative block rounded-[1.4rem] bg-white px-[0.5em] py-[0.12em] shadow-[0_30px_70px_-45px_rgba(20,30,70,0.55)]">
            <span className="bg-gradient-to-r from-[#0373FF] to-[#A78BFA] bg-clip-text text-transparent">
              {highlight}
            </span>
          </span>

          {/* Kotak seleksi ala Figma */}
          <motion.span
            aria-hidden="true"
            initial={{ opacity: 0, scale: 1.08 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.45, delay: 0.75, ease: "easeOut" }}
            className="pointer-events-none absolute -inset-x-5 -inset-y-3 block rounded-[4px] border-[1.5px] border-[#0373FF]"
          >
            {HANDLES.map((pos, i) => (
              <motion.span
                key={pos}
                initial={{ opacity: 0, scale: 0.4 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.25, delay: 1 + i * 0.07 }}
                className={`absolute h-[11px] w-[11px] rounded-[2px] border-[1.5px] border-[#0373FF] bg-white ${pos}`}
              />
            ))}
          </motion.span>
        </motion.span>
      </h2>

      {note && (
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.45, delay: 1.1 }}
          className="mx-auto mt-10 max-w-xl text-base text-gray-500 sm:text-lg"
        >
          {note}
        </motion.p>
      )}
    </div>
  );
}

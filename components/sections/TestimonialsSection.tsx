"use client";

import { motion } from "framer-motion";
import { Container } from "@/components/ui/Container";
import { MessageCircle, Star } from "lucide-react";

const TESTIMONIALS = [
  {
    name: "Nama Klien",
    role: "Founder — Nama Perusahaan",
    text: "[Tulis testimoni klien di sini — misalnya soal proses kerja, komunikasi tim, dan hasil setelah sistem dipakai.]",
    rating: 5,
  },
  {
    name: "Nama Klien",
    role: "Operasional — Nama Perusahaan",
    text: "[Tulis testimoni klien di sini — misalnya perubahan pada proses operasional setelah memakai solusi dari Celiium Studio.]",
    rating: 5,
  },
  {
    name: "Nama Klien",
    role: "Owner — Nama Perusahaan",
    text: "[Tulis testimoni klien di sini — misalnya soal ketepatan waktu pengerjaan dan dukungan setelah proyek selesai.]",
    rating: 5,
  },
  {
    name: "Nama Klien",
    role: "Marketing — Nama Perusahaan",
    text: "[Tulis testimoni klien di sini — misalnya dampak website baru terhadap jumlah pertanyaan yang masuk.]",
    rating: 5,
  },
];

/** Titik sudut kotak seleksi ala Figma */
const HANDLES = [
  "-left-[6px] -top-[6px]",
  "-right-[6px] -top-[6px]",
  "-left-[6px] -bottom-[6px]",
  "-right-[6px] -bottom-[6px]",
];

function TestimonialRow({
  t,
}: {
  t: (typeof TESTIMONIALS)[number];
}) {
  return (
    <article className="flex items-start gap-4 rounded-2xl border border-gray-100 bg-white/90 p-5 shadow-[0_18px_40px_-32px_rgba(20,30,70,0.6)] backdrop-blur">
      <div className="grid h-11 w-11 flex-none place-items-center rounded-full bg-gradient-to-br from-[#0373FF] to-[#A78BFA] text-base font-bold text-white">
        {t.name?.trim()?.[0] ?? "C"}
      </div>

      <div className="min-w-0 flex-1 text-left">
        <div className="flex items-center justify-between gap-3">
          <p className="truncate font-semibold text-secondary">{t.name}</p>
          <div className="flex flex-none gap-0.5">
            {Array.from({ length: t.rating }).map((_, i) => (
              <Star
                key={i}
                className="h-3.5 w-3.5 fill-yellow-400 text-yellow-400"
              />
            ))}
          </div>
        </div>
        <p className="truncate text-xs text-gray-400">{t.role}</p>
        <p className="mt-1.5 line-clamp-2 text-sm leading-relaxed text-gray-600">
          {t.text}
        </p>
      </div>
    </article>
  );
}

export function TestimonialsSection() {
  const loop = [...TESTIMONIALS, ...TESTIMONIALS];

  return (
    <section
      id="testimonials"
      className="overflow-hidden bg-transparent py-20 lg:py-28"
    >
      <Container>
        <div className="relative mx-auto max-w-3xl text-center">
          <motion.span
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-sm font-medium text-secondary shadow-[0_16px_40px_-26px_rgba(20,30,70,0.6)]"
          >
          </motion.span>

          {/* Judul besar */}
          <h2 className="font-heading mt-8 text-[clamp(2.25rem,6.5vw,4.5rem)] font-bold leading-[1.12] tracking-[-0.03em]">
            {/* Baris 1 */}
            <motion.span
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.55, delay: 0.08 }}
              className="block text-secondary"
            >
              What They Say
            </motion.span>

            {/* Baris 2 — pudar */}
            <motion.span
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.55, delay: 0.16 }}
              className="mt-1 block text-gray-300"
            >
              About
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
                  Celiium Studio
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

          {/* Tag highlight */}
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.45, delay: 1.3 }}
            className="mt-10"
          >
          </motion.p>
        </div>

        {/* ===== Kartu testimoni berjalan ===== */}
        <div className="relative mx-auto mt-16 h-[330px] max-w-2xl overflow-hidden [mask-image:linear-gradient(to_bottom,transparent_0%,black_14%,black_62%,transparent_100%)]">
          <motion.div
            className="flex flex-col gap-4"
            animate={{ y: ["0%", "-50%"] }}
            transition={{ duration: 26, repeat: Infinity, ease: "linear" }}
          >
            {loop.map((t, i) => (
              <TestimonialRow key={i} t={t} />
            ))}
          </motion.div>
        </div>
      </Container>
    </section>
  );
}

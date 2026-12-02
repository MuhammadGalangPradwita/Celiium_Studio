"use client";

import { motion, Variants } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import { Container } from "@/components/ui/Container";
import { LOGOS } from "@/lib/data/clients";

/** Daftar untuk baris berjalan: diulang agar cukup lebar, lalu digandakan
 *  dua kali supaya animasi -50% -> 0 menyambung mulus. */
const BASE = [...LOGOS, ...LOGOS, ...LOGOS];
const MARQUEE = [...BASE, ...BASE];

/* Yang dipatok adalah LAJUNYA, bukan durasinya. Animasi bergerak sejauh 50%
   lebar treknya sendiri, jadi kalau durasi dibuat tetap, setiap penambahan
   logo otomatis mempercepat gerakan. Di sini durasi dihitung dari lebar trek
   supaya lajunya konsisten berapa pun jumlah logonya. */
const LOGO_HEIGHT = 44; // md:h-11
const LOGO_GAP = 56; // sm:gap-x-14
const SPEED_PX_PER_SEC = 35;

const TRACK_WIDTH = MARQUEE.reduce(
  (total, logo) => total + (logo.w / logo.h) * LOGO_HEIGHT + LOGO_GAP,
  0
);
const MARQUEE_DURATION = `${(TRACK_WIDTH / 2 / SPEED_PX_PER_SEC).toFixed(1)}s`;

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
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
    <section
      id="beranda"
      className="relative overflow-hidden bg-transparent pt-[clamp(8rem,30vh,18.75rem)] pb-[clamp(3rem,8vh,5rem)]"
    >
      <Container>
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="flex flex-col items-center text-center"
        >
          {/* Headline */}
          <motion.h1
            variants={itemVariants}
            className="font-heading max-w-[880px] text-4xl font-bold leading-[1.2] tracking-[-0.025em] text-secondary sm:text-5xl lg:text-[66px]"
          >
            “Simplify Operations. Build Better Systems.”
          </motion.h1>

          {/* Subheadline */}
          <motion.p
            variants={itemVariants}
            className="mt-7 max-w-[900px] text-base leading-relaxed text-gray-500 lg:text-lg"
          >
            Celiium Studio membantu bisnis Anda berkembang melalui layanan
            pengembangan website, aplikasi mobile, dan UI/UX Design dengan
            teknologi terkini.
          </motion.p>

          {/* CTA: dua tombol di dalam satu wadah pill putih */}
          <motion.div
            variants={itemVariants}
            className="mt-11 flex w-full flex-col gap-3 rounded-[2rem] bg-white p-3 shadow-[0_20px_44px_-22px_rgba(20,30,70,0.3)] sm:w-auto sm:flex-row sm:items-center sm:gap-3.5 sm:rounded-full"
          >
            <Link
              href="/#contact"
              className="inline-flex items-center justify-center rounded-full bg-primary px-8 py-4 text-base font-semibold text-white transition-colors hover:bg-blue-700"
            >
              Konsultasi Gratis
            </Link>
            <Link
              href="/#portfolio"
              className="inline-flex items-center justify-center rounded-full border border-gray-200/80 bg-white px-9 py-4 text-base font-semibold text-gray-700 transition-colors hover:bg-gray-50"
            >
              Lihat Portofolio
            </Link>
          </motion.div>

          {/* Partner & Klien — bagian dari layar hero, sesuai desain */}
          <motion.div
            variants={itemVariants}
            className="mt-[clamp(3rem,7vh,5rem)] w-full"
          >
            <p className="font-heading text-base font-bold text-secondary">
              Partner &amp; Klien
            </p>
            {/* Logo berjalan. Daftar digandakan dua kali supaya loop mulus,
                dan baris berhenti saat kursor masuk agar logo bisa di-hover. */}
            <div className="group/marquee relative mt-7 overflow-hidden [mask-image:linear-gradient(to_right,transparent_0%,black_12%,black_88%,transparent_100%)]">
              <div
                style={{ animationDuration: MARQUEE_DURATION }}
                className="flex w-max items-center gap-x-10 pr-10 sm:gap-x-14 sm:pr-14 animate-marquee-ltr group-hover/marquee:[animation-play-state:paused]"
              >
                {MARQUEE.map((logo, i) => (
                  <Image
                    key={`${logo.name}-${i}`}
                    src={logo.src}
                    alt={i < LOGOS.length ? logo.name : ""}
                    aria-hidden={i >= LOGOS.length}
                    width={160}
                    height={48}
                    /* Wajib eager: logo duplikat berada di luar layar saat
                       halaman dibuka, dan dengan lazy loading bagian kanan
                       baris tampil kosong sampai sempat ter-observe. */
                    loading="eager"
                    className="h-8 w-auto flex-none object-contain grayscale opacity-60 transition duration-300 hover:grayscale-0 hover:opacity-100 md:h-11"
                  />
                ))}
              </div>
            </div>
          </motion.div>
        </motion.div>
      </Container>
    </section>
  );
}

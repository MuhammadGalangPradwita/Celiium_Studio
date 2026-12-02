"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { Container } from "@/components/ui/Container";
import {
  Phone,
  Send,
  Loader2,
  MessageCircle,
  Check,
  Clock,
} from "lucide-react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { contactFormSchema, type ContactFormValues } from "@/lib/schema";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { SectionHeading } from "@/components/ui/SectionHeading";

const FIELD =
  "h-12 rounded-xl border-gray-200 bg-white px-4 text-[15px] placeholder:text-gray-400 focus-visible:ring-2 focus-visible:ring-[#0373FF]/30";

const LABEL = "text-sm font-medium text-gray-700";

export function ContactSection() {
  const {
    register,
    handleSubmit,
    setValue,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactFormValues>({
    resolver: zodResolver(contactFormSchema),
  });

  const onSubmit = (data: ContactFormValues) => {
    try {
      const waNumber = "6285647384396";
      const message = `Halo Celiium Studio, saya ingin berkonsultasi mengenai proyek.

*Detail Kontak:*
- Nama: ${data.name}
- WhatsApp: ${data.phone}
${data.company ? `- Perusahaan: ${data.company}` : ""}

*Detail Proyek:*
- Layanan: ${data.projectType}
- Estimasi Budget: ${data.budget}

*Deskripsi:*
${data.description}
`;

      const waUrl = `https://wa.me/${waNumber}?text=${encodeURIComponent(message)}`;
      window.open(waUrl, "_blank");

      toast.success("Membuka WhatsApp...");
      reset();
    } catch {
      toast.error("Terjadi kesalahan sistem. Silakan coba lagi nanti.");
    }
  };

  return (
    <section id="contact" className="bg-transparent py-20 lg:py-28">
      <Container>
        <div className="mb-14 lg:mb-16">
          <SectionHeading
            eyebrow="Contact"
            align="right"
            quote="Konsultasikan ide Anda secara gratis dan mari bangun produk digital yang luar biasa bersama Celiium Studio."
          />
        </div>

        {/* Pembungkus: form di tengah, kartu melayang di sekitarnya */}
        <div className="relative mx-auto max-w-[660px]">
          {/* ---------- Kartu melayang ---------- */}

          {/* Pratinjau pesan WhatsApp — kiri atas */}
          <motion.div
            aria-hidden="true"
            initial={{ opacity: 0, x: -24, y: 10 }}
            whileInView={{ opacity: 1, x: 0, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="pointer-events-none absolute -left-[38%] top-[6%] z-20 hidden w-[260px] xl:block"
          >
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
              className="rounded-2xl bg-white p-5 shadow-[0_34px_70px_-34px_rgba(20,30,70,0.5)] ring-1 ring-black/[0.03]"
            >
              <div className="flex items-center justify-between">
                <p className="text-xs text-gray-400">Pesan Anda</p>
                <span className="rounded-full bg-[#EEF4FF] px-2 py-0.5 text-[10px] font-semibold text-[#0373FF]">
                  WhatsApp
                </span>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-gray-600">
                Halo Celiium Studio, saya ingin berkonsultasi mengenai proyek.
              </p>
              <div className="mt-4 space-y-2 border-t border-gray-100 pt-3 text-xs">
                <div className="flex justify-between gap-3">
                  <span className="text-gray-400">Layanan</span>
                  <span className="font-medium text-secondary">
                    Website Development
                  </span>
                </div>
                <div className="flex justify-between gap-3">
                  <span className="text-gray-400">Estimasi budget</span>
                  <span className="font-medium text-secondary">
                    Rp 5 Jt - Rp 15 Jt
                  </span>
                </div>
              </div>
            </motion.div>
          </motion.div>

          {/* Kartu konsultasi gratis — kiri bawah */}
          <motion.div
            aria-hidden="true"
            initial={{ opacity: 0, x: -20, y: 10 }}
            whileInView={{ opacity: 1, x: 0, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="pointer-events-none absolute -left-[32%] bottom-[18%] z-20 hidden w-[205px] xl:block"
          >
            <motion.div
              animate={{ y: [0, -8, 0] }}
              transition={{
                duration: 5.2,
                repeat: Infinity,
                ease: "easeInOut",
                delay: 0.7,
              }}
              className="rounded-2xl bg-white p-4 text-center shadow-[0_34px_70px_-34px_rgba(20,30,70,0.5)] ring-1 ring-black/[0.03]"
            >
              <span className="mx-auto grid h-10 w-10 place-items-center rounded-full bg-green-50">
                <Check className="h-5 w-5 text-green-500" strokeWidth={3} />
              </span>
              <p className="mt-2 text-xs text-gray-400">Pesan langsung</p>
              <p className="font-heading mt-0.5 text-sm font-bold text-secondary">
                Tanpa biaya konsultasi
              </p>
            </motion.div>
          </motion.div>

          {/* Pil jam operasional — kanan atas */}
          <motion.div
            aria-hidden="true"
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6, delay: 0.45 }}
            className="pointer-events-none absolute -right-[34%] top-[20%] z-20 hidden xl:block"
          >
            <motion.div
              animate={{ y: [0, -7, 0] }}
              transition={{
                duration: 4.6,
                repeat: Infinity,
                ease: "easeInOut",
                delay: 1.1,
              }}
              className="flex items-center gap-2 whitespace-nowrap rounded-full bg-white px-4 py-2.5 shadow-[0_28px_60px_-30px_rgba(20,30,70,0.5)] ring-1 ring-black/[0.03]"
            >
              <Clock className="h-4 w-4 text-[#0373FF]" />
              <span className="text-xs font-semibold text-secondary">
                Senin - Jumat, 09:00 - 17:00
              </span>
            </motion.div>
          </motion.div>

          {/* Pil balasan cepat — kanan bawah */}
          <motion.div
            aria-hidden="true"
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="pointer-events-none absolute -right-[28%] bottom-[26%] z-20 hidden xl:block"
          >
            <motion.div
              animate={{ y: [0, -9, 0] }}
              transition={{
                duration: 5.8,
                repeat: Infinity,
                ease: "easeInOut",
                delay: 1.6,
              }}
              className="flex items-center gap-2.5 whitespace-nowrap rounded-full bg-white py-2.5 pl-2.5 pr-4 shadow-[0_28px_60px_-30px_rgba(20,30,70,0.5)] ring-1 ring-black/[0.03]"
            >
              <span className="grid h-8 w-8 place-items-center rounded-full bg-gradient-to-br from-[#0373FF] to-[#A78BFA] text-[11px] font-bold text-white">
                C
              </span>
              <span className="text-xs font-semibold text-secondary">
                Bandung, Indonesia
              </span>
            </motion.div>
          </motion.div>

          {/* ---------- Kartu formulir ---------- */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6 }}
            className="relative z-10 rounded-[28px] border border-gray-100 bg-white p-7 shadow-[0_45px_90px_-55px_rgba(20,30,70,0.6)] sm:p-10"
          >
            <h3 className="font-heading text-center text-[28px] font-bold tracking-[-0.02em] sm:text-[32px]">
              <span className="text-secondary">Mulai Proyek Anda</span>
            </h3>
            <p className="mt-2 text-center text-sm text-gray-400">
              Konsultasi gratis, tanpa komitmen di awal
            </p>

            {/* Aksi cepat */}
            <div className="mt-8 grid gap-3 sm:grid-cols-2">
              <a
                href="https://wa.me/6285647384396"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-12 items-center justify-center gap-2 rounded-xl border border-gray-200 bg-white text-sm font-semibold text-secondary transition-colors hover:bg-gray-50"
              >
                <MessageCircle className="h-4 w-4 text-[#0373FF]" />
                Chat WhatsApp
              </a>
              <a
                href="tel:+6285647384396"
                className="inline-flex h-12 items-center justify-center gap-2 rounded-xl border border-gray-200 bg-white text-sm font-semibold text-secondary transition-colors hover:bg-gray-50"
              >
                <Phone className="h-4 w-4 text-[#0373FF]" />
                Telepon
              </a>
            </div>

            {/* Pemisah */}
            <div className="my-7 flex items-center gap-4">
              <span className="h-px flex-1 bg-gray-100" />
              <span className="text-xs text-gray-400">Atau isi formulir</span>
              <span className="h-px flex-1 bg-gray-100" />
            </div>

            <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="name" className={LABEL}>
                    Nama lengkap
                  </Label>
                  <Input
                    id="name"
                    placeholder="Nama lengkap"
                    className={FIELD}
                    {...register("name")}
                  />
                  {errors.name && (
                    <p className="text-xs text-red-500">{errors.name.message}</p>
                  )}
                </div>

                <div className="space-y-2">
                  <Label htmlFor="email" className={LABEL}>
                    Email
                  </Label>
                  <Input
                    id="email"
                    type="email"
                    placeholder="nama@perusahaan.com"
                    className={FIELD}
                    {...register("email")}
                  />
                  {errors.email && (
                    <p className="text-xs text-red-500">
                      {errors.email.message}
                    </p>
                  )}
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="phone" className={LABEL}>
                    Nomor WhatsApp
                  </Label>
                  <Input
                    id="phone"
                    type="tel"
                    placeholder="08xx xxxx xxxx"
                    className={FIELD}
                    {...register("phone")}
                  />
                  {errors.phone && (
                    <p className="text-xs text-red-500">
                      {errors.phone.message}
                    </p>
                  )}
                </div>

                <div className="space-y-2">
                  <Label htmlFor="company" className={LABEL}>
                    Perusahaan{" "}
                    <span className="font-normal text-gray-400">(opsional)</span>
                  </Label>
                  <Input
                    id="company"
                    placeholder="Nama perusahaan"
                    className={FIELD}
                    {...register("company")}
                  />
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-2">
                  <Label className={LABEL}>Jenis layanan</Label>
                  <Select
                    onValueChange={(value: string | null) => {
                      if (value) setValue("projectType", value);
                    }}
                  >
                    <SelectTrigger className={`${FIELD} w-full`}>
                      <SelectValue placeholder="Pilih layanan" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Landing Page">Landing Page</SelectItem>
                      <SelectItem value="Company Profile">
                        Company Profile
                      </SelectItem>
                      <SelectItem value="Web Application">
                        Web Application
                      </SelectItem>
                      <SelectItem value="Mobile App">Mobile App</SelectItem>
                      <SelectItem value="UI/UX Design">UI/UX Design</SelectItem>
                      <SelectItem value="Lainnya">
                        Lainnya / Diskusi Dulu
                      </SelectItem>
                    </SelectContent>
                  </Select>
                  {errors.projectType && (
                    <p className="text-xs text-red-500">
                      {errors.projectType.message}
                    </p>
                  )}
                </div>

                <div className="space-y-2">
                  <Label className={LABEL}>Estimasi budget</Label>
                  <Select
                    onValueChange={(value: string | null) => {
                      if (value) setValue("budget", value);
                    }}
                  >
                    <SelectTrigger className={`${FIELD} w-full`}>
                      <SelectValue placeholder="Pilih budget" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="< 5 Juta">
                        Kurang dari Rp 5 Juta
                      </SelectItem>
                      <SelectItem value="5 - 15 Juta">
                        Rp 5 Juta - Rp 15 Juta
                      </SelectItem>
                      <SelectItem value="15 - 50 Juta">
                        Rp 15 Juta - Rp 50 Juta
                      </SelectItem>
                      <SelectItem value="> 50 Juta">
                        Lebih dari Rp 50 Juta
                      </SelectItem>
                    </SelectContent>
                  </Select>
                  {errors.budget && (
                    <p className="text-xs text-red-500">
                      {errors.budget.message}
                    </p>
                  )}
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="description" className={LABEL}>
                  Detail proyek
                </Label>
                <Textarea
                  id="description"
                  rows={4}
                  placeholder="Ceritakan singkat tentang bisnis dan kebutuhan Anda"
                  className="resize-none rounded-xl border-gray-200 bg-white px-4 py-3 text-[15px] placeholder:text-gray-400 focus-visible:ring-2 focus-visible:ring-[#0373FF]/30"
                  {...register("description")}
                />
                {errors.description && (
                  <p className="text-xs text-red-500">
                    {errors.description.message}
                  </p>
                )}
              </div>

              <p className="pt-1 text-xs leading-relaxed text-gray-400">
                Dengan mengirim formulir ini, Anda setuju data di atas digunakan
                untuk menghubungi Anda kembali. Pertanyaan umum ada di{" "}
                <Link
                  href="/#faq"
                  className="font-semibold text-secondary hover:underline"
                >
                  FAQ
                </Link>
                , dan rincian paket di{" "}
                <Link
                  href="/#pricing"
                  className="font-semibold text-secondary hover:underline"
                >
                  Harga
                </Link>
                .
              </p>

              <Button
                type="submit"
                disabled={isSubmitting}
                className="group h-12 w-full rounded-xl bg-[#0373FF] text-[15px] font-semibold text-white hover:bg-[#0362dd]"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                    Mengirim...
                  </>
                ) : (
                  <>
                    Kirim Permintaan
                    <Send className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </>
                )}
              </Button>
            </form>

            <p className="mt-6 text-center text-sm text-gray-500">
              Belum yakin memilih layanan?{" "}
              <Link
                href="/#pricing"
                className="font-semibold text-secondary hover:underline"
              >
                Lihat Paket
              </Link>
            </p>
          </motion.div>
        </div>
      </Container>
    </section>
  );
}

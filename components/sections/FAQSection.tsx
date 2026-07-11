"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Container } from "@/components/ui/Container";
import { Plus, Minus } from "lucide-react";

const FAQS = [
  {
    q: "Berapa biaya rata-rata untuk membuat website?",
    a: "Biaya sangat bergantung pada kompleksitas fitur, jumlah halaman, dan jenis website yang Anda butuhkan. Untuk landing page sederhana mulai dari Rp 1.750.000, sedangkan untuk aplikasi web kustom mulai dari Rp 7.500.000."
  },
  {
    q: "Berapa lama waktu pengerjaan proyek?",
    a: "Estimasi waktu pengerjaan bervariasi. Landing page biasanya memakan waktu 3-5 hari. Company profile sekitar 2-4 minggu. Sedangkan untuk aplikasi web atau mobile kustom dapat memakan waktu 1-5 bulan."
  },
  {
    q: "Bagaimana sistem pembayarannya?",
    a: "Kami menerapkan sistem termin pembayaran. Biasanya 50% down payment (DP) untuk memulai proyek, 25% dibayarkan saat progress mencapai 70% dan sisanya dibayarkan setelah proyek selesai dan siap dirilis."
  },
  {
    q: "Apakah saya bisa request perubahan atau revisi saat pengerjaan?",
    a: "Tentu, kami menyediakan beberapa tahap revisi yang disepakati di awal kontrak. Revisi mayor yang merubah ruang lingkup (scope) di luar kesepakatan awal mungkin akan dikenakan biaya tambahan."
  }
];

export function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="py-20 lg:py-32 bg-white">
      <Container>
        <div className="grid lg:grid-cols-2 gap-16 items-start">
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="sticky top-32"
          >
            <h2 className="text-3xl lg:text-4xl font-bold text-secondary font-heading mb-6">
              Frequently Asked Questions
            </h2>
            <p className="text-gray-600 text-lg mb-8">
              Punya pertanyaan seputar layanan kami? Temukan jawabannya di sini atau hubungi kami langsung untuk diskusi lebih lanjut.
            </p>
          </motion.div>

          <div className="space-y-4">
            {FAQS.map((faq, index) => (
              <motion.div 
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="border border-gray-100 rounded-2xl overflow-hidden bg-white shadow-sm"
              >
                <button
                  onClick={() => setOpenIndex(openIndex === index ? null : index)}
                  aria-expanded={openIndex === index}
                  aria-controls={`faq-answer-${index}`}
                  id={`faq-question-${index}`}
                  className="w-full flex items-center justify-between p-6 text-left hover:bg-gray-50 transition-colors"
                >
                  <span className="font-semibold text-secondary pr-8">{faq.q}</span>
                  {openIndex === index ? (
                    <Minus className="w-5 h-5 text-primary flex-shrink-0" aria-hidden="true" />
                  ) : (
                    <Plus className="w-5 h-5 text-gray-400 flex-shrink-0" aria-hidden="true" />
                  )}
                </button>
                <AnimatePresence>
                  {openIndex === index && (
                    <motion.div
                      id={`faq-answer-${index}`}
                      role="region"
                      aria-labelledby={`faq-question-${index}`}
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      className="overflow-hidden"
                    >
                      <div className="p-6 pt-0 text-gray-600 leading-relaxed border-t border-gray-50">
                        {faq.a}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}

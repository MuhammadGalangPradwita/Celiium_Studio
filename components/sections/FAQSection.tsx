"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Container } from "@/components/ui/Container";
import { Plus, Minus } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { FAQS } from "@/lib/data/faq";

export function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="bg-transparent py-20 lg:py-28">
      <Container>
        <div className="grid items-start gap-16 lg:grid-cols-2">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="sticky top-32"
          >
            <SectionHeading
              eyebrow="FAQ"
              align="left"
              quote="Punya pertanyaan seputar layanan kami? Temukan jawabannya di sini atau hubungi kami langsung untuk diskusi lebih lanjut."
            />
          </motion.div>

          <div className="space-y-3.5">
            {FAQS.map((faq, index) => {
              const isOpen = openIndex === index;

              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.08 }}
                  className={`relative ${isOpen ? "z-10" : "z-0"}`}
                >
                  {/* Cahaya lembut di balik kartu yang terbuka */}
                  <AnimatePresence>
                    {isOpen && (
                      <motion.span
                        aria-hidden="true"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.35 }}
                        className="pointer-events-none absolute -inset-3 -z-10 rounded-[34px] bg-[radial-gradient(65%_70%_at_50%_55%,rgba(167,139,250,0.4),transparent_75%)] blur-lg"
                      />
                    )}
                  </AnimatePresence>

                  <motion.div
                    animate={
                      isOpen
                        ? { rotate: -0.7, scale: 1.015 }
                        : { rotate: 0, scale: 1 }
                    }
                    transition={{ type: "spring", stiffness: 280, damping: 26 }}
                    className={`overflow-hidden rounded-[28px] transition-colors duration-300 ${
                      isOpen
                        ? "bg-white shadow-[0_30px_65px_-30px_rgba(20,30,70,0.4)]"
                        : "bg-[#F4F4F7] hover:bg-[#EDEDF2]"
                    }`}
                  >
                    <button
                      onClick={() => setOpenIndex(isOpen ? null : index)}
                      aria-expanded={isOpen}
                      aria-controls={`faq-answer-${index}`}
                      id={`faq-question-${index}`}
                      className="flex w-full items-center justify-between gap-6 px-7 py-6 text-left"
                    >
                      <span className="font-heading text-lg font-medium leading-snug text-secondary sm:text-xl">
                        {faq.q}
                      </span>
                      <motion.span
                        animate={{ rotate: isOpen ? 180 : 0 }}
                        transition={{ duration: 0.3 }}
                        className="grid h-6 w-6 flex-none place-items-center text-secondary"
                      >
                        {isOpen ? (
                          <Minus className="h-5 w-5" strokeWidth={2} aria-hidden="true" />
                        ) : (
                          <Plus className="h-5 w-5" strokeWidth={2} aria-hidden="true" />
                        )}
                      </motion.span>
                    </button>

                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          id={`faq-answer-${index}`}
                          role="region"
                          aria-labelledby={`faq-question-${index}`}
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.35, ease: [0.22, 0.7, 0.3, 1] }}
                          className="overflow-hidden"
                        >
                          <p className="px-7 pb-7 text-[15px] leading-relaxed text-gray-500">
                            {faq.a}
                          </p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </motion.div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </Container>
    </section>
  );
}

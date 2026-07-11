"use client";

import { motion } from "framer-motion";
import { Container } from "@/components/ui/Container";
import { Star, Quote } from "lucide-react";

const TESTIMONIALS = [
  {
    name: "Budi Santoso",
    role: "CEO, TechStartup ID",
    text: "Celiium Studio berhasil membangun aplikasi mobile kami dalam waktu yang sangat singkat dengan kualitas yang luar biasa. Komunikasi sangat transparan.",
    rating: 5,
  },
  {
    name: "Siti Rahma",
    role: "Direktur, Yayasan Peduli",
    text: "Website company profile yang dibuat sangat profesional dan merepresentasikan identitas yayasan kami dengan sempurna. Sangat direkomendasikan!",
    rating: 5,
  },
  {
    name: "Andi Wijaya",
    role: "Owner, Kopi Nusantara",
    text: "Pengerjaan sistem POS kasir sangat rapi dan mudah digunakan oleh karyawan kami. Support setelah perilisan juga sangat responsif.",
    rating: 5,
  },
];

export function TestimonialsSection() {
  return (
    <section className="py-20 lg:py-32 bg-gray-50 overflow-hidden">
      <Container>
        <div className="text-center max-w-2xl mx-auto mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl lg:text-4xl font-bold text-secondary font-heading mb-4"
          >
            Apa Kata Klien Kami
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-gray-600 text-lg"
          >
            Kepuasan klien adalah prioritas utama kami.
          </motion.p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {TESTIMONIALS.map((testimonial, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-white p-8 rounded-3xl shadow-sm relative group hover:-translate-y-1 hover:shadow-lg transition-all duration-300"
            >
              <Quote className="absolute top-8 right-8 w-12 h-12 text-gray-100 group-hover:text-blue-50 transition-colors" />
              <div className="flex gap-1 mb-6">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                ))}
              </div>
              <p className="text-gray-600 mb-8 relative z-10 italic">
                &quot;{testimonial.text}&quot;
              </p>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-blue-100 flex items-center justify-center font-bold text-primary text-xl">
                  {testimonial.name[0]}
                </div>
                <div>
                  <h4 className="font-bold text-secondary">{testimonial.name}</h4>
                  <p className="text-sm text-gray-500">{testimonial.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  );
}

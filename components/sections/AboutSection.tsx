"use client";

import { motion } from "framer-motion";
import { Container } from "@/components/ui/Container";
import { CheckCircle2, Shield, Zap, Clock, Users } from "lucide-react";

const VALUES = [
  { icon: Users, title: "Tim Berpengalaman", desc: "Didukung oleh Tim berpengalaman di bidang pengembangan perangkat lunak." },
  { icon: Zap, title: "Teknologi Modern", desc: "Menggunakan stack teknologi terbaru yang cepat dan aman." },
  { icon: Shield, title: "Garansi Maintenance", desc: "Dukungan penuh setelah proyek selesai." },
  { icon: Clock, title: "Tepat Waktu", desc: "Komitmen kami untuk menyelesaikan proyek sesuai jadwal." },
];

export function AboutSection() {
  return (
    <section id="about" className="py-20 lg:py-32 bg-white">
      <Container>
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Text Content */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl lg:text-4xl font-bold text-secondary font-heading mb-6">
              Mengenal Celiium Studio
            </h2>
            <div className="space-y-4 text-gray-600 text-lg leading-relaxed mb-8">
              <p>
                Celiium Studio berkomitmen untuk membantu bisnis dan perusahaan melakukan transformasi digital melalui solusi teknologi yang inovatif dan terukur.
              </p>
              <p>
                Kami percaya bahwa setiap bisnis memiliki keunikannya sendiri, oleh karena itu kami selalu menghadirkan solusi kustom yang disesuaikan dengan kebutuhan spesifik klien kami, dari startup hingga instansi pemerintah.
              </p>
            </div>

            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <CheckCircle2 className="w-6 h-6 text-primary flex-shrink-0 mt-1" />
                <div>
                  <h4 className="font-semibold text-secondary">Visi Kami</h4>
                  <p className="text-gray-600 text-sm">Menjadi mitra transformasi digital terbaik yang menghasilkan produk teknologi berdampak tinggi.</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <CheckCircle2 className="w-6 h-6 text-accent flex-shrink-0 mt-1" />
                <div>
                  <h4 className="font-semibold text-secondary">Misi Kami</h4>
                  <p className="text-gray-600 text-sm">Memberikan layanan end-to-end dengan kualitas premium, komunikasi transparan, dan teknologi terkini.</p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Why Choose Us Grid */}
          <div className="grid sm:grid-cols-2 gap-6">
            {VALUES.map((value, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="p-6 bg-gray-50 rounded-2xl hover:bg-white hover:shadow-[0_8px_30px_rgb(0,0,0,0.04)] transition-all duration-300 border border-transparent hover:border-gray-100"
              >
                <div className="w-12 h-12 bg-white rounded-xl shadow-sm flex items-center justify-center mb-4 text-primary">
                  <value.icon className="w-6 h-6" />
                </div>
                <h3 className="font-semibold text-secondary mb-2">{value.title}</h3>
                <p className="text-sm text-gray-500 leading-relaxed">{value.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}

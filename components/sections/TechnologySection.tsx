"use client";

import { motion } from "framer-motion";
import { Container } from "@/components/ui/Container";

const TECHNOLOGIES = [
  { name: "Next.js", category: "Frontend" },
  { name: "React", category: "Frontend" },
  { name: "Tailwind CSS", category: "Styling" },
  { name: "TypeScript", category: "Language" },
  { name: "Node.js", category: "Backend" },
  { name: "PostgreSQL", category: "Database" },
  { name: "Flutter", category: "Mobile" },
  { name: "Figma", category: "Design" },
];

export function TechnologySection() {
  return (
    <section className="py-20 bg-transparent">
      <Container>
        <div className="text-center max-w-2xl mx-auto mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl lg:text-4xl font-bold text-secondary font-heading mb-4"
          >
            Teknologi yang Kami Gunakan
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-gray-600 text-lg"
          >
            Kami menggunakan teknologi modern dan scalable untuk memastikan produk Anda siap bersaing di masa depan.
          </motion.p>
        </div>

        <div className="flex flex-wrap justify-center gap-4 max-w-4xl mx-auto">
          {TECHNOLOGIES.map((tech, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.05 }}
              className="px-6 py-3 bg-gray-50 border border-gray-100 rounded-full flex flex-col items-center justify-center hover:border-primary hover:shadow-sm transition-all cursor-default"
            >
              <span className="font-semibold text-secondary">{tech.name}</span>
              <span className="text-xs text-gray-500 uppercase tracking-widest">{tech.category}</span>
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  );
}

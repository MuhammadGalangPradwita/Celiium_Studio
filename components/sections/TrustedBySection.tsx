"use client";

import { motion } from "framer-motion";
import { Container } from "@/components/ui/Container";
import Image from "next/image";

// Dummy logos for placeholder
const LOGOS = [
  { name: "Client 1", src: "/images/clients/logo1.svg" },
  { name: "Client 2", src: "/images/clients/logo2.svg" },
  { name: "Client 3", src: "/images/clients/logo3.svg" },
];

export function TrustedBySection() {
  return (
    <section className="py-12 border-b border-gray-100/60 bg-transparent">
      <Container>
        <p className="text-center text-sm font-medium text-gray-500 mb-8 uppercase tracking-widest">
          Partner & Klien
        </p>
        <div className="flex flex-wrap justify-center items-center gap-12 md:gap-20">
          {LOGOS.map((logo, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              className="flex items-center justify-center"
            >
              <Image
                src={logo.src}
                alt={logo.name}
                width={120}
                height={48}
                className="h-8 md:h-12 w-auto object-contain grayscale hover:grayscale-0 opacity-60 hover:opacity-100 transition-all duration-300"
              />
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  );
}

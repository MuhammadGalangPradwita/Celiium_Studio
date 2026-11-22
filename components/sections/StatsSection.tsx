"use client";

import { motion } from "framer-motion";
import { Container } from "@/components/ui/Container";

const getMonthsExperience = () => {
  const startDate = new Date("2026-03-01");
  const currentDate = new Date();
  const months =
    (currentDate.getFullYear() - startDate.getFullYear()) * 12 +
    (currentDate.getMonth() - startDate.getMonth());
  return `${Math.max(4, months)}+`;
};

const STATS = [
  { value: "3+", label: "Project Completed" },
  { value: "3+", label: "Happy Clients" },
  { value: getMonthsExperience(), label: "Months Experience" },
  { value: "98%", label: "Client Satisfaction" },
];

export function StatsSection() {
  return (
    <section className="bg-transparent py-10 lg:py-14">
      <Container>
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="grid grid-cols-2 gap-8 border-t border-gray-100 pt-10 text-center md:grid-cols-4 md:gap-12 md:text-left"
        >
          {STATS.map((stat) => (
            <div key={stat.label} className="flex flex-col gap-2">
              <span className="font-heading text-3xl font-bold text-secondary lg:text-4xl">
                {stat.value}
              </span>
              <span className="text-sm font-medium uppercase tracking-wider text-gray-500">
                {stat.label}
              </span>
            </div>
          ))}
        </motion.div>
      </Container>
    </section>
  );
}

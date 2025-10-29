"use client";
import { motion } from "framer-motion";

const stats = [
  { label: "Active Writers", value: "10K+" },
  { label: "Published Stories", value: "50K+" },
  { label: "Monthly Readers", value: "1M+" },
  { label: "Countries", value: "150+" }
];

export default function Stats() {
  return (
    <section className="py-16 border-y border-dark-800">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="text-center"
            >
              <div className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-primary-400 to-primary-600 bg-clip-text text-transparent mb-2">
                {stat.value}
              </div>
              <div className="text-dark-200">{stat.label}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

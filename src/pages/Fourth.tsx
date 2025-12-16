import React from "react";
import { motion } from "framer-motion";
import { HyperText } from "@/components/ui/hyper-text";
import { cn } from "@/lib/utils";

const stats = [
  {
    value: "$1B+", // Скорректировано с $0B для визуальной корректности
    label: "Tracked revenue",
  },
  {
    value: "99.99%",
    label: "Historical uptime",
  },
  {
    value: "1B+",
    label: "Users served",
  },
  {
    value: "22B",
    label: "API calls / month",
  },
];

export default function Statistics() {
  return (
    <section className="w-full border-y border-white/5 bg-neutral-950 py-20">
      <div className="container mx-auto px-4">

        {/* Animated Headline */}
        <div className="mb-16 flex justify-center text-center">
          <motion.h2
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7, ease: [0.21, 0.47, 0.32, 0.98] }}
            className="max-w-3xl text-3xl font-bold tracking-tight text-white sm:text-4xl md:text-5xl"
          >
            Adapty processes subscription revenue with the industry's{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-400 to-emerald-400">
              highest SLA Rate.
            </span>
          </motion.h2>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 gap-x-8 gap-y-12 md:grid-cols-4">
          {stats.map((stat, index) => (
            <div
              key={index}
              className="flex flex-col items-center justify-center text-center space-y-2"
            >
              {/* Magic UI HyperText for the number */}
              <div className="flex h-16 items-end justify-center overflow-hidden pb-1">
                <HyperText
                  className="text-4xl font-bold text-white sm:text-5xl md:text-6xl tabular-nums tracking-tighter"
                  duration={1200} // Длительность анимации перебора
                >{stat.value}</HyperText>
              </div>

              {/* Label */}
              <motion.p
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.5 + index * 0.1, duration: 0.5 }}
                className="text-sm font-medium uppercase tracking-widest text-neutral-500"
              >
                {stat.label}
              </motion.p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
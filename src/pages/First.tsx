import React from "react";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

// Импорты компонентов UI (предполагаем, что они уже установлены по инструкции Magic UI)
import { Ripple } from "@/components/ui/ripple";
import { RainbowButton } from "@/components/ui/rainbow-button";

// Вспомогательная функция для объединения классов (обычно есть в shadcn проектах)
import { cn } from "@/lib/utils";

interface HeroSectionProps {
  className?: string;
}

export function HeroSection({ className }: HeroSectionProps) {
  // Данные из JSON
  const content = {
    headline: "Revenue management for in-app purchases",
    subheadline: "Save months on integrating subscriptions and double your app revenue with paywall management.",
    ctaText: "Book a demo",
    ctaLink: "https://adapty.io/schedule-demo",
    trustText: "Trusted by 15,000+ apps and the world's largest app publishers.",
    imageSrc: "https://adapty.io/static/images/hero-dashboard-preview.png",
  };

  return (
    <section
      className={cn(
        "relative flex min-h-screen w-full flex-col items-center justify-center overflow-hidden bg-background py-20 md:py-32",
        className
      )}
    >
      {/* --- BACKGROUND: MAGIC UI RIPPLE --- */}
      <div className="absolute inset-0 z-0 flex items-center justify-center">
        <Ripple mainCircleSize={210} numCircles={8} />
      </div>

      {/* --- CONTENT CONTAINER --- */}
      <div className="container relative z-10 flex flex-col items-center gap-8 text-center px-4">

        {/* TRUST BADGE / TOP PILL (Optional stylistic choice based on modern trends) */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="inline-flex items-center rounded-full border border-white/10 bg-white/5 px-3 py-1 text-sm text-white/60 backdrop-blur-sm"
        >
          <span>🚀 {content.trustText.split("by")[0]} by 15,000+ apps</span>
        </motion.div>

        {/* HEADLINE */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1, ease: "easeOut" }}
          className="max-w-4xl text-5xl font-extrabold tracking-tight text-white sm:text-7xl md:leading-[1.1]"
        >
          <span className="bg-gradient-to-b from-white to-white/40 bg-clip-text text-transparent">
            Revenue management
          </span>
          <br />
          for in-app purchases
        </motion.h1>

        {/* SUBHEADLINE */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2, ease: "easeOut" }}
          className="max-w-2xl text-lg text-neutral-400 md:text-xl"
        >
          {content.subheadline}
        </motion.p>

        {/* BUTTONS / CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3, ease: "easeOut" }}
          className="flex flex-col items-center gap-4 sm:flex-row"
        >
          <a href={content.ctaLink} target="_blank" rel="noopener noreferrer">
            <RainbowButton className="h-12 px-8 text-base font-medium">
              {content.ctaText} <ArrowRight className="ml-2 h-4 w-4" />
            </RainbowButton>
          </a>
        </motion.div>

        {/* TRUST TEXT (Full version) */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="mt-4 text-sm font-medium text-neutral-500"
        >
          {content.trustText}
        </motion.p>

        {/* --- DASHBOARD IMAGE PREVIEW --- */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9, rotateX: 20 }}
          whileInView={{ opacity: 1, scale: 1, rotateX: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.4, type: "spring", bounce: 0.2 }}
          className="relative mt-16 w-full max-w-5xl"
          style={{ perspective: "1000px" }}
        >
          {/* Glow Effect behind image */}
          <div className="absolute -inset-1 rounded-xl bg-gradient-to-r from-purple-600/30 to-blue-600/30 blur-2xl opacity-50" />


        </motion.div>
      </div>
    </section>
  );
}

export default HeroSection
import React from "react";
import { motion } from "framer-motion";
import { ArrowRight, Github, Terminal } from "lucide-react";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { Marquee } from "@/components/ui/marquee"; // Используем Marquee как базу для бесконечного движения

// --- Данные для примеров кода ---
const codeSnippets = [
  {
    language: "Swift",
    icon: "Swift",
    color: "from-orange-500 via-red-500 to-orange-500",
    code: `import Adapty

// Activate Adapty
try await Adapty.activate("PUBLIC_SDK_KEY")

// Make a purchase
let result = try await Adapty.makePurchase(product)`,
  },
  {
    language: "Kotlin",
    icon: "Kotlin",
    color: "from-purple-500 via-indigo-500 to-purple-500",
    code: `import com.adapty.Adapty

// Activate Adapty
Adapty.activate(context, "PUBLIC_SDK_KEY")

// Make a purchase
Adapty.makePurchase(activity, product) { result ->
    if (result is AdaptyResult.Success) {
        // Success
    }
}`,
  },
  {
    language: "React Native",
    icon: "RN",
    color: "from-cyan-500 via-blue-500 to-cyan-500",
    code: `import { adapty } from 'react-native-adapty';

// Activate
await adapty.activate('PUBLIC_SDK_KEY');

// Make a purchase
try {
  const profile = await adapty.makePurchase(product);
} catch (error) {
  // Handle error
}`,
  },
  {
    language: "Flutter",
    icon: "Flutter",
    color: "from-blue-400 via-cyan-400 to-blue-400",
    code: `import 'package:adapty_flutter/adapty_flutter.dart';

// Activate
await Adapty().activate();

// Make a purchase
try {
  final result = await Adapty().makePurchase(product: product);
} on AdaptyError catch (e) {
  // Handle error
}`,
  },
  {
    language: "Unity",
    icon: "Unity",
    color: "from-neutral-400 via-neutral-200 to-neutral-400",
    code: `using AdaptySDK;

// Make a purchase
Adapty.MakePurchase(product, (profile, error) => {
  if (error == null) {
    // Successful purchase
  }
});`,
  },
];

// --- Компонент Неоновой Карточки (Neon Gradient Card) ---
const CodeCard = ({
  item,
}: {
  item: { language: string; code: string; color: string };
}) => {
  return (
    <div className="relative group mx-4 h-full w-[350px] overflow-visible rounded-xl">
      {/* Neon Glow Effect (Back layer) */}
      <div
        className={cn(
          "absolute -inset-0.5 rounded-xl bg-gradient-to-r opacity-20 blur transition duration-500 group-hover:opacity-75 group-hover:blur-md",
          item.color
        )}
      />

      {/* Card Content (Front layer) */}
      <div className="relative flex h-full flex-col rounded-xl border border-white/10 bg-neutral-900/95 p-5 backdrop-blur-xl">
        {/* Window Header */}
        <div className="mb-4 flex items-center justify-between border-b border-white/5 pb-2">
          <div className="flex space-x-1.5">
            <div className="h-2.5 w-2.5 rounded-full bg-red-500/50" />
            <div className="h-2.5 w-2.5 rounded-full bg-yellow-500/50" />
            <div className="h-2.5 w-2.5 rounded-full bg-green-500/50" />
          </div>
          <span className="text-xs font-medium text-neutral-400">
            {item.language} SDK
          </span>
        </div>

        {/* Code Block */}
        <pre className="flex-1 overflow-x-hidden font-mono text-[10px] leading-relaxed text-neutral-300 sm:text-xs">
          <code>{item.code}</code>
        </pre>

        {/* Subtle Bottom Highlight */}
        <div className={cn("absolute bottom-0 left-0 right-0 h-1 rounded-b-xl bg-gradient-to-r opacity-50", item.color)} />
      </div>
    </div>
  );
};

export default function IntegrationSection() {
  return (
    <section className="relative w-full bg-background py-24 overflow-hidden">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 gap-16 lg:grid-cols-2 lg:items-center">

          {/* --- LEFT COLUMN: Text Content --- */}
          <div className="flex flex-col gap-8">
            <div className="space-y-4">
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="inline-flex items-center rounded-full border border-teal-500/30 bg-teal-500/10 px-3 py-1 text-sm font-medium text-teal-400"
              >
                <Terminal className="mr-2 h-3 w-3" />
                Developer friendly
              </motion.div>

              <motion.h2
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 }}
                className="text-4xl font-bold tracking-tight text-white sm:text-5xl"
              >
                Integrate IAPs <br />
                <span className="text-neutral-400">with a few lines of code.</span>
              </motion.h2>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 }}
                className="text-lg text-neutral-400 leading-relaxed"
              >
                Integrate in-app purchases within a few hours without server coding.
                Adapty handles the correct subscription state, taking everything under the hood,
                from free trials to refunds.
              </motion.p>
            </div>

            {/* Testimonial Quote */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
              className="relative overflow-hidden rounded-2xl bg-white/5 p-6 border border-white/10"
            >
              <div className="relative z-10">
                <p className="mb-4 text-lg italic text-neutral-300">
                  "Adapty SDK made integrating in-app purchases a walk in the park.
                  With just a few lines of code, I was able to implement subscriptions
                  seamlessly for both iOS and Android."
                </p>
                <div className="flex items-center gap-3">
                  <div className="h-10 w-10 overflow-hidden rounded-full bg-neutral-700">
                    <img
                      src="https://randomuser.me/api/portraits/men/32.jpg" // Placeholder for Magnus (or use real URL if available)
                      alt="Magnus Olafsson"
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <div>
                    <div className="font-semibold text-white">Magnus Olafsson</div>
                    <div className="text-sm text-neutral-500">CTO at Smitten</div>
                  </div>
                </div>
              </div>
              {/* Decorative Quote Mark */}
              <div className="absolute right-4 top-4 text-8xl font-serif text-white/5 opacity-50">”</div>
            </motion.div>

            {/* CTA Button */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 }}
            >
              <Link
                href="https://github.com/adaptyteam"
                target="_blank"
                className="inline-flex items-center rounded-lg bg-white px-6 py-3 text-sm font-bold text-black transition-transform hover:scale-105"
              >
                <Github className="mr-2 h-4 w-4" />
                100% Open Source
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </motion.div>
          </div>

          {/* --- RIGHT COLUMN: Infinite Moving Cards (Neon Code) --- */}
          <div className="relative flex h-full min-h-[500px] w-full flex-col items-center justify-center overflow-hidden [mask-image:linear-gradient(to_bottom,transparent,black_20%,black_80%,transparent)]">

            {/* First Row - Moving Left */}
            <Marquee pauseOnHover className="[--duration:40s] py-4">
              {codeSnippets.map((snippet, idx) => (
                <CodeCard key={`row1-${idx}`} item={snippet} />
              ))}
            </Marquee>

            {/* Second Row - Moving Right (Reverse) */}
            <Marquee reverse pauseOnHover className="[--duration:40s] py-4">
              {codeSnippets.map((snippet, idx) => (
                // Shift array slightly for visual variety
                <CodeCard key={`row2-${idx}`} item={codeSnippets[(idx + 2) % codeSnippets.length]} />
              ))}
            </Marquee>

            {/* Center decorative glow */}
            <div className="pointer-events-none absolute left-1/2 top-1/2 h-64 w-64 -translate-x-1/2 -translate-y-1/2 rounded-full bg-purple-500/20 blur-[100px]" />

          </div>
        </div>
      </div>
    </section>
  );
}
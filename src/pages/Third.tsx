import React from "react";
import { CardBody, CardContainer, CardItem } from "@/components/ui/3d-card"; // Предполагаемый путь для Aceternity UI
import { Check, Code2, LineChart, Megaphone, ArrowRight } from "lucide-react";
import Link from "next/link"; // Или 'react-router-dom' если используется он
import { cn } from "@/lib/utils";

// Данные из JSON
const items = [
  {
    role: "For developers",
    icon: <Code2 className="h-10 w-10 text-cyan-400" />,
    description: "Build faster with our robust SDKs.",
    features: [
      "Subscriptions SDK",
      "Refund Saver",
      "Remote config",
      "Fallback paywalls",
    ],
    link: "https://adapty.io/for-developers",
    gradient: "from-cyan-500/20 to-blue-500/20",
    borderColor: "group-hover/card:border-cyan-500/50",
  },
  {
    role: "For app owners",
    icon: <LineChart className="h-10 w-10 text-purple-400" />,
    description: "Maximize revenue with AI insights.",
    features: [
      "Revenue analytics",
      "LTV analytics",
      "AI LTV predictions",
      "Revenue predictions",
    ],
    link: "https://adapty.io/for-app-owners",
    gradient: "from-purple-500/20 to-pink-500/20",
    borderColor: "group-hover/card:border-purple-500/50",
  },
  {
    role: "For marketers",
    icon: <Megaphone className="h-10 w-10 text-orange-400" />,
    description: "Optimize conversions without code.",
    features: [
      "A/B testing",
      "No-code Builder",
      "Localizations",
      "Targeting",
    ],
    link: "https://adapty.io/for-marketers",
    gradient: "from-orange-500/20 to-red-500/20",
    borderColor: "group-hover/card:border-orange-500/50",
  },
];

export default function ValueProposition() {
  return (
    <section className="relative w-full bg-neutral-950 py-24 overflow-hidden">
      {/* Background glow effect */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-indigo-500/10 rounded-full blur-[100px] pointer-events-none" />

      <div className="container mx-auto px-4 relative z-10">

        {/* Header Section */}
        <div className="mx-auto max-w-3xl text-center mb-16">
          <h2 className="text-3xl font-bold tracking-tight text-white sm:text-5xl mb-6">
            Help your team run the <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-cyan-400">
              mobile subscription business.
            </span>
          </h2>
          <p className="text-xl text-neutral-400">
            Faster and cheaper. Tailored tools for every role in your team.
          </p>
        </div>

        {/* 3D Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {items.map((item, idx) => (
            <CardContainer key={idx} className="inter-var w-full">
              <CardBody
                className={cn(
                  "bg-neutral-900 relative group/card border-white/10 w-full h-auto rounded-xl p-8 border",
                  "hover:shadow-2xl hover:shadow-indigo-500/10 transition-all duration-300"
                )}
              >
                {/* Background Gradient Blob inside card */}
                <div
                  className={cn(
                    "absolute inset-0 rounded-xl opacity-0 group-hover/card:opacity-100 transition duration-500 bg-gradient-to-br",
                    item.gradient
                  )}
                />

                {/* Icon Layer */}
                <CardItem
                  translateZ="50"
                  className="w-full mt-4 flex items-center justify-between"
                >
                  <div className="p-3 bg-white/5 rounded-lg border border-white/10 backdrop-blur-sm">
                    {item.icon}
                  </div>
                  <div className="text-neutral-500 text-xs uppercase font-bold tracking-widest">
                    Role 0{idx + 1}
                  </div>
                </CardItem>

                {/* Title Layer */}
                <CardItem
                  translateZ="60"
                  className="text-2xl font-bold text-white mt-6"
                >
                  {item.role}
                </CardItem>

                {/* Description Layer */}
                <CardItem
                  as="p"
                  translateZ="40"
                  className="text-neutral-400 text-sm max-w-sm mt-2"
                >
                  {item.description}
                </CardItem>

                {/* Feature List Layer */}
                <CardItem translateZ="30" className="w-full mt-8">
                  <ul className="space-y-3">
                    {item.features.map((feature, fIdx) => (
                      <li key={fIdx} className="flex items-center gap-3">
                        <div className="flex-shrink-0 flex items-center justify-center w-5 h-5 rounded-full bg-white/10">
                          <Check className="w-3 h-3 text-white" />
                        </div>
                        <span className="text-neutral-300 text-sm font-medium">
                          {feature}
                        </span>
                      </li>
                    ))}
                  </ul>
                </CardItem>

                {/* CTA Button Layer - High Depth */}
                <CardItem
                  translateZ="80"
                  className="mt-10 w-full flex justify-end"
                >
                  <Link
                    href={item.link}
                    className="inline-flex items-center justify-center rounded-lg bg-white px-4 py-2 text-sm font-bold text-black transition-colors hover:bg-neutral-200 group-hover/card:bg-white"
                  >
                    Learn more <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </CardItem>
              </CardBody>
            </CardContainer>
          ))}
        </div>
      </div>
    </section>
  );
}
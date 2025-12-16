import React from "react";
import { Marquee } from "@/components/ui/marquee";
import { cn } from "@/lib/utils";

const companies = [
  "Feeld",
  "Bumble",
  "Weewoo",
  "AppNation",
  "Almus",
  "Impala Studios",
  "HUBX",
];

export default function TrustBar() {
  return (
    <section className="w-full border-y border-white/5 bg-background py-12">
      <div className="container mx-auto px-4">

        {/* Optional: Small label above logos */}
        <p className="mb-8 text-center text-sm font-medium text-muted-foreground/60">
          Trusted by 15,000+ apps and the world's largest app publishers
        </p>

        <div className="relative flex w-full flex-col items-center justify-center overflow-hidden">

          <Marquee pauseOnHover className="[--duration:30s]">
            {companies.map((company) => (
              <div
                key={company}
                className={cn(
                  "mx-8 flex items-center justify-center",
                  "cursor-pointer transition-all duration-300",
                  "hover:opacity-100 opacity-40 grayscale"
                )}
              >
                {/* Since we are using text instead of SVG logos as per instructions,
                  we style them to look like 'logotypes' using specific fonts or weights.
                */}
                <span className="text-2xl font-bold tracking-tight text-white sm:text-3xl">
                  {company}
                </span>
              </div>
            ))}
          </Marquee>

          {/* Left Gradient Fade */}
          <div className="pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-background to-transparent" />

          {/* Right Gradient Fade */}
          <div className="pointer-events-none absolute inset-y-0 right-0 w-1/3 bg-gradient-to-l from-background to-transparent" />
        </div>
      </div>
    </section>
  );
}
"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { AGENCY_INFO } from "@/lib/agency-data";

const INTRO_LINES = [
  "We engineer websites that load fast,",
  "convert clearly, and scale without",
  "friction. As a web development agency,",
  "we unite Next.js architecture, motion",
  "systems, and sharp digital craft.",
];

export default function IntroSection() {
  const textRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(textRef, { once: true, amount: 0.1 });

  return (
    <section className="w-full bg-[#dbdbd7] text-[#0f0f0f] px-4 md:px-12 py-24 md:py-40">
      <div className="w-full flex flex-col gap-12 md:gap-20">
        <div className="flex items-center gap-2">
          <span className="w-[4px] h-[15px] bg-[#0f0f0f] inline-block" />
          <p className="type-eyebrow text-[#0f0f0f]">INTRO</p>
        </div>

        <div ref={textRef} className="max-w-[1320px] flex flex-col">
          {INTRO_LINES.map((line, index) => (
            <div key={line} className="overflow-hidden py-2 -my-2">
              <motion.p
                initial={{ y: "115%", opacity: 0.001 }}
                animate={
                  isInView
                    ? { y: "0%", opacity: 1 }
                    : { y: "115%", opacity: 0.001 }
                }
                transition={{
                  duration: 0.55,
                  delay: index * 0.08,
                  ease: [0.44, 0, 0.34, 0.98],
                }}
                className="type-intro-lead text-[#0f0f0f] will-change-transform"
              >
                {line}
              </motion.p>
            </div>
          ))}
        </div>

        <div className="pt-8 border-t border-[#0f0f0f]/15 flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-col gap-1">
            <h3 className="type-eyebrow font-semibold text-[#0f0f0f]">
              {AGENCY_INFO.name}
            </h3>
            <p className="type-eyebrow text-[#5c5c5c]">
              WEB ENGINEERING | FULL-STACK ARCHITECTURE
            </p>
          </div>
          <span className="type-eyebrow text-[#5c5c5c]">
            NEXT.JS — TAILWIND — MOTION
          </span>
        </div>
      </div>
    </section>
  );
}

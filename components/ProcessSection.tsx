"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { PROCESS_STEPS } from "@/lib/agency-data";

const PROCESS_INTRO_LINES = [
  "Our engineering process moves from technical clarity to",
  "shipping production code without bloat or guesswork.",
  "Every stage is kept tight, documented, and verified in",
  "the browser so performance stays effortless at scale.",
];

// Live stepped widths right-aligned (ml-auto): 01..04 stay flush right while titles staircase rightward
const ROW_MAX_WIDTHS = [
  "lg:max-w-[1256px]",
  "lg:max-w-[1094px]",
  "lg:max-w-[934px]",
  "lg:max-w-[774px]",
];

export default function ProcessSection() {
  const introRef = useRef<HTMLDivElement>(null);
  const introInView = useInView(introRef, { once: true, amount: 0.1 });

  return (
    <section
      id="process"
      className="w-full bg-[#0f0f0f] text-[#dbdbd7] px-4 md:px-12 py-24 md:py-36"
    >
      <div className="w-full flex flex-col gap-20 md:gap-28">
        {/* Header & Line-by-Line Clipped Reveal */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-3 flex items-center gap-2">
            <span className="w-[4px] h-[15px] bg-[#d4ff00] inline-block" />
            <p className="type-eyebrow text-[#dbdbd7]">PROCESS</p>
          </div>
          <div ref={introRef} className="lg:col-span-9 flex flex-col">
            {PROCESS_INTRO_LINES.map((line, idx) => (
              <div key={line} className="overflow-hidden py-2 -my-2">
                <motion.p
                  initial={{ y: "115%", opacity: 0.001 }}
                  animate={
                    introInView
                      ? { y: "0%", opacity: 1 }
                      : { y: "115%", opacity: 0.001 }
                  }
                  transition={{
                    duration: 0.55,
                    delay: idx * 0.08,
                    ease: [0.44, 0, 0.34, 0.98],
                  }}
                  className="type-body-lg text-[#dbdbd7] will-change-transform"
                >
                  {line}
                </motion.p>
              </div>
            ))}
          </div>
        </div>

        {/* 4 Staircase Right-Aligned Process Rows (01-04 pinned to right edge) */}
        <div className="flex flex-col gap-20 md:gap-28">
          {PROCESS_STEPS.map((step, idx) => (
            <motion.div
              key={step.number}
              initial={{ opacity: 0.001, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{
                duration: 0.5,
                delay: idx * 0.07,
                ease: [0.44, 0, 0.34, 0.98],
              }}
              className={`w-full ml-auto ${ROW_MAX_WIDTHS[idx] ?? "lg:max-w-[1256px]"} flex flex-col gap-6`}
            >
              <div className="flex items-start justify-between gap-6">
                <div className="flex flex-col gap-5">
                  <h2 className="type-process-title text-[#dbdbd7]">
                    {step.title}
                  </h2>
                  <div className="w-[80px] h-[6px] bg-[#d4ff00]" />
                </div>
                <h3 className="type-price text-[#dbdbd7] shrink-0">
                  {step.number}
                </h3>
              </div>

              <p className="type-body-lg text-[#dbdbd7]/90 max-w-2xl">
                {step.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

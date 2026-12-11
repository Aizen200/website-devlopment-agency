"use client";

import Link from "next/link";
import { motion, useScroll, useTransform } from "framer-motion";
import LiquidCanvas from "./LiquidCanvas";
import RollingText from "./RollingText";

const CURTAIN_BARS = [0, 1, 2, 3, 4];

export default function HeroSection() {
  const { scrollY } = useScroll();
  // Exact live-measured 0.6x scroll speed (+0.4 * scrollY counter-offset)
  const parallaxY = useTransform(scrollY, [0, 950], [0, 380]);

  return (
    <section className="relative w-full min-h-[100vh] bg-[#0f0f0f] flex flex-col justify-end px-4 md:px-12 pt-44 pb-12 md:pb-16 overflow-clip">
      {/* 1. WebGL Navier-Stokes Liquid Hover Canvas (overscanned 120%x120%) */}
      <motion.div
        initial={{ opacity: 0.001, y: 60 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, delay: 0.55, ease: [0.44, 0, 0.56, 1] }}
        className="absolute inset-0 z-0 overflow-hidden"
      >
        <LiquidCanvas
          imageSrc="/images/hero-liquid.jpg"
          resolution={3}
          cursorSize={0.5}
          cursorPower={0.3}
          distortionPower={0.45}
        />
        {/* Subtle dark readability scrim */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              "linear-gradient(180deg, rgba(15,15,15,0.28) 0%, rgba(15,15,15,0.18) 45%, rgba(15,15,15,0.72) 100%)",
          }}
        />
      </motion.div>

      {/* 2. 10-Step Film Grain Noise Overlay */}
      <div
        className="absolute inset-0 z-[1] overflow-hidden pointer-events-none opacity-65 mix-blend-overlay"
        aria-hidden="true"
      >
        <div className="hero-grain-layer absolute -inset-[200%] w-[400%] h-[400%]" />
      </div>

      {/* 3. 5-Bar Lime Preloader Curtain */}
      <div
        className="absolute inset-0 z-30 flex pointer-events-none overflow-hidden"
        aria-hidden="true"
      >
        {CURTAIN_BARS.map((idx) => (
          <motion.div
            key={idx}
            initial={{ y: "0%" }}
            animate={{ y: "-100%" }}
            transition={{
              duration: 1,
              delay: idx * 0.05,
              ease: [0.96, -0.02, 0.38, 1.01],
            }}
            className="w-1/5 h-full bg-[#d4ff00]"
          />
        ))}
      </div>

      {/* 4. Hero Display Headline + 0.6x Scroll Parallax */}
      <motion.div
        style={{ y: parallaxY }}
        className="relative z-[2] w-full flex flex-col gap-10 md:gap-14 will-change-transform"
      >
        <div className="flex flex-col select-none pointer-events-none">
          <div className="overflow-hidden py-5 -my-5">
            <motion.h1
              initial={{ y: "100%", opacity: 0.001 }}
              animate={{ y: "0%", opacity: 1 }}
              transition={{
                duration: 0.65,
                delay: 0.55,
                ease: [0.44, 0, 0.34, 0.98],
              }}
              className="type-hero uppercase"
            >
              WE ENGINEER
            </motion.h1>
          </div>
          <div className="overflow-hidden py-5 -my-5">
            <motion.span
              initial={{ y: "100%", opacity: 0.001 }}
              animate={{ y: "0%", opacity: 1 }}
              transition={{
                duration: 0.65,
                delay: 0.65,
                ease: [0.44, 0, 0.34, 0.98],
              }}
              className="block type-hero uppercase"
            >
              WEBSITES FORWARD
            </motion.span>
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0.001, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.85, ease: [0.44, 0, 0.56, 1] }}
          className="flex items-center justify-between border-t border-[#dbdbd7]/20 pt-6"
        >
          <Link
            href="/projects"
            className="group inline-flex items-center gap-4 type-hero-cta"
          >
            <RollingText text="PROJECTS 2022 - 2026" lineHeight="1.15em" />
            <svg
              width="26"
              height="26"
              viewBox="0 0 26 26"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="transition-transform duration-300 -rotate-45 group-hover:rotate-0 shrink-0"
            >
              <path
                d="M4 13H22M22 13L14 5M22 13L14 21"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="square"
              />
            </svg>
          </Link>

          <span className="hidden sm:block type-eyebrow text-[#dbdbd7]/60">
            MOVE CURSOR TO DISTORT — SCROLL TO EXPLORE
          </span>
        </motion.div>
      </motion.div>
    </section>
  );
}

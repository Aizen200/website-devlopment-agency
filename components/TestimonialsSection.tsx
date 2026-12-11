"use client";

import { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { TESTIMONIALS } from "@/lib/agency-data";

export default function TestimonialsSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const current = TESTIMONIALS[activeIndex];
  const headlineWords = current.headline.split(" ");

  const handlePrev = () => {
    setActiveIndex((prev) => (prev === 0 ? TESTIMONIALS.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev === TESTIMONIALS.length - 1 ? 0 : prev + 1));
  };

  return (
    <section className="w-full bg-[#dbdbd7] text-[#0f0f0f] px-4 md:px-12 py-24 md:py-36">
      <div className="w-full flex flex-col gap-14 md:gap-24">
        {/* Heading */}
        <div className="flex flex-col gap-6">
          <p className="type-eyebrow text-[#0f0f0f]">TESTIMONIALS</p>
          <h2 className="type-section-h2 text-[#0f0f0f] max-w-[1320px]">
            GOOD WORDS FROM OUR CLIENTS
          </h2>
        </div>

        {/* Portrait (with Curtain Collapse Reveal) + Quote Carousel */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-stretch">
          {/* Exact 421x772 aspect portrait with horizontal curtain wipe */}
          <div className="lg:col-span-4">
            <div className="relative w-full max-w-[421px] aspect-[421/772] bg-[#c7c7c2] overflow-hidden rounded-none">
              <Image
                src={current.image}
                alt={current.author}
                fill
                sizes="(max-width: 1024px) 100vw, 421px"
                className="object-cover"
              />
              {/* Matches Framer Background animation curtain collapsing left -> 0 */}
              <motion.div
                key={`curtain-${activeIndex}`}
                initial={{ scaleX: 1 }}
                whileInView={{ scaleX: 0 }}
                viewport={{ once: true, amount: 0.1 }}
                transition={{
                  duration: 0.35,
                  delay: 0.35,
                  ease: [0.82, 0.18, 0.23, 0.74],
                }}
                style={{ transformOrigin: "left center" }}
                className="absolute inset-0 bg-[#dbdbd7] z-10 pointer-events-none"
              />
            </div>
          </div>

          {/* Interactive Quote + Exact 40x40 #141414 Arrows */}
          <div className="lg:col-span-8 flex flex-col justify-between gap-12 border-t border-[#0f0f0f]/20 pt-8">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeIndex}
                initial={{ opacity: 0.001 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0.001 }}
                transition={{
                  duration: 0.3,
                  ease: [0.82, 0.18, 0.23, 0.74],
                }}
                className="flex flex-col gap-8"
              >
                <h3 className="type-card-title text-[#0f0f0f] flex flex-wrap gap-x-4">
                  {headlineWords.map((word, wIdx) => (
                    <motion.span
                      key={`${activeIndex}-${wIdx}-${word}`}
                      initial={{ opacity: 0.001, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{
                        type: "spring",
                        bounce: 0,
                        duration: 0.5,
                        delay: wIdx * 0.06,
                      }}
                    >
                      {word}
                    </motion.span>
                  ))}
                </h3>

                <motion.p
                  initial={{ opacity: 0.001 }}
                  animate={{ opacity: 1 }}
                  transition={{
                    duration: 0.3,
                    delay: 0.2,
                    ease: [0.82, 0.18, 0.23, 0.74],
                  }}
                  className="type-body-lg text-[#0f0f0f] max-w-3xl"
                >
                  &ldquo;{current.quote}&rdquo;
                </motion.p>
              </motion.div>
            </AnimatePresence>

            <div className="flex flex-wrap items-end justify-between gap-6 border-t border-[#0f0f0f]/20 pt-6">
              <div className="flex flex-col gap-1">
                <p className="type-eyebrow font-semibold text-[#0f0f0f]">
                  {current.author}
                </p>
                <p className="type-eyebrow text-[#5c5c5c]">{current.role}</p>
              </div>

              {/* Exact 40x40px #141414 buttons with 8px gap */}
              <div className="flex items-center gap-3">
                <span className="type-eyebrow text-[#5c5c5c] mr-1">
                  0{activeIndex + 1} / 0{TESTIMONIALS.length}
                </span>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={handlePrev}
                    aria-label="Previous testimonial"
                    className="group w-[40px] h-[40px] bg-[#141414] text-[#f7f7f7] flex items-center justify-center rounded-none cursor-pointer transition-opacity"
                  >
                    <svg
                      width="20"
                      height="20"
                      viewBox="0 0 20 20"
                      fill="none"
                      className="transition-opacity duration-200 group-hover:opacity-80 group-active:opacity-70"
                    >
                      <path
                        d="M12.5 4L6.5 10L12.5 16"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="square"
                      />
                    </svg>
                  </button>
                  <button
                    type="button"
                    onClick={handleNext}
                    aria-label="Next testimonial"
                    className="group w-[40px] h-[40px] bg-[#141414] text-[#f7f7f7] flex items-center justify-center rounded-none cursor-pointer transition-opacity"
                  >
                    <svg
                      width="20"
                      height="20"
                      viewBox="0 0 20 20"
                      fill="none"
                      className="transition-opacity duration-200 group-hover:opacity-80 group-active:opacity-70"
                    >
                      <path
                        d="M7.5 4L13.5 10L7.5 16"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="square"
                      />
                    </svg>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

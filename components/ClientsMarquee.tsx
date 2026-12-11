"use client";

import { useRef } from "react";
import { useAnimationFrame, useInView } from "framer-motion";

const CLIENT_LOGOS = [
  {
    name: "VORTEX",
    svg: (
      <svg width="124" height="28" viewBox="0 0 124 28" fill="none">
        <path d="M2 4L12 24L22 4H17L12 15L7 4H2Z" fill="currentColor" />
        <text x="30" y="21" fill="currentColor" fontSize="18" fontWeight="700" letterSpacing="2">
          VORTEX
        </text>
      </svg>
    ),
  },
  {
    name: "PRISM",
    svg: (
      <svg width="112" height="28" viewBox="0 0 112 28" fill="none">
        <polygon points="12,3 23,24 1,24" stroke="currentColor" strokeWidth="2.5" />
        <text x="32" y="21" fill="currentColor" fontSize="18" fontWeight="700" letterSpacing="2">
          PRISM
        </text>
      </svg>
    ),
  },
  {
    name: "MONOLITH",
    svg: (
      <svg width="136" height="28" viewBox="0 0 136 28" fill="none">
        <rect x="2" y="4" width="6" height="20" fill="currentColor" />
        <rect x="11" y="4" width="6" height="20" fill="currentColor" />
        <text x="26" y="21" fill="currentColor" fontSize="18" fontWeight="700" letterSpacing="1.5">
          MONOLITH
        </text>
      </svg>
    ),
  },
  {
    name: "STRATA",
    svg: (
      <svg width="118" height="28" viewBox="0 0 118 28" fill="none">
        <rect x="2" y="5" width="18" height="3" fill="currentColor" />
        <rect x="2" y="12" width="14" height="3" fill="currentColor" />
        <rect x="2" y="19" width="18" height="3" fill="currentColor" />
        <text x="28" y="21" fill="currentColor" fontSize="18" fontWeight="700" letterSpacing="2">
          STRATA
        </text>
      </svg>
    ),
  },
  {
    name: "KINETIC",
    svg: (
      <svg width="122" height="28" viewBox="0 0 122 28" fill="none">
        <circle cx="11" cy="14" r="9" stroke="currentColor" strokeWidth="2.5" />
        <circle cx="11" cy="14" r="3" fill="currentColor" />
        <text x="28" y="21" fill="currentColor" fontSize="18" fontWeight="700" letterSpacing="2">
          KINETIC
        </text>
      </svg>
    ),
  },
  {
    name: "ORBITAL",
    svg: (
      <svg width="124" height="28" viewBox="0 0 124 28" fill="none">
        <rect x="2" y="5" width="18" height="18" stroke="currentColor" strokeWidth="2.5" />
        <line x1="2" y1="23" x2="20" y2="5" stroke="currentColor" strokeWidth="2.5" />
        <text x="28" y="21" fill="currentColor" fontSize="18" fontWeight="700" letterSpacing="2">
          ORBITAL
        </text>
      </svg>
    ),
  },
];

export default function ClientsMarquee() {
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const offsetRef = useRef(0);
  const isInView = useInView(sectionRef, { margin: "100px" });

  // RAF marquee matching live site behavior: smoothly scrolls and pauses offscreen
  useAnimationFrame((_, delta) => {
    if (!isInView || !trackRef.current) return;
    const track = trackRef.current;
    const halfWidth = track.scrollWidth / 2;
    if (halfWidth <= 0) return;

    offsetRef.current -= (delta / 1000) * 65;
    if (Math.abs(offsetRef.current) >= halfWidth) {
      offsetRef.current += halfWidth;
    }
    track.style.transform = `translate3d(${offsetRef.current}px, 0, 0)`;
  });

  const repeated = [...CLIENT_LOGOS, ...CLIENT_LOGOS];

  return (
    <section
      ref={sectionRef}
      className="w-full bg-[#0f0f0f] text-[#dbdbd7] py-14 md:py-20 border-t border-[#2e2e2e] overflow-hidden"
    >
      <div className="px-4 md:px-12 mb-10 flex items-center gap-3">
        <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
          <rect x="1" y="1" width="18" height="18" stroke="#dbdbd7" strokeWidth="1.5" />
          <rect x="7" y="7" width="6" height="6" fill="#d4ff00" />
        </svg>
        <h3 className="type-eyebrow text-[#dbdbd7]">PROUDLY WORKED WITH</h3>
      </div>

      <div className="w-full overflow-hidden">
        <div
          ref={trackRef}
          className="flex w-max items-center gap-16 md:gap-24 will-change-transform"
        >
          {repeated.map((logo, idx) => (
            <div
              key={`${logo.name}-${idx}`}
              className="shrink-0 text-[#dbdbd7]/75 hover:text-[#d4ff00] transition-colors duration-200"
              aria-label={logo.name}
            >
              {logo.svg}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

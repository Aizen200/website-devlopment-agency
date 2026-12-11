"use client";

import { useRef } from "react";
import Link from "next/link";
import { useAnimationFrame } from "framer-motion";
import { AGENCY_INFO, NAV_LINKS, SOCIAL_LINKS } from "@/lib/agency-data";
import RollingText from "./RollingText";

export default function Footer() {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const footerRef = useRef<HTMLElement>(null);
  const lastYRef = useRef<number>(Number.NaN);

  // Frame-locked GPU translate3d(-300px -> 0px) synced directly with Lenis/scroll on every RAF tick
  useAnimationFrame(() => {
    const wrapper = wrapperRef.current;
    const footer = footerRef.current;
    if (!wrapper || !footer) return;

    const rect = wrapper.getBoundingClientRect();
    const vh = window.innerHeight;
    if (rect.height <= 0) return;

    // 0 when footer top hits viewport bottom; 1 when footer bottom aligns with viewport bottom
    const progress = Math.max(0, Math.min(1, (vh - rect.top) / rect.height));
    const y = -300 * (1 - progress);

    if (Math.abs(y - lastYRef.current) > 0.05 || Number.isNaN(lastYRef.current)) {
      lastYRef.current = y;
      footer.style.transform = `translate3d(0px, ${y.toFixed(2)}px, 0px)`;
    }
  });

  return (
    <div
      ref={wrapperRef}
      className="relative z-0 w-full bg-[#dbdbd7] overflow-visible"
    >
      <footer
        ref={footerRef}
        style={{
          transform: "translate3d(0px, -300px, 0px)",
          backfaceVisibility: "hidden",
        }}
        className="w-full min-h-[540px] lg:min-h-[644px] bg-[#dbdbd7] text-[#0f0f0f] flex flex-col justify-between gap-20 lg:gap-[180px] px-6 md:px-20 pt-8 pb-5 will-change-transform"
      >
        {/* Top 5-Column Layout matching reference footer */}
        <div className="w-full grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-8 items-start">
          {/* Col 1: Monogram Mark */}
          <div className="md:col-span-2">
            <Link
              href="/"
              aria-label="Axis Studio Home"
              className="type-nav-label text-[#0f0f0f] inline-flex items-center gap-2"
            >
              AS
            </Link>
          </div>

          {/* Col 2: Stacked Role Labels */}
          <div className="md:col-span-3 flex flex-col gap-0.5">
            <h3 className="type-nav-label leading-tight">
              {AGENCY_INFO.roleLeft}
            </h3>
            <h3 className="type-nav-label leading-tight">
              {AGENCY_INFO.roleRight}
            </h3>
          </div>

          {/* Col 3: Pages */}
          <div className="md:col-span-2 flex flex-col gap-1.5">
            {NAV_LINKS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="group type-nav-link w-fit"
              >
                <RollingText text={item.label} lineHeight="1.08em" />
              </Link>
            ))}
          </div>

          {/* Col 4: Socials */}
          <div className="md:col-span-2 flex flex-col gap-1.5">
            {SOCIAL_LINKS.map((item) => (
              <a
                key={item.label}
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group type-nav-link w-fit"
              >
                <RollingText text={item.label} lineHeight="1.08em" />
              </a>
            ))}
          </div>

          {/* Col 5: Direct Contact */}
          <div className="md:col-span-3 flex flex-col gap-1.5 md:items-end">
            <a
              href={`mailto:${AGENCY_INFO.email}`}
              className="group type-nav-link w-fit"
            >
              <RollingText text={AGENCY_INFO.email} lineHeight="1.08em" />
            </a>
            <a
              href={`tel:${AGENCY_INFO.phone.replace(/[^+\d]/g, "")}`}
              className="group type-nav-link w-fit"
            >
              <RollingText text={AGENCY_INFO.phone} lineHeight="1.08em" />
            </a>
          </div>
        </div>

        {/* Giant Width-Fitting Footer Wordmark */}
        <div className="w-full overflow-x-clip pt-4">
          <p className="type-footer-wordmark text-[#0f0f0f] text-center select-none leading-[0.95]">
            {AGENCY_INFO.name}
          </p>
        </div>
      </footer>
    </div>
  );
}

"use client";

import { useState } from "react";
import Link from "next/link";
import { AGENCY_INFO, NAV_LINKS } from "@/lib/agency-data";
import RollingText from "./RollingText";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <>
      <header className="absolute top-5 left-3 right-3 z-40 mix-blend-difference text-[#dbdbd7] pointer-events-none">
        <nav
          aria-label="Primary Navigation"
          className="flex h-[96px] md:h-[144px] w-full items-start justify-between gap-2 px-4 pt-4 md:px-12 md:pt-8 overflow-clip pointer-events-auto"
        >
          {/* Left: Brand Mark & Role Labels */}
          <div className="flex items-start gap-6 lg:gap-12">
            <Link
              href="/"
              aria-label="Axis Studio Home"
              className="group flex items-center gap-3 shrink-0"
            >
              <svg
                width="32"
                height="32"
                viewBox="0 0 32 32"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className="transition-transform duration-300 group-hover:rotate-90"
              >
                <rect x="2" y="2" width="12" height="12" fill="currentColor" />
                <rect x="18" y="2" width="12" height="12" stroke="currentColor" strokeWidth="2.5" />
                <rect x="2" y="18" width="12" height="12" stroke="currentColor" strokeWidth="2.5" />
                <rect x="18" y="18" width="12" height="12" fill="#d4ff00" />
              </svg>
            </Link>

            <div className="hidden sm:flex items-start gap-6 lg:gap-10">
              <h3 className="type-nav-label leading-none">
                {AGENCY_INFO.roleLeft}
              </h3>
              <h3 className="hidden lg:block type-nav-label leading-none">
                {AGENCY_INFO.roleRight}
              </h3>
            </div>
          </div>

          {/* Center: Rolling Nav Links */}
          <div className="hidden md:flex items-start gap-6 lg:gap-9">
            {NAV_LINKS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="group type-nav-link cursor-pointer py-0"
              >
                <RollingText text={item.label} lineHeight="1.08em" />
              </Link>
            ))}
          </div>

          {/* Right: Year Mark & Mobile Trigger */}
          <div className="flex items-start gap-4">
            <div className="flex items-start gap-1">
              <h3 className="type-nav-label leading-none">{AGENCY_INFO.year}</h3>
              <span className="text-[16px] leading-[19.2px] font-normal">
                ©
              </span>
            </div>

            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              className="md:hidden type-eyebrow border border-current px-3 py-1.5 cursor-pointer"
            >
              {menuOpen ? "CLOSE" : "MENU"}
            </button>
          </div>
        </nav>
      </header>

      {/* Mobile Fullscreen Drawer */}
      {menuOpen && (
        <div className="fixed inset-0 z-30 flex flex-col justify-between bg-[#0f0f0f] text-[#dbdbd7] px-6 pt-32 pb-10 md:hidden">
          <div className="flex flex-col gap-6">
            {NAV_LINKS.map((item, idx) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                className="flex items-baseline justify-between border-b border-[#2e2e2e] pb-4"
              >
                <span className="type-card-title">{item.label}</span>
                <span className="type-eyebrow text-[#5c5c5c]">
                  0{idx + 1}
                </span>
              </Link>
            ))}
          </div>
          <div className="flex flex-col gap-2">
            <span className="type-eyebrow text-[#5c5c5c]">
              {AGENCY_INFO.roleLeft} — {AGENCY_INFO.roleRight}
            </span>
            <a href={`mailto:${AGENCY_INFO.email}`} className="type-eyebrow">
              {AGENCY_INFO.email}
            </a>
          </div>
        </div>
      )}
    </>
  );
}

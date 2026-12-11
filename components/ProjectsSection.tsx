"use client";

import { useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, useScroll, useTransform, type MotionValue } from "framer-motion";
import { PROJECTS, type ProjectItem } from "@/lib/agency-data";

function ProjectCardContent({
  project,
  index,
}: {
  project: ProjectItem;
  index: number;
}) {
  return (
    <Link
      href={`/projects/${project.slug}`}
      className="group relative block w-full h-full overflow-hidden bg-[#141414]"
    >
      {/* Background Image with 1.1x Hover Zoom */}
      <Image
        src={project.image}
        alt={`${project.title} web development case study`}
        fill
        sizes="100vw"
        priority={index === 0}
        className="object-cover transition-transform duration-500 ease-[cubic-bezier(0.85,0.05,0.26,0.96)] group-hover:scale-110"
      />

      {/* Chromatic studio grading on Cards 3 & 4 */}
      {index === 2 && (
        <div
          className="absolute inset-0 pointer-events-none mix-blend-color"
          style={{
            background:
              "linear-gradient(135deg, #4A2574 0%, #6D28D9 50%, #3B0764 100%)",
          }}
        />
      )}
      {index === 3 && (
        <div
          className="absolute inset-0 pointer-events-none mix-blend-color"
          style={{
            background:
              "linear-gradient(135deg, #E6275B 0%, #BE123C 55%, #881337 100%)",
          }}
        />
      )}

      {/* Subtle Edge Scrims for Corner Typography Contrast */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "linear-gradient(180deg, rgba(15,15,15,0.34) 0%, rgba(15,15,15,0) 28%, rgba(15,15,15,0) 62%, rgba(15,15,15,0.56) 100%)",
        }}
      />

      {/* 4-Corner Overlaid Editorial Content */}
      <div className="relative z-10 w-full h-full p-5 md:p-9 flex flex-col justify-between">
        {/* Top Row: Stacked Capability Tags (Left) + Translucent Year (Right) */}
        <div className="flex items-start justify-between gap-4">
          <div className="flex flex-col gap-0.5">
            {project.tags.map((tag) => (
              <h3 key={tag} className="type-eyebrow text-[#dbdbd7]">
                {tag}
              </h3>
            ))}
          </div>

          <p className="type-card-title text-[#dbdbd7]/45 leading-none select-none">
            {project.year}
          </p>
        </div>

        {/* Bottom Row: Title + Description (Left) & Arrow Icon (Right) */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="flex flex-col md:flex-row md:items-end gap-4 md:gap-10">
            <h3 className="type-card-title text-[#dbdbd7] leading-none group-hover:text-[#d4ff00] transition-colors duration-300">
              {project.title}
            </h3>
            <p className="type-body-md text-[#dbdbd7]/95 max-w-sm pb-1">
              {project.description}
            </p>
          </div>

          <div className="self-end text-[#dbdbd7] group-hover:text-[#d4ff00] transition-colors duration-300">
            <svg
              width="42"
              height="42"
              viewBox="0 0 42 42"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="w-8 h-8 md:w-[42px] md:h-[42px] transition-transform duration-500 ease-[cubic-bezier(0.85,0.05,0.26,0.96)] group-hover:-rotate-45"
            >
              <path
                d="M6 21H36M36 21L23 8M36 21L23 34"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="square"
              />
            </svg>
          </div>
        </div>
      </div>
    </Link>
  );
}

function StickyOverlappingCard({
  project,
  index,
  zIndex,
  cardRef,
  nextCardProgress,
}: {
  project: ProjectItem;
  index: number;
  zIndex: number;
  cardRef: React.RefObject<HTMLDivElement | null>;
  nextCardProgress?: MotionValue<number>;
}) {
  // As the NEXT sticky card rises from bottom to top (0 -> 1), THIS card scales 1 -> 0.5, moves y: -120px, fades 1 -> 0
  const fallbackProgress = useScroll({ target: cardRef }).scrollYProgress;
  const p = nextCardProgress ?? fallbackProgress;

  const scale = useTransform(p, [0, 1], nextCardProgress ? [1, 0.5] : [1, 1]);
  const y = useTransform(p, [0, 1], nextCardProgress ? [0, -120] : [0, 0]);
  const opacity = useTransform(p, [0, 1], nextCardProgress ? [1, 0] : [1, 1]);

  return (
    <div
      ref={cardRef}
      style={{ zIndex }}
      className="sticky top-0 h-screen w-full mt-[22vh] will-change-transform"
    >
      <motion.div
        style={{ scale, y, opacity }}
        className="w-full h-full p-3 md:p-6 bg-transparent will-change-transform origin-center"
      >
        <ProjectCardContent project={project} index={index} />
      </motion.div>
    </div>
  );
}

export default function ProjectsSection() {
  const headlineTriggerRef = useRef<HTMLDivElement>(null);
  const card2Ref = useRef<HTMLDivElement>(null);
  const card3Ref = useRef<HTMLDivElement>(null);
  const card4Ref = useRef<HTMLDivElement>(null);

  // 1. Triggers as soon as Stage 1 pins at top:0 and headlineTrigger rises 100vh -> 0
  const { scrollYProgress: introProgress } = useScroll({
    target: headlineTriggerRef,
    offset: ["start end", "start start"],
  });

  // 2. Each subsequent card drives the exit (scale 1 -> 0.5, y: -120, opacity: 0) of the card directly behind it
  const { scrollYProgress: card2Enter } = useScroll({
    target: card2Ref,
    offset: ["start end", "start start"],
  });
  const { scrollYProgress: card3Enter } = useScroll({
    target: card3Ref,
    offset: ["start end", "start start"],
  });
  const { scrollYProgress: card4Enter } = useScroll({
    target: card4Ref,
    offset: ["start end", "start start"],
  });

  // SELECTED & PROJECTS part horizontally while Card 1 zooms from 0 -> 1
  const selectedX = useTransform(introProgress, [0, 0.95], [-48, -1400]);
  const projectsX = useTransform(introProgress, [0, 0.95], [48, 1400]);
  const headingOpacity = useTransform(introProgress, [0.75, 1], [1, 0]);

  const card1EntryScale = useTransform(introProgress, [0.04, 0.9], [0, 1]);
  const card1ExitScale = useTransform(card2Enter, [0, 1], [1, 0.5]);
  const card1Scale = useTransform(
    [card1EntryScale, card1ExitScale],
    ([enter, exit]: number[]) => enter * exit
  );
  const card1Y = useTransform(card2Enter, [0, 1], [0, -120]);
  const card1EntryOpacity = useTransform(introProgress, [0, 0.08], [0, 1]);
  const card1ExitOpacity = useTransform(card2Enter, [0, 1], [1, 0]);
  const card1Opacity = useTransform(
    [card1EntryOpacity, card1ExitOpacity],
    ([enter, exit]: number[]) => enter * exit
  );

  return (
    <section
      id="projects"
      className="relative w-full bg-[#0f0f0f] text-[#dbdbd7] overflow-x-clip"
    >
      {/* Stage 1: Sticky Centered Heading + Card 1 Zoom-In (pinned across the entire section) */}
      <div className="sticky top-0 h-screen w-full z-10 flex items-center justify-center overflow-hidden">
        <motion.div
          style={{ opacity: headingOpacity }}
          className="relative z-[5] flex flex-col items-center justify-center select-none pointer-events-none px-4"
        >
          <motion.h2
            style={{ x: selectedX }}
            className="type-section-h2 text-[#dbdbd7] leading-[0.95] will-change-transform"
          >
            SELECTED
          </motion.h2>
          <motion.h2
            style={{ x: projectsX }}
            className="type-section-h2 text-[#dbdbd7] leading-[0.95] will-change-transform"
          >
            PROJECTS
          </motion.h2>
        </motion.div>

        <motion.div
          style={{
            scale: card1Scale,
            y: card1Y,
            opacity: card1Opacity,
          }}
          className="absolute inset-0 p-3 md:p-6 z-10 will-change-transform origin-center"
        >
          <ProjectCardContent project={PROJECTS[0]} index={0} />
        </motion.div>
      </div>

      {/* Scroll Spacer driving SELECTED/PROJECTS split + Card 1 zoom 0 -> 1 */}
      <div ref={headlineTriggerRef} className="h-[100vh] pointer-events-none" />

      {/* Card 2: Rises 1:1 over pinned Card 1 */}
      <StickyOverlappingCard
        project={PROJECTS[1]}
        index={1}
        zIndex={20}
        cardRef={card2Ref}
        nextCardProgress={card3Enter}
      />

      {/* Card 3: Rises 1:1 over pinned Card 2 */}
      <StickyOverlappingCard
        project={PROJECTS[2]}
        index={2}
        zIndex={30}
        cardRef={card3Ref}
        nextCardProgress={card4Enter}
      />

      {/* Card 4: Rises 1:1 over pinned Card 3 */}
      <StickyOverlappingCard
        project={PROJECTS[3]}
        index={3}
        zIndex={40}
        cardRef={card4Ref}
      />

      {/* Brief bottom dwell so Card 4 rests before unpinning into Services */}
      <div className="h-[25vh] pointer-events-none" />
    </section>
  );
}

"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import {
  motion,
  useAnimationFrame,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import { SERVICES, type ServiceItem } from "@/lib/agency-data";

function ParallaxCardImage({ src, alt }: { src: string; alt: string }) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const imgRef = useRef<HTMLDivElement>(null);

  // Matches Framer ParallaxImage_prod (horizontalParallaxAmount: -50):
  // translateX = ((rect.left + rect.width / 2 - innerWidth / 2) / innerWidth) * (-0.5) * rect.width
  useAnimationFrame(() => {
    if (!wrapRef.current || !imgRef.current) return;
    const rect = wrapRef.current.getBoundingClientRect();
    const vw = window.innerWidth;
    if (rect.right < -300 || rect.left > vw + 300) return;

    const rawU =
      ((rect.left + rect.width / 2 - vw / 2) / vw) *
      (-0.5) *
      wrapRef.current.offsetWidth;
    const u = Math.max(-280, Math.min(280, rawU));
    imgRef.current.style.transform = `translate3d(${u}px, 0px, 0)`;
  });

  return (
    <div
      ref={wrapRef}
      className="relative w-full lg:w-[min(41.6667vw,600px)] h-[460px] lg:h-full shrink-0 overflow-hidden bg-[#0f0f0f]"
    >
      {/* Absolute centered 200% width layer (-50% left = ±300px bleed) */}
      <div
        ref={imgRef}
        className="absolute inset-y-0 -left-[50%] w-[200%] h-full will-change-transform"
      >
        <Image
          src={src}
          alt={alt}
          fill
          sizes="1200px"
          className="object-cover"
        />
      </div>
    </div>
  );
}

function ServiceCardContent({ service }: { service: ServiceItem }) {
  return (
    <div className="relative w-full lg:w-[min(91.1111vw,1312px)] h-full bg-[#0f0f0f] px-4 py-12 md:px-12 lg:px-[min(8.8889vw,128px)] lg:py-[64px] flex flex-col justify-start items-start gap-[52px]">
      {/* Top Row: Headline + 80x6 Lime Bar & Absolute Top-Right Tag Pills */}
      <div className="relative w-full flex flex-col lg:flex-row lg:items-start justify-between gap-6">
        <div className="flex flex-col gap-[36px] max-w-[1056px]">
          <h3 className="type-card-title text-[#dbdbd7] leading-[1.1em]">
            {service.title}
          </h3>
          <div className="w-[80px] h-[6px] bg-[#d4ff00]" />
        </div>

        {/* Label Container: top-right aligned sharp #dbdbd7 pills */}
        <div className="lg:absolute lg:right-0 lg:top-[10px] w-full lg:w-[320px] flex flex-wrap lg:justify-end items-start gap-[2px] z-[1]">
          {service.tags.map((tag) => (
            <span
              key={tag}
              className="inline-flex items-center justify-center h-[31px] bg-[#dbdbd7] text-[#0f0f0f] px-4 pt-[5px] pb-[8px] rounded-none"
            >
              <span className="type-eyebrow text-[#0f0f0f]">{tag}</span>
            </span>
          ))}
        </div>
      </div>

      {/* Middle: Description Paragraph with Editorial First-Line Indent */}
      <p className="type-body-lg text-[#dbdbd7]/70 max-w-[672px] indent-[4.5rem]">
        {service.description}
      </p>

      {/* Bottom Container: Price on Left, Giant 180px Number (opacity 0.3) on Right */}
      <div className="w-full flex flex-row items-end justify-between gap-2 mt-auto">
        <div className="flex flex-col gap-1">
          <span className="type-eyebrow text-[#dbdbd7]/70">STARTING FROM</span>
          <span className="type-price text-[#dbdbd7]">{service.price}</span>
        </div>

        <h2 className="type-section-h2 text-[#dbdbd7]/30 leading-none select-none">
          {service.number}
        </h2>
      </div>
    </div>
  );
}

export default function ServicesSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const [maxTranslate, setMaxTranslate] = useState(-7008);
  const [sectionHeight, setSectionHeight] = useState(8448);

  useEffect(() => {
    const updateMeasurements = () => {
      if (!trackRef.current) return;
      const trackWidth = trackRef.current.scrollWidth;
      const vw = window.innerWidth;
      setMaxTranslate(Math.min(0, -(trackWidth - vw)));
      setSectionHeight(Math.max(trackWidth, window.innerHeight * 2));
    };

    updateMeasurements();
    const ro = new ResizeObserver(updateMeasurements);
    if (trackRef.current) ro.observe(trackRef.current);
    window.addEventListener("resize", updateMeasurements);

    return () => {
      ro.disconnect();
      window.removeEventListener("resize", updateMeasurements);
    };
  }, []);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"],
  });

  // Buttery damped spring over pure numeric scroll progress (never calc() string!)
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 240,
    damping: 34,
    mass: 0.3,
    restDelta: 0.0005,
  });

  const x = useTransform(smoothProgress, [0, 1], [0, maxTranslate]);

  return (
    <section
      id="services"
      className="relative w-full bg-[#0f0f0f] text-[#dbdbd7]"
    >
      {/* Desktop: Sticky 100vh Horizontal Scroll-Jacked Track */}
      <div
        ref={sectionRef}
        style={{ height: `${sectionHeight}px` }}
        className="hidden lg:block relative w-full overflow-clip"
      >
        <div className="sticky top-0 h-screen w-full overflow-hidden flex items-center">
          <motion.div
            ref={trackRef}
            style={{ x }}
            className="flex flex-row items-center justify-start gap-0 w-max h-full will-change-transform"
          >
            {/* Child 0: 800px Headline Panel (55.56vw at <=1440px) */}
            <div className="w-[min(55.5556vw,800px)] h-full shrink-0 flex flex-col justify-between items-start pl-[min(5.5556vw,80px)] py-[40px]">
              <div className="flex items-center gap-2">
                <span className="w-[4px] h-[15px] bg-[#d4ff00] inline-block" />
                <p className="type-eyebrow text-[#dbdbd7]">SERVICES</p>
              </div>
              <h2 className="type-section-h2 text-[#dbdbd7] w-full max-w-[720px]">
                END TO END SOLUTIONS
              </h2>
            </div>

            {/* Children 1..4: 1912px Cards (600px Left Image + 1312px Right Content) */}
            {SERVICES.map((service) => (
              <div
                key={service.number}
                className="h-full shrink-0 flex flex-row items-center justify-center gap-0 overflow-clip"
              >
                <ParallaxCardImage
                  src={service.image}
                  alt={service.title}
                />
                <ServiceCardContent service={service} />
              </div>
            ))}
          </motion.div>
        </div>
      </div>

      {/* Tablet / Mobile: Vertical Stacked Cards */}
      <div className="lg:hidden px-4 md:px-12 py-20 flex flex-col gap-16">
        <div className="flex flex-col gap-6">
          <div className="flex items-center gap-2">
            <span className="w-[4px] h-[15px] bg-[#d4ff00] inline-block" />
            <p className="type-eyebrow text-[#dbdbd7]">SERVICES</p>
          </div>
          <h2 className="type-section-h2 text-[#dbdbd7]">
            END TO END SOLUTIONS
          </h2>
        </div>

        <div className="flex flex-col divide-y divide-[#2e2e2e]">
          {SERVICES.map((service) => (
            <div key={service.number} className="py-10 flex flex-col gap-6">
              <ParallaxCardImage
                src={service.image}
                alt={service.title}
              />
              <ServiceCardContent service={service} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

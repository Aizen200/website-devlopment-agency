"use client";

import type { CSSProperties } from "react";

interface RollingTextProps {
  text: string;
  className?: string;
  lineHeight?: string;
}

export default function RollingText({
  text,
  className = "",
  lineHeight = "1em",
}: RollingTextProps) {
  const count = Math.max(text.length, 1);
  // Matches Framer RollingTextHover_Prod: (0.4s / length) * index * 0.35
  const stepDelayMs = Math.round((400 / count) * 0.35);

  return (
    <span
      className={`rolling-text ${className}`}
      style={
        {
          "--rolling-line": lineHeight,
          "--rolling-step": `${stepDelayMs}ms`,
        } as CSSProperties
      }
      aria-label={text}
    >
      {Array.from(text).map((char, index) => (
        <span
          key={`${index}-${char}`}
          aria-hidden="true"
          style={{ "--char-index": index } as CSSProperties}
        >
          {char === " " ? "\u00A0" : char}
        </span>
      ))}
    </span>
  );
}

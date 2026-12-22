"use client";

import React from "react";
import { motion, useReducedMotion } from "framer-motion";

/** Small palette of accent colours used sparingly on a white canvas. */
export const POP = {
  blue: "#2f6bff",
  coral: "#ff5a3d",
  mint: "#12b76a",
  sun: "#f5a623",
  violet: "#7a5af8",
  pink: "#ee46bc",
} as const;

export type PopName = keyof typeof POP;

/** The four colours the logo dot and hero cycle through. */
export const POP_CYCLE = [POP.blue, POP.coral, POP.sun, POP.mint];

const PROJECT_ACCENT: Record<string, PopName> = {
  medigo: "coral",
  nalarruang: "blue",
  agrivision: "mint",
  "ba-yu": "sun",
  qlc: "violet",
  "set-ais": "pink",
  "cart-abandonment": "sun",
  "ar-app": "violet",
};

export function accentFor(id: string): string {
  return POP[PROJECT_ACCENT[id] ?? "blue"];
}

export const ease = [0.22, 1, 0.36, 1] as const;

/** Fades and lifts its children in once they scroll into view. */
export function Reveal({
  children,
  delay = 0,
  y = 28,
  className,
  as = "div",
}: {
  children: React.ReactNode;
  delay?: number;
  y?: number;
  className?: string;
  as?: "div" | "li" | "section" | "article";
}) {
  const reduce = useReducedMotion();
  const Comp = motion[as];
  return (
    <Comp
      className={className}
      initial={reduce ? false : { opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.7, delay, ease }}
    >
      {children}
    </Comp>
  );
}

/** Small pill above a section title, with a coloured dot. */
export function Eyebrow({ children, color = POP.blue }: { children: React.ReactNode; color?: string }) {
  return (
    <span className="inline-flex items-center gap-2 rounded-full bg-white px-3 py-1 text-[13px] font-semibold text-ink-2 shadow-[0_1px_2px_rgba(17,17,20,0.06)] ring-1 ring-line">
      <span className="h-2 w-2 rounded-full" style={{ backgroundColor: color }} />
      {children}
    </span>
  );
}

/** Section title block: eyebrow, large heading, optional lead. */
export function SectionHead({
  eyebrow,
  title,
  lead,
  color,
  align = "left",
  action,
}: {
  eyebrow: string;
  title: React.ReactNode;
  lead?: string;
  color?: string;
  align?: "left" | "center";
  action?: React.ReactNode;
}) {
  const center = align === "center";
  return (
    <Reveal className={`flex flex-col gap-5 ${center ? "items-center text-center" : "sm:flex-row sm:items-end sm:justify-between"}`}>
      <div className={center ? "flex flex-col items-center" : ""}>
        <Eyebrow color={color}>{eyebrow}</Eyebrow>
        <h2 className="mt-4 text-[2.4rem] font-extrabold leading-[1.02] tracking-[-0.035em] text-ink sm:text-5xl lg:text-[3.5rem]">
          {title}
        </h2>
        {lead && <p className={`mt-4 max-w-xl text-lg leading-relaxed text-muted ${center ? "mx-auto" : ""}`}>{lead}</p>}
      </div>
      {action}
    </Reveal>
  );
}

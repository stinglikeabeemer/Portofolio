"use client";

import React from "react";
import { motion } from "framer-motion";
import { Boxes, Cpu, Database, GraduationCap } from "lucide-react";
import { portfolioData } from "@/data/portfolio";
import { POP, Reveal, SectionHead } from "@/components/site/ui";

const CATEGORY_STYLE = {
  "Frameworks & APIs": { color: POP.blue, Icon: Boxes },
  Databases: { color: POP.mint, Icon: Database },
  "Tools & CV": { color: POP.violet, Icon: Cpu },
} as const;

function Level({ level, color }: { level: string; color: string }) {
  const filled = level === "Advanced" ? 3 : level === "Intermediate" ? 2 : 1;
  return (
    <span className="flex shrink-0 items-center gap-1" title={level} aria-label={level}>
      {[0, 1, 2].map((i) => (
        <span
          key={i}
          className="h-1.5 w-4 rounded-full"
          style={{ backgroundColor: i < filled ? color : "#e8e8ec" }}
        />
      ))}
    </span>
  );
}

export function Toolbox() {
  const { skills, personal } = portfolioData;
  const edu = personal.education;

  return (
    <section id="toolbox" className="py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-5 sm:px-6">
        <SectionHead
          eyebrow="Toolbox"
          color={POP.violet}
          title={
            <>
              What I reach for<span className="text-pop-violet">.</span>
            </>
          }
          lead="The stack behind the projects above, and how comfortable I am with each piece."
        />

        <div className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {skills.map((cat, ci) => {
            const { color, Icon } = CATEGORY_STYLE[cat.category];
            return (
              <Reveal key={cat.category} delay={ci * 0.08} className="flex flex-col rounded-[32px] bg-mist p-6 sm:p-7">
                <motion.span
                  whileHover={{ rotate: -8, scale: 1.08 }}
                  className="flex h-12 w-12 items-center justify-center rounded-2xl text-white"
                  style={{ backgroundColor: color }}
                >
                  <Icon className="h-6 w-6" />
                </motion.span>
                <h3 className="mt-5 text-2xl font-extrabold tracking-[-0.03em] text-ink">{cat.category}</h3>
                <p className="mt-1 text-[15px] leading-snug text-muted">{cat.subtitle}</p>
                <ul className="mt-6 space-y-1.5">
                  {cat.skills.map((s) => (
                    <li
                      key={s.name}
                      className="flex items-center justify-between gap-3 rounded-2xl bg-white px-4 py-3 transition-transform duration-300 hover:-translate-y-0.5"
                    >
                      <div className="min-w-0">
                        <p className="text-[15px] font-bold text-ink">{s.name}</p>
                        <p className="truncate text-[12.5px] text-muted">{s.tag}</p>
                      </div>
                      <Level level={s.level} color={color} />
                    </li>
                  ))}
                </ul>
              </Reveal>
            );
          })}

          <Reveal delay={0.1} className="relative overflow-hidden rounded-[32px] bg-ink p-6 text-white sm:p-8 md:col-span-2 lg:col-span-3">
            <div className="relative z-10 grid gap-8 lg:grid-cols-2 lg:items-center lg:gap-12">
              <div>
                <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/10">
                  <GraduationCap className="h-6 w-6" />
                </span>
                <p className="mt-5 text-[13px] font-semibold uppercase tracking-[0.18em] text-white/50">
                  {edu.period} · {edu.location}
                </p>
                <h3 className="mt-2 text-3xl font-extrabold tracking-[-0.03em] sm:text-4xl">{edu.university}</h3>
                <p className="mt-1 text-lg text-white/70">{edu.degree}</p>
              </div>
              <div className="rounded-3xl bg-white/[0.06] p-5 sm:p-6">
                <p className="text-[13px] font-semibold uppercase tracking-[0.18em] text-white/50">Relevant coursework</p>
                <ul className="mt-4 grid gap-x-6 gap-y-3 sm:grid-cols-2">
                  {edu.coursework.map((c, i) => (
                    <li key={c} className="flex items-center gap-3 text-[15px] font-semibold text-white/90">
                      <span
                        className="h-2 w-2 shrink-0 rounded-full"
                        style={{ backgroundColor: Object.values(POP)[i % Object.values(POP).length] }}
                      />
                      {c}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
            {/* decorative glow */}
            <span aria-hidden="true" className="absolute -right-16 -top-16 h-56 w-56 rounded-full bg-pop-blue/25 blur-3xl" />
          </Reveal>
        </div>
      </div>
    </section>
  );
}

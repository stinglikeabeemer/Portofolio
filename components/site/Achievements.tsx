"use client";

import React from "react";
import { motion } from "framer-motion";
import { Trophy } from "lucide-react";
import { portfolioData } from "@/data/portfolio";
import { POP, Reveal } from "@/components/site/ui";

const COLORS = [POP.sun, POP.coral, POP.blue, POP.mint];

export function Achievements() {
  const { achievements } = portfolioData;

  return (
    <section aria-labelledby="awards-title" className="px-4 py-24 sm:px-6 sm:py-32">
      <Reveal className="relative mx-auto max-w-6xl overflow-hidden rounded-[40px] bg-ink px-6 py-12 text-white sm:px-12 sm:py-16">
        <div className="relative z-10 grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <div>
            <motion.span
              whileHover={{ rotate: 12, scale: 1.1 }}
              className="flex h-14 w-14 items-center justify-center rounded-2xl bg-pop-sun text-ink"
            >
              <Trophy className="h-7 w-7" />
            </motion.span>
            <h2 id="awards-title" className="mt-6 text-4xl font-extrabold leading-[1.02] tracking-[-0.04em] sm:text-5xl">
              Off the keyboard<span className="text-pop-sun">.</span>
            </h2>
            <p className="mt-4 max-w-sm text-lg leading-relaxed text-white/60">
              A scholarship, two short-film podiums and a business plan semifinal. Proof I like a deadline.
            </p>
          </div>

          <ul className="divide-y divide-white/10">
            {achievements.map((a, i) => (
              <motion.li
                key={a.title}
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.5 }}
                transition={{ duration: 0.6, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] }}
                className="group flex flex-col gap-2 py-5 first:pt-0 last:pb-0 sm:flex-row sm:items-center sm:gap-6"
              >
                <span className="w-24 shrink-0 text-[14px] font-semibold text-white/45">{a.year}</span>
                <div className="min-w-0 flex-1">
                  <p className="text-lg font-bold leading-snug transition-transform duration-300 group-hover:translate-x-1">
                    {a.title}
                  </p>
                  <p className="text-[14px] text-white/55">{a.organizer}</p>
                </div>
                <span
                  className="w-fit shrink-0 rounded-full px-3 py-1 text-[12.5px] font-bold text-ink"
                  style={{ backgroundColor: COLORS[i % COLORS.length] }}
                >
                  {a.badge}
                </span>
              </motion.li>
            ))}
          </ul>
        </div>

        <span aria-hidden="true" className="absolute -bottom-24 -left-20 h-72 w-72 rounded-full bg-pop-violet/25 blur-3xl" />
        <span aria-hidden="true" className="absolute -right-16 -top-16 h-56 w-56 rounded-full bg-pop-coral/20 blur-3xl" />
      </Reveal>
    </section>
  );
}

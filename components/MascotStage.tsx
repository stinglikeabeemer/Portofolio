"use client";

import React, { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion, useScroll, useTransform, useMotionValueEvent } from "framer-motion";
import { MASCOTS, MascotId } from "@/components/Mascots";

/**
 * MascotStage: one member of the night crew peeks up from the bottom edge of the
 * screen for each section you scroll into, with jerky animatronic movement.
 */

const CAST: { section: string; id: MascotId; side: "left" | "right"; line: string }[] = [
  { section: "about", id: "static", side: "left", line: "WHO'S THIS?" },
  { section: "projects", id: "nox", side: "right", line: "BUILT AT NIGHT" },
  { section: "experience", id: "croak", side: "left", line: "STILL HERE..." },
  { section: "contact", id: "inky", side: "right", line: "SAY HELLO" },
];

function Peeker({ entry }: { entry: (typeof CAST)[number] }) {
  const reduce = useReducedMotion();
  const [lit, setLit] = useState(false);
  const { Component, glow } = MASCOTS[entry.id];

  useEffect(() => {
    const t = setTimeout(() => setLit(true), reduce ? 0 : 900);
    return () => clearTimeout(t);
  }, [reduce]);

  const isLeft = entry.side === "left";

  return (
    <motion.div
      className={`fixed bottom-0 z-[35] pointer-events-none select-none w-[112px] sm:w-[160px] lg:w-[210px] ${
        isLeft ? "left-1 sm:left-4" : "right-20 sm:right-24"
      }`}
      initial={reduce ? { y: "38%" } : { y: "105%" }}
      // stuttering rise: jump, stall, jump again
      animate={
        reduce
          ? { y: "38%" }
          : { y: ["105%", "70%", "70%", "48%", "52%", "38%"], transition: { duration: 1.1, times: [0, 0.18, 0.45, 0.6, 0.75, 1], ease: "linear" } }
      }
      exit={reduce ? { opacity: 0 } : { y: "110%", transition: { duration: 0.35, ease: "easeIn" } }}
    >
      {/* speech tag */}
      <motion.span
        initial={{ opacity: 0 }}
        animate={{ opacity: lit ? 1 : 0 }}
        className={`absolute -top-7 hidden sm:block whitespace-nowrap rounded border border-orange-400/40 bg-black/80 px-2 py-0.5 font-pixel text-sm tracking-widest text-orange-300 ${
          isLeft ? "left-6" : "right-6"
        }`}
      >
        {entry.line}
      </motion.span>
      {/* soft glow behind the head once the eyes switch on */}
      <div
        className="absolute inset-x-[10%] top-[15%] h-[55%] rounded-full blur-2xl transition-opacity duration-500"
        style={{ background: glow, opacity: lit ? 1 : 0 }}
      />
      <motion.div
        style={{ transformOrigin: "50% 85%" }}
        animate={
          reduce
            ? undefined
            : {
                // idle twitch: hold, snap tilt, hold, snap back
                rotate: isLeft ? [0, 0, -10, -10, 5, 5, 0, 0] : [0, 0, 10, 10, -5, -5, 0, 0],
                transition: { duration: 6, times: [0, 0.3, 0.31, 0.55, 0.56, 0.78, 0.79, 1], repeat: Infinity, ease: "linear", delay: 1.2 },
              }
        }
      >
        <Component lit={lit} className="w-full h-auto" />
      </motion.div>
    </motion.div>
  );
}

export function MascotStage() {
  const [active, setActive] = useState<number>(-1);
  const [lineupVisible, setLineupVisible] = useState(false);

  useEffect(() => {
    const ratios = new Map<string, number>();
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => ratios.set(e.target.id, e.isIntersecting ? e.intersectionRatio : 0));
        let best = -1;
        let bestRatio = 0;
        CAST.forEach((c, i) => {
          const r = ratios.get(c.section) ?? 0;
          if (r > bestRatio) {
            bestRatio = r;
            best = i;
          }
        });
        setActive(bestRatio > 0.08 ? best : -1);
      },
      { threshold: [0, 0.08, 0.2, 0.35, 0.5, 0.75, 1], rootMargin: "-20% 0px -20% 0px" }
    );
    CAST.forEach((c) => {
      const el = document.getElementById(c.section);
      if (el) io.observe(el);
    });

    // hide the single peeker while the full crew line-up is on screen
    const lineup = document.getElementById("night-crew");
    const io2 = new IntersectionObserver(([e]) => setLineupVisible(e.isIntersecting), { threshold: 0.15 });
    if (lineup) io2.observe(lineup);

    return () => {
      io.disconnect();
      io2.disconnect();
    };
  }, []);

  const entry = active >= 0 && !lineupVisible ? CAST[active] : null;

  return <AnimatePresence mode="wait">{entry && <Peeker key={entry.id} entry={entry} />}</AnimatePresence>;
}

/* ---------- Full line-up at the end of the page ---------- */

function LineupMember({ id, index, progress }: { id: MascotId; index: number; progress: ReturnType<typeof useScroll>["scrollYProgress"] }) {
  const reduce = useReducedMotion();
  const { Component, name, glow } = MASCOTS[id];
  const start = 0.1 + index * 0.12;
  const y = useTransform(progress, [start, start + 0.25], reduce ? ["0%", "0%"] : ["100%", "0%"]);
  const [lit, setLit] = useState(!!reduce);
  const litRef = useRef(lit);

  useMotionValueEvent(progress, "change", (v) => {
    const on = v > start + 0.3;
    if (on !== litRef.current) {
      litRef.current = on;
      setLit(on);
    }
  });

  return (
    <div className="flex flex-col items-center">
      <div className="relative w-full">
        {/* glow lives outside the clipping box so it fades out softly instead of ending in hard edges */}
        <div
          className="pointer-events-none absolute inset-x-[8%] top-[20%] h-[60%] rounded-full blur-3xl transition-opacity duration-700"
          style={{ background: glow, opacity: lit ? 0.9 : 0 }}
        />
        <div className="relative w-full overflow-hidden" style={{ aspectRatio: "200 / 170" }}>
          <motion.div style={{ y }} className="absolute inset-x-0 top-0">
            <Component lit={lit} className="w-full h-auto" />
          </motion.div>
        </div>
      </div>
      <span className={`mt-2 font-pixel text-lg sm:text-xl tracking-[0.2em] transition-colors ${lit ? "text-orange-300" : "text-white/20"}`}>{name}</span>
    </div>
  );
}

export function NightCrewLineup() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end end"] });
  const order: MascotId[] = ["static", "nox", "croak", "inky"];

  return (
    <section id="night-crew" ref={ref} className="relative overflow-hidden pb-16 pt-24" aria-label="The night crew">
      <div className="mx-auto max-w-6xl px-4 text-center">
        <p className="font-pixel text-2xl sm:text-3xl tracking-[0.18em] text-orange-200 neon-flicker">THANKS FOR STAYING PAST CLOSING TIME</p>
        <p className="mt-2 font-mono text-[11px] sm:text-xs uppercase tracking-[0.25em] text-white/40">the night crew has been watching you scroll</p>
        <div className="mt-10 grid grid-cols-4 gap-3 sm:gap-8">
          {order.map((id, i) => (
            <LineupMember key={id} id={id} index={i} progress={scrollYProgress} />
          ))}
        </div>
        <div className="mx-auto mt-1 h-px max-w-4xl bg-gradient-to-r from-transparent via-orange-400/30 to-transparent" />
      </div>
    </section>
  );
}

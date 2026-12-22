"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
  type MotionValue,
} from "framer-motion";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { portfolioData } from "@/data/portfolio";
import { POP, POP_CYCLE, accentFor, ease } from "@/components/site/ui";
import { Blob } from "@/components/site/Blob";

const WORDS = [
  { text: "REST APIs", color: POP.blue },
  { text: "database schemas", color: POP.coral },
  { text: "AI pipelines", color: POP.mint },
  { text: "geospatial apps", color: POP.violet },
];

/** Interface screenshots from every project, for the strip under the headline. */
function collectShots() {
  const shots: { src: string; title: string; id: string }[] = [];
  for (const p of portfolioData.projects) {
    (p.gallery ?? [])
      .filter((g) => g.kind !== "figure")
      .slice(0, 2)
      .forEach((g) => shots.push({ src: g.src, title: p.title, id: p.id }));
  }
  return shots;
}

export function Hero() {
  const reduce = useReducedMotion();
  const [word, setWord] = useState(0);
  const shots = collectShots();

  useEffect(() => {
    if (reduce) return;
    const t = window.setInterval(() => setWord((w) => (w + 1) % WORDS.length), 2400);
    return () => window.clearInterval(t);
  }, [reduce]);

  // Mouse position drives a gentle parallax on the floating shapes.
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 60, damping: 18 });
  const sy = useSpring(my, { stiffness: 60, damping: 18 });

  const onMove = (e: React.MouseEvent<HTMLElement>) => {
    if (reduce) return;
    const r = e.currentTarget.getBoundingClientRect();
    mx.set((e.clientX - r.left) / r.width - 0.5);
    my.set((e.clientY - r.top) / r.height - 0.5);
  };

  const current = WORDS[word];

  return (
    <section id="top" onMouseMove={onMove} className="relative overflow-hidden pb-16 pt-32 sm:pb-24 sm:pt-40">
      {/* soft colour wash */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-24 h-[520px] w-[900px] -translate-x-1/2 rounded-full opacity-60 blur-3xl"
        style={{
          background:
            "radial-gradient(closest-side, rgba(47,107,255,0.10), transparent), radial-gradient(closest-side at 70% 60%, rgba(255,90,61,0.08), transparent)",
        }}
      />

      <Shapes sx={sx} sy={sy} reduce={!!reduce} />

      {/* Mascot, desktop: stands to the right of the headline */}
      <motion.div
        initial={reduce ? false : { opacity: 0, scale: 0.4, y: 40 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ type: "spring", stiffness: 180, damping: 14, delay: 1.1 }}
        className="absolute right-[5%] top-[44%] z-10 hidden lg:block xl:right-[9%]"
      >
        <Blob size={150} wave bounceEvery={[3000, 5000]} />
      </motion.div>

      <div className="relative mx-auto flex max-w-5xl flex-col items-center px-5 text-center">
        <motion.div
          initial={reduce ? false : { opacity: 0, scale: 0.4 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ type: "spring", stiffness: 180, damping: 14, delay: 0.9 }}
          className="mb-4 lg:hidden"
        >
          <Blob size={96} wave bounceEvery={[3000, 5000]} />
        </motion.div>
        <motion.span
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease }}
          className="inline-flex items-center gap-2 rounded-full bg-white px-3.5 py-1.5 text-[13px] font-semibold text-ink-2 shadow-[0_1px_2px_rgba(17,17,20,0.06)] ring-1 ring-line"
        >
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-pop-mint opacity-60" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-pop-mint" />
          </span>
          Open to backend internships · IPB University
        </motion.span>

        <h1
          aria-label="Hi, I'm Galih."
          className="mt-7 text-[clamp(3.2rem,12vw,9.5rem)] font-extrabold leading-[0.92] tracking-[-0.055em] text-ink"
        >
          {["Hi,", "I'm", "Galih"].map((w, wi, all) => (
            <React.Fragment key={w}>
              <motion.span
                aria-hidden="true"
                className="inline-block whitespace-nowrap"
                initial={reduce ? false : { opacity: 0, y: "0.35em", rotate: 4 }}
                animate={{ opacity: 1, y: 0, rotate: 0 }}
                transition={{ duration: 0.8, delay: 0.1 + wi * 0.12, ease }}
              >
                {w.endsWith(",") ? (
                  <>
                    {w.slice(0, -1)}
                    {/* the font's comma has a wide left bearing at this size */}
                    <span className="-ml-[0.1em]">,</span>
                  </>
                ) : (
                  w
                )}
                {wi === all.length - 1 && (
                  <motion.span
                    className="ml-[0.04em] inline-block h-[0.2em] w-[0.2em] rounded-full"
                    initial={reduce ? false : { scale: 0 }}
                    animate={reduce ? { scale: 1 } : { scale: 1, backgroundColor: [...POP_CYCLE, POP_CYCLE[0]] }}
                    style={{ backgroundColor: POP_CYCLE[0] }}
                    transition={{
                      scale: { type: "spring", stiffness: 300, damping: 12, delay: 0.7 },
                      backgroundColor: { duration: 8, repeat: Infinity, ease: "easeInOut" },
                    }}
                  />
                )}
              </motion.span>{" "}
            </React.Fragment>
          ))}
        </h1>

        <motion.p
          initial={reduce ? false : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.55, ease }}
          className="mt-7 text-2xl font-bold tracking-[-0.02em] text-ink sm:text-4xl"
        >
          I build{" "}
          <span className="relative inline-flex h-[1.3em] overflow-hidden align-bottom leading-[1.3]">
            <AnimatePresence mode="popLayout" initial={false}>
              <motion.span
                key={current.text}
                initial={{ y: "100%", opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: "-100%", opacity: 0 }}
                transition={{ duration: 0.45, ease }}
                className="whitespace-nowrap"
                style={{ color: current.color }}
              >
                {current.text}
              </motion.span>
            </AnimatePresence>
          </span>
        </motion.p>

        <motion.p
          initial={reduce ? false : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.7, ease }}
          className="mt-5 max-w-xl text-lg leading-relaxed text-muted"
        >
          Software Engineering student at IPB University. I design APIs and data models with Laravel, FastAPI and
          PostgreSQL, and wire in AI where it actually helps.
        </motion.p>

        <motion.div
          initial={reduce ? false : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.85, ease }}
          className="mt-9 flex flex-col items-center gap-3 sm:flex-row"
        >
          <a
            href="#work"
            className="group inline-flex items-center gap-2 rounded-full bg-ink px-7 py-3.5 text-[15px] font-semibold text-white shadow-lift transition-transform hover:scale-[1.03] active:scale-95"
          >
            See my work
            <ArrowDown className="h-4 w-4 transition-transform group-hover:translate-y-0.5" />
          </a>
          <a
            href="#contact"
            className="group inline-flex items-center gap-2 rounded-full bg-white px-7 py-3.5 text-[15px] font-semibold text-ink ring-1 ring-line transition-all hover:ring-ink/30"
          >
            Get in touch
            <ArrowUpRight className="h-4 w-4 text-pop-blue transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </a>
        </motion.div>
      </div>

      {/* Screenshot strip */}
      <motion.div
        initial={reduce ? false : { opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, delay: 1, ease }}
        className="edge-fade group/strip relative mt-16 overflow-hidden sm:mt-20"
      >
        <div className="flex w-max animate-marquee gap-4 group-hover/strip:[animation-play-state:paused] sm:gap-5">
          {[...shots, ...shots].map((s, i) => (
            <Link
              key={`${s.src}-${i}`}
              href={`/projects/${s.id}`}
              tabIndex={i >= shots.length ? -1 : undefined}
              aria-hidden={i >= shots.length ? true : undefined}
              className="group/shot relative aspect-[16/10] w-[280px] shrink-0 overflow-hidden rounded-2xl bg-mist ring-1 ring-line transition-transform duration-500 hover:-translate-y-1.5 sm:w-[380px]"
            >
              <Image
                src={s.src}
                alt={`${s.title} screenshot`}
                fill
                sizes="380px"
                className="object-cover object-top transition-transform duration-700 group-hover/shot:scale-[1.04]"
              />
              <span className="absolute bottom-3 left-3 inline-flex items-center gap-1.5 rounded-full bg-white/90 px-2.5 py-1 text-[12px] font-semibold text-ink shadow-sm backdrop-blur">
                <span className="h-1.5 w-1.5 rounded-full" style={{ backgroundColor: accentFor(s.id) }} />
                {s.title}
              </span>
            </Link>
          ))}
        </div>
      </motion.div>
    </section>
  );
}

/** Playful floating shapes around the headline. */
function Shapes({ sx, sy, reduce }: { sx: MotionValue<number>; sy: MotionValue<number>; reduce: boolean }) {
  const items = [
    { cls: "left-[6%] top-[22%] h-16 w-16 rounded-full", color: POP.blue, depth: 40, delay: 0 },
    { cls: "right-[8%] top-[18%] h-14 w-14 rounded-[18px] rotate-12", color: POP.coral, depth: 60, delay: 0.6 },
    { cls: "left-[12%] top-[58%] h-7 w-20 rounded-full", color: POP.mint, depth: 30, delay: 1.2 },
    { cls: "left-[24%] top-[12%] h-5 w-5 rounded-full", color: POP.sun, depth: 80, delay: 0.9 },
  ];
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 hidden md:block">
      {items.map((it, i) => (
        <Shape key={i} {...it} sx={sx} sy={sy} reduce={reduce} index={i} />
      ))}
      <StarShape sx={sx} sy={sy} reduce={reduce} />
    </div>
  );
}

function Shape({
  cls,
  color,
  depth,
  delay,
  ring,
  sx,
  sy,
  reduce,
  index,
}: {
  cls: string;
  color: string;
  depth: number;
  delay: number;
  ring?: boolean;
  sx: MotionValue<number>;
  sy: MotionValue<number>;
  reduce: boolean;
  index: number;
}) {
  const x = useTransform(sx, (v) => v * depth);
  const y = useTransform(sy, (v) => v * depth);
  return (
    <motion.div className={`absolute ${cls.split(" ").slice(0, 2).join(" ")}`} style={{ x, y }}>
      <motion.div
        initial={{ scale: 0, opacity: 0 }}
        animate={
          reduce
            ? { scale: 1, opacity: 1 }
            : { scale: 1, opacity: 1, y: [0, -14, 0], rotate: [0, index % 2 ? 8 : -8, 0] }
        }
        transition={{
          scale: { type: "spring", stiffness: 200, damping: 14, delay: 0.8 + delay * 0.4 },
          opacity: { duration: 0.3, delay: 0.8 + delay * 0.4 },
          y: { duration: 5 + index, repeat: Infinity, ease: "easeInOut", delay },
          rotate: { duration: 6 + index, repeat: Infinity, ease: "easeInOut", delay },
        }}
        className={cls.split(" ").slice(2).join(" ")}
        style={ring ? { borderColor: color } : { backgroundColor: color }}
      />
    </motion.div>
  );
}

function StarShape({ sx, sy, reduce }: { sx: MotionValue<number>; sy: MotionValue<number>; reduce: boolean }) {
  const x = useTransform(sx, (v) => v * -45);
  const y = useTransform(sy, (v) => v * -45);
  return (
    <motion.div className="absolute right-[24%] top-[10%]" style={{ x, y }}>
      <motion.svg
        width="38"
        height="38"
        viewBox="0 0 24 24"
        initial={{ scale: 0 }}
        animate={reduce ? { scale: 1 } : { scale: 1, rotate: 360 }}
        transition={{
          scale: { type: "spring", stiffness: 200, damping: 12, delay: 1.1 },
          rotate: { duration: 18, repeat: Infinity, ease: "linear" },
        }}
      >
        <path d="M12 0c.8 6.4 5.6 11.2 12 12-6.4.8-11.2 5.6-12 12-.8-6.4-5.6-11.2-12-12C6.4 11.2 11.2 6.4 12 0Z" fill={POP.sun} />
      </motion.svg>
    </motion.div>
  );
}

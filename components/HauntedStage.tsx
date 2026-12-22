"use client";

import React from "react";
import { MASCOTS } from "@/components/Mascots";

/**
 * Original hero backdrop: the dark back room of an after-hours arcade.
 *  - flickering ceiling lamp + light cone over the lanyard
 *  - "NIGHT SHIFT" neon sign and torn crew posters on the back wall
 *  - an old arcade cabinet with something peeking from behind it
 *  - drifting floor fog, dust in the beam
 *  - every so often a crew member's silhouette wanders past in the back
 * In light mode the same room becomes the "day shift": warm daylight walls,
 * paper posters and a pale floor, with the night-only effects toned down.
 */

const motes = [
  { left: "58%", top: "62%", dx: "18px", dur: "11s", delay: "0s", size: 2 },
  { left: "64%", top: "70%", dx: "-14px", dur: "9s", delay: "2.5s", size: 3 },
  { left: "70%", top: "58%", dx: "10px", dur: "12s", delay: "1.2s", size: 2 },
  { left: "75%", top: "75%", dx: "-20px", dur: "10s", delay: "4s", size: 2 },
  { left: "67%", top: "50%", dx: "16px", dur: "13s", delay: "6s", size: 1.5 },
  { left: "80%", top: "66%", dx: "-8px", dur: "8.5s", delay: "3.3s", size: 2.5 },
  { left: "61%", top: "80%", dx: "12px", dur: "10.5s", delay: "5.1s", size: 1.5 },
  { left: "72%", top: "86%", dx: "-16px", dur: "12.5s", delay: "7.4s", size: 2 },
];

function Poster({
  mascot,
  title,
  sub,
  className,
  rotate,
  flicker = false,
}: {
  mascot: keyof typeof MASCOTS;
  title: string;
  sub: string;
  className: string;
  rotate: number;
  flicker?: boolean;
}) {
  const { Component } = MASCOTS[mascot];
  return (
    <div
      className={`absolute ${className} ${flicker ? "light-flicker" : ""}`}
      style={{ transform: `rotate(${rotate}deg)` }}
    >
      {/* tape */}
      <span className="absolute -top-2 left-1/2 z-10 h-4 w-12 -translate-x-1/2 rotate-[-4deg] bg-amber-200/70 dark:bg-amber-100/15" />
      <div
        className="relative overflow-hidden border border-stone-300/70 bg-[#fffaf0] p-2 shadow-[0_10px_24px_rgba(120,80,40,0.18)] dark:border-white/10 dark:bg-[#1a1220] dark:shadow-[0_12px_30px_rgba(0,0,0,0.6)]"
        style={{ clipPath: "polygon(0 0, 100% 0, 100% 86%, 88% 100%, 0 100%)" }}
      >
        <div className="relative aspect-[4/5] w-full overflow-hidden bg-gradient-to-b from-[#fde9d2] to-[#f3d9c4] dark:from-[#2a1a30] dark:to-[#120b16]">
          <div className="absolute inset-x-[-6%] bottom-[-8%] top-[8%] opacity-90 [filter:sepia(0.25)_saturate(0.9)] dark:opacity-70 dark:[filter:sepia(0.6)_saturate(0.6)_brightness(0.75)]">
            <Component className="h-full w-full" />
          </div>
        </div>
        <p className="mt-1.5 text-center font-pixel text-[15px] leading-none tracking-widest text-orange-700/80 dark:text-orange-200/60">{title}</p>
        <p className="mt-0.5 text-center font-mono text-[7px] uppercase tracking-[0.2em] text-stone-500/70 dark:text-white/25">{sub}</p>
        {/* grime */}
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,transparent_55%,rgba(120,80,40,0.12))] dark:bg-[radial-gradient(circle_at_30%_20%,transparent_40%,rgba(0,0,0,0.45))]" />
      </div>
    </div>
  );
}

export function HauntedStage() {
  const Walker = MASCOTS.static.Component;
  const Walker2 = MASCOTS.inky.Component;

  return (
    <div className="absolute inset-0 z-0 overflow-hidden bg-[#f7efe4] dark:bg-[#07040b] pointer-events-none transition-colors duration-300 select-none" aria-hidden="true">
      {/* back wall: tall panels with faint seams */}
      <div className="absolute inset-0 opacity-[0.55] bg-[repeating-linear-gradient(90deg,rgba(120,80,40,0.06)_0px,rgba(120,80,40,0.06)_1px,transparent_1px,transparent_120px)] dark:bg-[repeating-linear-gradient(90deg,rgba(255,255,255,0.018)_0px,rgba(255,255,255,0.018)_1px,transparent_1px,transparent_120px)]" />
      {/* dado rail + lower wall */}
      <div className="absolute inset-x-0 top-[64%] h-[2px] bg-gradient-to-r from-transparent via-orange-300/40 dark:via-violet-300/10 to-transparent" />
      <div className="absolute inset-x-0 top-[64%] bottom-[18%] bg-gradient-to-b from-orange-200/30 dark:from-violet-950/25 to-transparent" />

      {/* floor with perspective lines */}
      <div className="absolute inset-x-0 bottom-0 h-[18%] bg-gradient-to-b from-[#ecdcc8] to-[#e2cdb4] dark:from-[#0d0814] dark:to-[#050308]" />
      <div
        className="absolute inset-x-[-20%] bottom-0 h-[18%] opacity-25 dark:opacity-40"
        style={{
          background:
            "repeating-linear-gradient(90deg, rgba(167,139,250,0.12) 0px, rgba(167,139,250,0.12) 1px, transparent 1px, transparent 90px)",
          transform: "perspective(300px) rotateX(55deg)",
          transformOrigin: "bottom",
        }}
      />
      <div className="absolute inset-x-0 bottom-[18%] h-px bg-stone-400/30 dark:bg-white/[0.05]" />

      {/* ambient colour: violet from the left, warm stage light from the right */}
      <div className="absolute -left-40 top-1/4 h-[520px] w-[520px] rounded-full bg-violet-300/30 dark:bg-violet-700/20 blur-[150px]" />
      <div className="absolute right-[8%] top-[18%] h-[460px] w-[460px] rounded-full bg-amber-300/40 dark:bg-orange-600/[0.12] blur-[140px] light-flicker" />

      {/* NIGHT SHIFT neon sign on the back wall */}
      <div className="absolute left-[52%] top-[13%] hidden xl:block -translate-x-1/2">
        <div className="rounded-xl border border-orange-300/60 bg-white/60 px-6 py-3 shadow-[0_8px_30px_rgba(234,88,12,0.12)] dark:border-violet-400/20 dark:bg-black/30 dark:shadow-[0_0_40px_rgba(168,85,247,0.15)]">
          <p className="font-pixel text-4xl xl:text-5xl tracking-[0.25em] text-orange-600 dark:hidden">DAY SHIFT</p>
          <p className="mt-1 text-center font-pixel text-base tracking-[0.5em] text-violet-500/80 dark:hidden">OPEN 9 TO 5</p>
          <p className="neon-flicker hidden font-pixel text-4xl xl:text-5xl tracking-[0.25em] text-orange-200 dark:block">NIGHT SHIFT</p>
          <p className="mt-1 hidden text-center font-pixel text-base tracking-[0.5em] text-violet-300/70 light-flicker dark:block">OPEN TILL 6 AM</p>
        </div>
        {/* hanging wires */}
        <span className="absolute -top-[13vh] left-6 h-[13vh] w-px bg-stone-400/40 dark:bg-white/10" />
        <span className="absolute -top-[13vh] right-6 h-[13vh] w-px bg-stone-400/40 dark:bg-white/10" />
      </div>

      {/* torn crew posters */}
      <div className="hidden xl:block">
        <Poster mascot="nox" title="STAY AWAKE" sub="the crew is watching" className="left-[51%] top-[40%] w-[132px]" rotate={-6} />
        <Poster mascot="croak" title="NO RUNNING" sub="by order of mgmt" className="left-[61%] top-[47%] w-[118px]" rotate={5} flicker />
      </div>

      {/* ceiling lamp + light cone over the lanyard */}
      <div className="light-flicker absolute right-[6%] sm:right-[12%] lg:right-[14%] top-0 h-full w-[260px] sm:w-[380px] lg:w-[440px] translate-x-1/4">
        <div className="absolute left-1/2 top-0 h-3 w-24 -translate-x-1/2 rounded-b-full bg-zinc-700 shadow-[0_6px_30px_rgba(251,146,60,0.45)] dark:bg-zinc-800 dark:shadow-[0_6px_30px_rgba(251,146,60,0.7)]" />
        <div
          className="absolute left-1/2 top-2 h-[92%] w-full -translate-x-1/2 opacity-60 dark:opacity-100"
          style={{
            clipPath: "polygon(44% 0, 56% 0, 100% 100%, 0 100%)",
            background: "linear-gradient(to bottom, rgba(253,186,116,0.20), rgba(251,146,60,0.07) 55%, transparent 92%)",
          }}
        />
        <div className="absolute bottom-[10%] left-1/2 h-16 w-[80%] -translate-x-1/2 rounded-[50%] bg-orange-400/10 blur-xl" />
      </div>

      {/* old arcade cabinet in the far corner, with something hiding behind it */}
      <div className="absolute bottom-[14%] right-[1.5%] hidden xl:block w-[140px]">
        <div className="absolute -left-8 top-[30%] hidden gap-3 eye-flicker dark:flex">
          <span className="h-2 w-3.5 rounded-full bg-red-500 shadow-[0_0_14px_4px_rgba(239,68,68,0.55)]" />
          <span className="h-2 w-3.5 rounded-full bg-red-500 shadow-[0_0_14px_4px_rgba(239,68,68,0.55)]" />
        </div>
        <div className="relative h-[260px] xl:h-[300px] rounded-t-2xl border border-stone-300 bg-gradient-to-b from-[#7c5cc4] to-[#4c3a86] shadow-[-16px_0_40px_rgba(76,58,134,0.25)] dark:border-white/5 dark:from-[#1b1424] dark:to-[#0b0710] dark:shadow-[-20px_0_60px_rgba(0,0,0,0.7)]">
          <div className="mx-3 mt-3 rounded bg-amber-300 py-1 text-center font-pixel text-sm tracking-widest text-violet-900 dark:bg-violet-500/20 dark:text-violet-200/70 light-flicker">BYTE RUN</div>
          <div className="mx-3 mt-3 h-[34%] overflow-hidden rounded-md border border-black bg-[#05140f]">
            <div className="h-full w-full bg-[repeating-linear-gradient(to_bottom,rgba(52,211,153,0.15)_0px,rgba(52,211,153,0.15)_1px,transparent_1px,transparent_3px)] light-flicker" />
          </div>
          <div className="mx-3 mt-3 flex items-center gap-2">
            <span className="h-3 w-3 rounded-full bg-red-500/60" />
            <span className="h-3 w-3 rounded-full bg-orange-400/60" />
            <span className="ml-auto h-6 w-1.5 rounded bg-zinc-600" />
          </div>
          <div className="absolute inset-x-3 bottom-4 h-8 rounded bg-black/40" />
        </div>
      </div>

      {/* a crew silhouette wandering past in the back, now and then */}
      <div className="crew-walk absolute bottom-[17%] left-0 hidden dark:md:block w-[120px] opacity-0">
        <div className="crew-bob relative [filter:brightness(0.08)_saturate(0)]">
          <Walker className="h-auto w-full" />
        </div>
        <div className="absolute left-[31%] top-[39%] flex gap-[22px]">
          <span className="h-1.5 w-2 rounded-sm bg-cyan-300 shadow-[0_0_10px_3px_rgba(103,232,249,0.6)]" />
          <span className="h-1.5 w-2 rounded-sm bg-cyan-300 shadow-[0_0_10px_3px_rgba(103,232,249,0.6)]" />
        </div>
      </div>
      <div className="crew-walk crew-walk-late absolute bottom-[16%] left-0 hidden dark:md:block w-[130px] opacity-0">
        <div className="crew-bob relative [filter:brightness(0.08)_saturate(0)]">
          <Walker2 className="h-auto w-full" />
        </div>
        <div className="absolute left-[29%] top-[50%] flex gap-[30px]">
          <span className="h-2 w-2 rounded-full bg-cyan-200 shadow-[0_0_10px_3px_rgba(165,243,252,0.6)]" />
          <span className="h-2 w-2 rounded-full bg-cyan-200 shadow-[0_0_10px_3px_rgba(165,243,252,0.6)]" />
        </div>
      </div>

      {/* floor fog */}
      <div className="fog-drift absolute bottom-[-4%] left-[-30%] h-[26%] w-[160%] opacity-30 dark:opacity-60 bg-[radial-gradient(ellipse_at_20%_60%,rgba(196,181,253,0.10),transparent_55%),radial-gradient(ellipse_at_60%_70%,rgba(253,186,116,0.07),transparent_50%),radial-gradient(ellipse_at_90%_55%,rgba(196,181,253,0.08),transparent_50%)] blur-xl" />

      {/* dust in the beam */}
      {motes.map((m, i) => (
        <span
          key={i}
          className="dust-mote absolute rounded-full bg-orange-400/50 dark:bg-orange-100/70"
          style={
            {
              left: m.left,
              top: m.top,
              width: m.size,
              height: m.size,
              "--dx": m.dx,
              "--dur": m.dur,
              "--delay": m.delay,
            } as React.CSSProperties
          }
        />
      ))}

      {/* bottom fade into the next section */}
      <div className="absolute inset-x-0 bottom-0 h-48 bg-gradient-to-t from-slate-50 via-slate-50/70 to-transparent dark:from-[#09060f] dark:via-[#09060f]/70" />
    </div>
  );
}

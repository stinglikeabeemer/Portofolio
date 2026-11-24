"use client";

import React from "react";
import { MASCOTS } from "@/components/Mascots";

/**
 * Original "night shift" set dressing for the empty side gutters of each section.
 * Everything is decorative (aria-hidden, pointer-events: none) and only shows on
 * very wide screens where the gutters are actually empty.
 */

const GUTTER = "pointer-events-none select-none absolute hidden min-[1500px]:block w-[clamp(120px,calc((100vw-1280px)/2-36px),230px)]";

/* ---------- server rack with blinking LEDs ---------- */
function ServerRack({ label, className = "" }: { label: string; className?: string }) {
  const units = Array.from({ length: 11 });
  return (
    <div className={`${className}`}>
      <div className="rounded-t-lg border border-white/[0.06] bg-gradient-to-b from-[#17111f] to-[#0c0812] p-2.5 shadow-[0_30px_60px_rgba(0,0,0,0.6)]">
        <p className="mb-2 text-center font-pixel text-sm tracking-[0.3em] text-violet-300/40">{label}</p>
        <div className="space-y-1.5">
          {units.map((_, i) => (
            <div key={i} className="flex h-5 items-center gap-1.5 rounded-sm border border-black/60 bg-[#0a0710] px-1.5">
              <span
                className="led-blink h-1.5 w-1.5 rounded-full"
                style={{
                  background: i % 4 === 1 ? "#fb923c" : i % 5 === 3 ? "#f87171" : "#4ade80",
                  animationDelay: `${(i * 0.37) % 2.3}s`,
                  animationDuration: `${0.6 + ((i * 0.53) % 1.6)}s`,
                }}
              />
              <span className="h-1.5 w-1.5 rounded-full bg-zinc-700" />
              <span className="ml-1 h-px flex-1 bg-white/5" />
              <span className="h-2.5 w-6 rounded-[2px] bg-[repeating-linear-gradient(90deg,rgba(255,255,255,0.08)_0px,rgba(255,255,255,0.08)_1px,transparent_1px,transparent_3px)]" />
            </div>
          ))}
        </div>
      </div>
      {/* cable bundle falling to the floor */}
      <div className="mx-auto flex h-16 w-1/2 justify-between">
        {["#7c3aed", "#ea580c", "#52525b", "#0891b2"].map((c) => (
          <span key={c} className="w-[3px] rounded-b-full opacity-50" style={{ background: c }} />
        ))}
      </div>
    </div>
  );
}

/* ---------- corkboard with dev notes ---------- */
const NOTES = [
  { text: "fix N+1 query", color: "#fde68a", rot: -5 },
  { text: "RLS ✓", color: "#bbf7d0", rot: 4 },
  { text: "deploy on friday?? NO", color: "#fecaca", rot: -2 },
  { text: "coffee #4", color: "#ddd6fe", rot: 6 },
];

function Corkboard({ className = "" }: { className?: string }) {
  const Polaroid = MASCOTS.nox.Component;
  return (
    <div className={`${className}`}>
      <div className="relative rounded-md border-[6px] border-[#3b2a1c] bg-[#6b4a2f] p-3 shadow-[0_25px_50px_rgba(0,0,0,0.65)] [background-image:radial-gradient(rgba(0,0,0,0.25)_1px,transparent_1px)] [background-size:6px_6px]">
        <div className="absolute inset-0 bg-black/35" />
        <div className="relative grid grid-cols-2 gap-2.5">
          {NOTES.map((n) => (
            <div
              key={n.text}
              className="relative px-1.5 pb-2 pt-3 shadow-md"
              style={{ background: n.color, transform: `rotate(${n.rot}deg)`, filter: "brightness(0.55) saturate(0.8)" }}
            >
              <span className="absolute left-1/2 top-1 h-2 w-2 -translate-x-1/2 rounded-full bg-red-600 shadow" />
              <p className="font-pixel text-[13px] leading-tight text-zinc-900">{n.text}</p>
            </div>
          ))}
        </div>
        {/* polaroid of a crew member + red string */}
        <div className="relative mx-auto mt-3 w-[70%] rotate-[3deg] bg-zinc-200 p-1.5 pb-4 [filter:brightness(0.55)]">
          <div className="aspect-square overflow-hidden bg-zinc-800">
            <Polaroid className="h-full w-full" />
          </div>
          <p className="mt-1 text-center font-pixel text-[11px] leading-none text-zinc-700">WHO MOVED HIM?</p>
        </div>
        <svg className="absolute inset-0 h-full w-full" preserveAspectRatio="none" viewBox="0 0 100 100" aria-hidden="true">
          <path d="M25 18 L70 62 L78 20" fill="none" stroke="#dc2626" strokeWidth="0.8" opacity="0.6" vectorEffect="non-scaling-stroke" />
        </svg>
      </div>
    </div>
  );
}

/* ---------- arcade cabinet ---------- */
function Arcade({ title, screen, className = "", blink = false }: { title: string; screen: string; className?: string; blink?: boolean }) {
  return (
    <div className={`${className}`}>
      <div className="relative rounded-t-2xl border border-white/[0.06] bg-gradient-to-b from-[#1d1527] to-[#0b0710] px-3 pb-6 pt-3 shadow-[0_30px_60px_rgba(0,0,0,0.6)]">
        <div className="light-flicker rounded bg-gradient-to-r from-orange-600/40 to-violet-600/40 py-1 text-center font-pixel text-base tracking-widest text-orange-100/80">
          {title}
        </div>
        <div className="mt-3 aspect-[4/3] overflow-hidden rounded-md border-2 border-black bg-[#05090c]">
          <div className={`flex h-full flex-col items-center justify-center bg-[repeating-linear-gradient(to_bottom,rgba(103,232,249,0.08)_0px,rgba(103,232,249,0.08)_1px,transparent_1px,transparent_3px)]`}>
            <p className={`font-pixel text-sm tracking-widest text-cyan-200/70 ${blink ? "led-blink" : ""}`} style={{ animationDuration: "1.2s" }}>
              {screen}
            </p>
          </div>
        </div>
        <div className="mt-3 flex items-center gap-2 px-1">
          <span className="h-5 w-1.5 rounded-full bg-zinc-500" />
          <span className="ml-auto h-3 w-3 rounded-full bg-red-500/70" />
          <span className="h-3 w-3 rounded-full bg-orange-400/70" />
          <span className="h-3 w-3 rounded-full bg-violet-400/70" />
        </div>
        <div className="mx-auto mt-4 h-5 w-10 rounded-sm border border-white/10 bg-black/60">
          <div className="led-blink mx-auto mt-1.5 h-1 w-4 rounded bg-orange-400/80" style={{ animationDuration: "1.6s" }} />
        </div>
      </div>
    </div>
  );
}

/* ---------- trophy shelf ---------- */
function TrophyShelf({ className = "" }: { className?: string }) {
  const cups = [
    { h: 46, c: "#fbbf24" },
    { h: 60, c: "#d4d4d8" },
    { h: 40, c: "#fb923c" },
  ];
  return (
    <div className={className}>
      {[0, 1].map((row) => (
        <div key={row} className="mb-6">
          <div className="flex items-end justify-around px-2">
            {cups.map((cup, i) => (
              <svg key={i} width="34" height={cup.h} viewBox={`0 0 34 ${cup.h}`} className="opacity-60" aria-hidden="true">
                <path d={`M5 2 H29 Q29 ${cup.h * 0.45} 17 ${cup.h * 0.55} Q5 ${cup.h * 0.45} 5 2 Z`} fill={cup.c} />
                <path d={`M5 6 Q-2 8 5 ${cup.h * 0.3}`} fill="none" stroke={cup.c} strokeWidth="2" />
                <path d={`M29 6 Q36 8 29 ${cup.h * 0.3}`} fill="none" stroke={cup.c} strokeWidth="2" />
                <rect x="15" y={cup.h * 0.55} width="4" height={cup.h * 0.25} fill={cup.c} />
                <rect x="8" y={cup.h * 0.8} width="18" height={cup.h * 0.2 - 1} rx="1" fill="#3f3f46" />
              </svg>
            ))}
          </div>
          <div className="h-2 rounded-sm bg-gradient-to-b from-[#4a3424] to-[#2a1c12] shadow-[0_8px_16px_rgba(0,0,0,0.6)]" />
        </div>
      ))}
      <p className="text-center font-pixel text-sm tracking-[0.3em] text-orange-200/40">HALL OF FAME</p>
    </div>
  );
}

/* ---------- payphone + neon ---------- */
function Payphone({ className = "" }: { className?: string }) {
  return (
    <div className={className}>
      <p className="neon-flicker mb-4 text-center font-pixel text-3xl tracking-[0.2em] text-orange-200">CALL ME</p>
      <div className="mx-auto w-[78%] rounded-lg border border-white/[0.06] bg-gradient-to-b from-[#2a1d33] to-[#120b18] p-3 shadow-[0_30px_60px_rgba(0,0,0,0.6)]">
        <div className="rounded bg-black/50 py-1 text-center font-pixel text-xs tracking-widest text-violet-200/60">PHONE</div>
        <div className="mt-3 flex gap-2">
          {/* handset */}
          <div className="h-24 w-5 rounded-full border border-black bg-gradient-to-r from-zinc-700 to-zinc-800" />
          <div className="grid flex-1 grid-cols-3 gap-1">
            {Array.from({ length: 12 }).map((_, i) => (
              <span key={i} className="aspect-square rounded-sm bg-zinc-700/80" />
            ))}
          </div>
        </div>
        <div className="mt-3 h-2 rounded bg-black/60" />
      </div>
      {/* coiled cord */}
      <svg className="mx-auto -mt-1 block h-14 w-10" viewBox="0 0 40 56" aria-hidden="true">
        <path d="M8 0 C 30 6, 0 12, 22 18 S 4 30, 26 36 S 8 48, 20 56" fill="none" stroke="#3f3f46" strokeWidth="3" />
      </svg>
    </div>
  );
}

/* ---------- hanging bulb ---------- */
function Bulb({ className = "", cord = 120 }: { className?: string; cord?: number }) {
  return (
    <div className={`${className} flex flex-col items-center`}>
      <span className="w-px bg-white/15" style={{ height: cord }} />
      <span className="light-flicker h-4 w-4 rounded-full bg-orange-200 shadow-[0_0_30px_10px_rgba(251,146,60,0.35)]" />
    </div>
  );
}

export function SectionDecor({ variant }: { variant: "about" | "projects" | "experience" | "contact" }) {
  return (
    <div className="pointer-events-none absolute inset-0 z-0 overflow-hidden" aria-hidden="true">
      {variant === "about" && (
        <>
          <Corkboard className={`${GUTTER} left-[1.2%] top-[22%]`} />
          <ServerRack label="RACK A-01" className={`${GUTTER} right-[1.2%] top-[30%]`} />
          <Bulb className="absolute hidden min-[1500px]:flex left-[6%] top-0" cord={90} />
        </>
      )}
      {variant === "projects" && (
        <>
          <ServerRack label="RACK B-02" className={`${GUTTER} left-[1.2%] top-[14%]`} />
          <Arcade title="DEPLOY!" screen="PRESS START" className={`${GUTTER} right-[1.2%] top-[24%]`} blink />
          <ServerRack label="RACK B-03" className={`${GUTTER} left-[1.2%] top-[62%]`} />
          <Bulb className="absolute hidden min-[1500px]:flex right-[7%] top-0" cord={140} />
        </>
      )}
      {variant === "experience" && (
        <>
          <Arcade title="BYTE RUN" screen="INSERT COIN" className={`${GUTTER} left-[1.2%] top-[16%]`} blink />
          <Arcade title="NULL PTR" screen="GAME OVER" className={`${GUTTER} right-[1.2%] top-[10%]`} />
          <TrophyShelf className={`${GUTTER} right-[1.2%] top-[64%]`} />
          <Bulb className="absolute hidden min-[1500px]:flex left-[8%] top-0" cord={70} />
        </>
      )}
      {variant === "contact" && (
        <>
          <Payphone className={`${GUTTER} right-[1.2%] top-[18%]`} />
          <ServerRack label="RACK Z-99" className={`${GUTTER} left-[1.2%] top-[12%]`} />
        </>
      )}
    </div>
  );
}

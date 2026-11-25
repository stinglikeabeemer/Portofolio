"use client";

/**
 * RAX-01: an original giant member of the night crew. A hulking robot whose
 * torso is a server rack. Its eyes power on when it scrolls into view and then
 * follow the cursor; the rack LEDs blink and the head twitches now and then.
 */

import React, { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";

const EYES = [
  { cx: 128, cy: 84 },
  { cx: 172, cy: 84 },
];

export function GiantRax({ className = "" }: { className?: string }) {
  const reduce = useReducedMotion();
  const wrapRef = useRef<HTMLDivElement>(null);
  const svgRef = useRef<SVGSVGElement>(null);
  const pupilRefs = useRef<(SVGCircleElement | null)[]>([]);
  const [lit, setLit] = useState(false);

  // power the eyes on once it has been seen
  useEffect(() => {
    const el = wrapRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setTimeout(() => setLit(true), reduce ? 0 : 700);
          io.disconnect();
        }
      },
      { threshold: 0.35 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [reduce]);

  // pupils follow the cursor
  useEffect(() => {
    if (reduce) return;
    let raf = 0;
    const onMove = (e: PointerEvent) => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const svg = svgRef.current;
        if (!svg) return;
        const r = svg.getBoundingClientRect();
        const scale = r.width / 300;
        EYES.forEach((eye, i) => {
          const ex = r.left + eye.cx * scale;
          const ey = r.top + eye.cy * scale;
          const a = Math.atan2(e.clientY - ey, e.clientX - ex);
          const d = Math.min(1, Math.hypot(e.clientX - ex, e.clientY - ey) / 300);
          const p = pupilRefs.current[i];
          if (p) {
            p.setAttribute("cx", String(eye.cx + Math.cos(a) * 5 * d));
            p.setAttribute("cy", String(eye.cy + Math.sin(a) * 5 * d));
          }
        });
      });
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => {
      window.removeEventListener("pointermove", onMove);
      cancelAnimationFrame(raf);
    };
  }, [reduce]);

  const iris = lit ? "#fb923c" : "#4a1d06";
  const leds = Array.from({ length: 7 });

  return (
    <motion.div
      ref={wrapRef}
      className={`relative select-none ${className}`}
      initial={reduce ? false : { opacity: 0, y: 60 }}
      whileInView={reduce ? undefined : { opacity: 1, y: [60, 22, 22, 0] }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 1.1, times: [0, 0.3, 0.6, 1], ease: "linear" }}
      aria-hidden="true"
    >
      {/* speech tag */}
      <span
        className={`absolute -top-9 left-1/2 -translate-x-1/2 whitespace-nowrap z-10 rounded border border-orange-400/40 bg-black/80 px-2.5 py-1 font-pixel text-base tracking-widest text-orange-300 transition-opacity duration-700 ${
          lit ? "opacity-100" : "opacity-0"
        }`}
      >
        I KEEP THE SERVERS UP
      </span>
      {/* glow behind the head */}
      <div
        className="absolute left-1/2 top-[8%] h-[30%] w-[45%] -translate-x-1/2 rounded-full bg-orange-500/25 blur-3xl transition-opacity duration-700"
        style={{ opacity: lit ? 1 : 0 }}
      />

      <svg ref={svgRef} viewBox="0 0 300 380" className="relative h-auto w-full">
        <defs>
          <linearGradient id="raxMetal" x1="0" x2="1">
            <stop offset="0%" stopColor="#1c1524" />
            <stop offset="50%" stopColor="#2e2439" />
            <stop offset="100%" stopColor="#17111e" />
          </linearGradient>
          <linearGradient id="raxHead" x1="0" x2="0" y1="0" y2="1">
            <stop offset="0%" stopColor="#3a2e47" />
            <stop offset="100%" stopColor="#211a2b" />
          </linearGradient>
          <filter id="raxGrime" x="-5%" y="-5%" width="110%" height="110%" colorInterpolationFilters="sRGB">
            <feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="3" seed="11" result="noise" />
            <feColorMatrix in="noise" type="matrix" values="0 0 0 0 0.04  0 0 0 0 0.02  0 0 0 0 0.02  0 0 0 2.2 -1.0" result="stain" />
            <feComposite in="stain" in2="SourceAlpha" operator="in" result="stainIn" />
            <feMerge>
              <feMergeNode in="SourceGraphic" />
              <feMergeNode in="stainIn" />
            </feMerge>
          </filter>
        </defs>

        {/* floor shadow */}
        <ellipse cx="150" cy="368" rx="120" ry="10" fill="#000" opacity="0.6" />

        <g filter="url(#raxGrime)">
          {/* legs */}
          <rect x="96" y="300" width="36" height="58" rx="8" fill="#1a1421" stroke="#0b0710" strokeWidth="3" />
          <rect x="168" y="300" width="36" height="58" rx="8" fill="#1a1421" stroke="#0b0710" strokeWidth="3" />
          <rect x="86" y="348" width="56" height="16" rx="5" fill="#2a2133" stroke="#0b0710" strokeWidth="3" />
          <rect x="158" y="348" width="56" height="16" rx="5" fill="#2a2133" stroke="#0b0710" strokeWidth="3" />
          <circle cx="114" cy="320" r="5" fill="#71717a" />
          <circle cx="186" cy="320" r="5" fill="#71717a" />

          {/* arms: cable-wrapped pistons ending in clamps */}
          <path d="M60 170 C 34 210, 34 250, 46 292" fill="none" stroke="#0b0710" strokeWidth="26" strokeLinecap="round" />
          <path d="M60 170 C 34 210, 34 250, 46 292" fill="none" stroke="#2a2133" strokeWidth="20" strokeLinecap="round" />
          <path d="M240 170 C 266 210, 266 250, 254 292" fill="none" stroke="#0b0710" strokeWidth="26" strokeLinecap="round" />
          <path d="M240 170 C 266 210, 266 250, 254 292" fill="none" stroke="#2a2133" strokeWidth="20" strokeLinecap="round" />
          <path d="M52 176 C 30 214, 32 252, 42 288" fill="none" stroke="#ea580c" strokeWidth="2.5" strokeDasharray="6 8" opacity="0.6" />
          <path d="M248 176 C 270 214, 268 252, 258 288" fill="none" stroke="#7c3aed" strokeWidth="2.5" strokeDasharray="6 8" opacity="0.6" />
          <path d="M34 292 h24 l-4 18 h-16 z" fill="#3f3f46" stroke="#0b0710" strokeWidth="2.5" />
          <path d="M242 292 h24 l-4 18 h-16 z" fill="#3f3f46" stroke="#0b0710" strokeWidth="2.5" />

          {/* shoulders */}
          <circle cx="62" cy="166" r="20" fill="#2a2133" stroke="#0b0710" strokeWidth="3" />
          <circle cx="238" cy="166" r="20" fill="#2a2133" stroke="#0b0710" strokeWidth="3" />
          <circle cx="62" cy="166" r="6" fill="#71717a" />
          <circle cx="238" cy="166" r="6" fill="#71717a" />

          {/* torso = server rack */}
          <rect x="70" y="140" width="160" height="168" rx="14" fill="url(#raxMetal)" stroke="#0b0710" strokeWidth="3" />
          <rect x="84" y="152" width="132" height="124" rx="6" fill="#0a0710" />
          {leds.map((_, i) => (
            <g key={i}>
              <rect x="90" y={158 + i * 16} width="120" height="12" rx="2" fill="#15101c" stroke="#000" strokeWidth="1" />
              <circle
                cx="98"
                cy={164 + i * 16}
                r="2.6"
                fill={i % 3 === 1 ? "#fb923c" : i % 4 === 3 ? "#f87171" : "#4ade80"}
                className={lit ? "led-blink" : undefined}
                style={{ animationDelay: `${(i * 0.41) % 1.9}s`, animationDuration: `${0.55 + ((i * 0.47) % 1.4)}s`, opacity: lit ? 1 : 0.2 }}
              />
              <circle cx="107" cy={164 + i * 16} r="2.2" fill="#3f3f46" />
              {[0, 1, 2, 3, 4, 5].map((k) => (
                <rect key={k} x={168 + k * 6} y={160 + i * 16} width="3" height="8" fill="#ffffff" opacity="0.07" />
              ))}
            </g>
          ))}
          {/* chest plate */}
          <rect x="112" y="282" width="76" height="18" rx="4" fill="#1a1421" stroke="#3f3450" />
          <text x="150" y="295" textAnchor="middle" fill="#fdba74" fontFamily="ui-monospace, Menlo, Consolas, monospace" fontSize="11" fontWeight="700" letterSpacing="2">
            RAX-01
          </text>
          {[78, 222].map((x) => [148, 300].map((y) => <circle key={`${x}-${y}`} cx={x} cy={y} r="2.4" fill="#a1a1aa" />))}

          {/* neck */}
          {[118, 126, 134].map((y) => (
            <rect key={y} x="132" y={y} width="36" height="7" rx="2" fill="#3f3450" stroke="#0b0710" />
          ))}
        </g>

        {/* head (twitches) */}
        <motion.g
          style={{ transformOrigin: "150px 128px", transformBox: "view-box" }}
          animate={
            reduce
              ? undefined
              : { rotate: [0, 0, -9, -9, 6, 6, 0, 0], transition: { duration: 7, times: [0, 0.35, 0.36, 0.55, 0.56, 0.8, 0.81, 1], repeat: Infinity, ease: "linear", delay: 2 } }
          }
        >
          <g filter="url(#raxGrime)">
            {/* antenna */}
            <line x1="150" y1="40" x2="150" y2="16" stroke="#52525b" strokeWidth="4" />
            <circle cx="150" cy="13" r="6.5" fill={lit ? "#fb923c" : "#7c2d12"} className={lit ? "light-flicker" : undefined} />
            {/* skull */}
            <rect x="92" y="38" width="116" height="90" rx="18" fill="url(#raxHead)" stroke="#0b0710" strokeWidth="3" />
            {/* heavy brow */}
            <path d="M100 60 L146 70 L146 62 L104 52 Z" fill="#120c18" />
            <path d="M200 60 L154 70 L154 62 L196 52 Z" fill="#120c18" />
            {/* eye sockets */}
            {EYES.map((e) => (
              <circle key={e.cx} cx={e.cx} cy={e.cy} r="17" fill="#050307" stroke="#3f3450" strokeWidth="2" />
            ))}
            {/* mouth grille */}
            {[0, 1, 2, 3, 4, 5, 6].map((i) => (
              <rect key={i} x={120 + i * 9} y="106" width="5" height="12" rx="1.5" fill="#050307" />
            ))}
            <circle cx="100" cy="46" r="2.4" fill="#a1a1aa" />
            <circle cx="200" cy="46" r="2.4" fill="#a1a1aa" />
            <path d="M188 40 L182 52 L190 58" fill="none" stroke="#0a0a0a" strokeWidth="1.6" />
          </g>
          {/* glowing irises + cursor-following pupils (outside the grime filter so they stay bright) */}
          <g style={{ filter: lit ? "drop-shadow(0 0 7px #f97316)" : undefined }} className={lit ? "eye-flicker" : undefined}>
            {EYES.map((e) => (
              <circle key={e.cx} cx={e.cx} cy={e.cy} r="10.5" fill={iris} />
            ))}
          </g>
          {EYES.map((e, i) => (
            <circle
              key={e.cx}
              ref={(el) => {
                pupilRefs.current[i] = el;
              }}
              cx={e.cx}
              cy={e.cy}
              r="4.5"
              fill="#000"
            />
          ))}
        </motion.g>
      </svg>
    </motion.div>
  );
}

"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { MASCOTS, MascotId } from "@/components/Mascots";

const MASK_ORDER: MascotId[] = ["nox", "static", "inky", "croak"];

/**
 * A hanging ID-card lanyard driven by a small Verlet rope simulation.
 * The strap drops in from above on mount, sways, and the card can be grabbed,
 * dragged and flung. Rendering is done by writing to the DOM directly each frame
 * (SVG path + card transform), so React never re-renders during the animation.
 *
 * The badge photo wears a mask: it cycles through the night-crew mascots, and
 * hovering (or pressing, on touch) cuts a circular hole that reveals the real face.
 */

type Pt = { x: number; y: number; px: number; py: number };

const SEGMENTS = 14;
const GRAVITY = 0.55;
const DAMPING = 0.985;
const ITERATIONS = 24;

export function Lanyard({
  photo,
  name,
  role,
  className = "",
}: {
  photo: string;
  name: string;
  role: string;
  className?: string;
}) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const strapRef = useRef<SVGPathElement>(null);
  const strapEdgeRef = useRef<SVGPathElement>(null);
  const textPathRef = useRef<SVGPathElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  const glareRef = useRef<HTMLDivElement>(null);
  const revealRef = useRef<HTMLDivElement>(null);
  const [maskIdx, setMaskIdx] = useState(0);

  // swap to the next mascot mask every few seconds
  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const t = setInterval(() => setMaskIdx((i) => (i + 1) % MASK_ORDER.length), reduce ? 6000 : 3200);
    return () => clearInterval(t);
  }, []);

  const showFace = (e: React.PointerEvent<HTMLDivElement>) => {
    const el = revealRef.current;
    if (!el) return;
    // offsetX/Y are in the photo's own (rotated) coordinate space
    const { offsetX, offsetY } = e.nativeEvent;
    el.style.clipPath = `circle(42% at ${offsetX}px ${offsetY}px)`;
  };
  const hideFace = (e: React.PointerEvent<HTMLDivElement>) => {
    const el = revealRef.current;
    if (!el) return;
    const { offsetX, offsetY } = e.nativeEvent;
    el.style.clipPath = `circle(0% at ${offsetX}px ${offsetY}px)`;
  };

  const mask = MASCOTS[MASK_ORDER[maskIdx]];
  const MaskComponent = mask.Component;

  useEffect(() => {
    const wrap = wrapRef.current;
    const card = cardRef.current;
    if (!wrap || !card) return;

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let width = wrap.clientWidth;
    let height = wrap.clientHeight;
    let anchorX = width / 2;
    const anchorY = -6;
    let ropeLen = Math.min(height * 0.5, 320);
    let segLen = ropeLen / SEGMENTS;

    // Start folded above the anchor so the strap "falls" into frame (skipped for reduced motion)
    const pts: Pt[] = Array.from({ length: SEGMENTS + 1 }, (_, i) => {
      const x = anchorX + (reduceMotion ? 0 : i * 1.5);
      const y = reduceMotion ? anchorY + i * segLen : anchorY - i * segLen * 0.55;
      return { x, y, px: x, py: y };
    });

    let dragging = false;
    let pointer = { x: 0, y: 0 };
    let angle = 0;
    let raf = 0;
    let visible = true;

    const measure = () => {
      width = wrap.clientWidth;
      height = wrap.clientHeight;
      anchorX = width / 2;
      ropeLen = Math.min(height * 0.5, 320);
      segLen = ropeLen / SEGMENTS;
    };

    const step = () => {
      const last = pts.length - 1;

      // Integrate (anchor point 0 stays pinned)
      for (let i = 1; i < pts.length; i++) {
        const p = pts[i];
        if (dragging && i === last) continue;
        const vx = (p.x - p.px) * DAMPING;
        const vy = (p.y - p.py) * DAMPING;
        p.px = p.x;
        p.py = p.y;
        // the card end is heavier, which keeps the strap taut
        p.x += vx;
        p.y += vy + GRAVITY * (i === last ? 2.2 : 1);
      }

      if (dragging) {
        const p = pts[last];
        // keep the grab point within reach of the strap
        const dx = pointer.x - anchorX;
        const dy = pointer.y - anchorY;
        const d = Math.hypot(dx, dy);
        const max = ropeLen * 1.12;
        const k = d > max ? max / d : 1;
        p.px = p.x;
        p.py = p.y;
        p.x = anchorX + dx * k;
        p.y = anchorY + dy * k;
      }

      pts[0].x = anchorX;
      pts[0].y = anchorY;

      // Satisfy segment-length constraints
      for (let it = 0; it < ITERATIONS; it++) {
        for (let i = 0; i < pts.length - 1; i++) {
          const a = pts[i];
          const b = pts[i + 1];
          const dx = b.x - a.x;
          const dy = b.y - a.y;
          const d = Math.hypot(dx, dy) || 0.0001;
          const diff = (d - segLen) / d;
          const aFixed = i === 0;
          const bFixed = dragging && i + 1 === last;
          if (aFixed && bFixed) continue;
          if (aFixed) {
            b.x -= dx * diff;
            b.y -= dy * diff;
          } else if (bFixed) {
            a.x += dx * diff;
            a.y += dy * diff;
          } else {
            a.x += dx * diff * 0.5;
            a.y += dy * diff * 0.5;
            b.x -= dx * diff * 0.5;
            b.y -= dy * diff * 0.5;
          }
        }
        pts[0].x = anchorX;
        pts[0].y = anchorY;
      }
    };

    const render = () => {
      // Smooth path through the points
      let d = `M ${pts[0].x.toFixed(1)} ${pts[0].y.toFixed(1)}`;
      for (let i = 1; i < pts.length - 1; i++) {
        const mx = (pts[i].x + pts[i + 1].x) / 2;
        const my = (pts[i].y + pts[i + 1].y) / 2;
        d += ` Q ${pts[i].x.toFixed(1)} ${pts[i].y.toFixed(1)} ${mx.toFixed(1)} ${my.toFixed(1)}`;
      }
      const end = pts[pts.length - 1];
      d += ` L ${end.x.toFixed(1)} ${end.y.toFixed(1)}`;
      strapRef.current?.setAttribute("d", d);
      strapEdgeRef.current?.setAttribute("d", d);
      textPathRef.current?.setAttribute("d", d);

      // Card hangs from the last point, aligned with the last strap segment
      const prev = pts[pts.length - 3];
      const target = (Math.atan2(end.x - prev.x, end.y - prev.y) * 180) / Math.PI;
      angle += (-target - angle) * 0.35;
      card.style.transform = `translate3d(${end.x}px, ${end.y}px, 0) translate(-50%, 0) rotate(${angle.toFixed(2)}deg)`;
      if (glareRef.current) {
        glareRef.current.style.transform = `translateX(${(-angle * 3).toFixed(1)}%)`;
      }
    };

    const loop = () => {
      if (visible) {
        step();
        render();
      }
      raf = requestAnimationFrame(loop);
    };

    const toLocal = (e: PointerEvent) => {
      const r = wrap.getBoundingClientRect();
      return { x: e.clientX - r.left, y: e.clientY - r.top };
    };

    let grabOffset = { x: 0, y: 0 };
    const onDown = (e: PointerEvent) => {
      e.preventDefault();
      card.setPointerCapture(e.pointerId);
      const local = toLocal(e);
      const end = pts[pts.length - 1];
      grabOffset = { x: local.x - end.x, y: local.y - end.y };
      pointer = { x: local.x - grabOffset.x, y: local.y - grabOffset.y };
      dragging = true;
      card.style.cursor = "grabbing";
    };
    const onMove = (e: PointerEvent) => {
      if (!dragging) return;
      const local = toLocal(e);
      pointer = { x: local.x - grabOffset.x, y: local.y - grabOffset.y };
    };
    const onUp = (e: PointerEvent) => {
      if (!dragging) return;
      dragging = false;
      card.style.cursor = "grab";
      if (card.hasPointerCapture(e.pointerId)) card.releasePointerCapture(e.pointerId);
    };

    card.addEventListener("pointerdown", onDown);
    card.addEventListener("pointermove", onMove);
    card.addEventListener("pointerup", onUp);
    card.addEventListener("pointercancel", onUp);

    const ro = new ResizeObserver(measure);
    ro.observe(wrap);

    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
    });
    io.observe(wrap);

    render();
    raf = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      card.removeEventListener("pointerdown", onDown);
      card.removeEventListener("pointermove", onMove);
      card.removeEventListener("pointerup", onUp);
      card.removeEventListener("pointercancel", onUp);
    };
  }, []);

  return (
    <div ref={wrapRef} className={`pointer-events-none select-none ${className}`}>
      <svg className="absolute inset-0 h-full w-full overflow-visible" aria-hidden="true">
        <defs>
          <linearGradient id="strapShade" x1="0" x2="1" y1="0" y2="0">
            <stop offset="0%" stopColor="#7c2d12" />
            <stop offset="50%" stopColor="#c2410c" />
            <stop offset="100%" stopColor="#7c2d12" />
          </linearGradient>
        </defs>
        {/* strap: dark edge, coloured body, repeating woven text */}
        <path ref={strapEdgeRef} fill="none" stroke="#1a0a00" strokeWidth={20} strokeLinecap="round" />
        <path ref={strapRef} fill="none" stroke="#c2410c" strokeWidth={16} strokeLinecap="round" />
        <path ref={textPathRef} id="lanyardTextPath" fill="none" stroke="none" />
        <text className="font-pixel" fontSize="12" fill="#ffedd5" letterSpacing="2" dy="4">
          <textPath href="#lanyardTextPath" startOffset="4%">
            GALIH ✦ BACKEND ✦ NIGHT SHIFT ✦ GALIH ✦ BACKEND ✦
          </textPath>
        </text>
      </svg>

      {/* ID card */}
      <div
        ref={cardRef}
        className="pointer-events-auto absolute left-0 top-0 origin-top touch-none"
        style={{ cursor: "grab", willChange: "transform" }}
        role="img"
        aria-label={`ID card of ${name}, drag to swing it`}
      >
        {/* metal clip */}
        <div className="mx-auto h-5 w-7 rounded-b-md border border-zinc-500 bg-gradient-to-b from-zinc-300 to-zinc-600 shadow-md" />
        <div className="relative -mt-0.5 w-[118px] sm:w-[190px] md:w-[210px] overflow-hidden rounded-xl border border-orange-500/40 bg-[#120c1c] p-2.5 sm:p-3 shadow-[0_25px_60px_rgba(0,0,0,0.75),0_0_40px_rgba(249,115,22,0.18)]">
          {/* slot */}
          <div className="mx-auto mb-2 h-1.5 w-10 rounded-full bg-black/80 ring-1 ring-white/10" />
          <div className="flex items-center justify-between font-pixel text-[13px] sm:text-[15px] leading-none tracking-widest">
            <span className="text-orange-400 neon-flicker">STAFF</span>
            <span className="text-violet-300/80">{mask.name}</span>
          </div>
          <div
            className="relative mt-2 aspect-[4/5] w-full overflow-hidden rounded-lg border border-white/10 bg-[#0b0710] [&_*]:pointer-events-none"
            onPointerEnter={showFace}
            onPointerMove={showFace}
            onPointerDown={showFace}
            onPointerLeave={hideFace}
            onPointerUp={(e) => e.pointerType !== "mouse" && hideFace(e)}
          >
            {/* the mask: a night-crew mascot, swapped with a glitch */}
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_30%,rgba(249,115,22,0.22),transparent_65%)]" />
            <div key={maskIdx} className="mask-swap absolute inset-x-[-12%] bottom-[-6%] top-[6%]">
              <MaskComponent lit className="h-full w-full" />
            </div>
            {/* the face behind it, revealed through a circle that follows the cursor */}
            <div
              ref={revealRef}
              className="absolute inset-0 transition-[clip-path] duration-150 ease-out"
              style={{ clipPath: "circle(0% at 50% 40%)" }}
            >
              <Image
                src={photo}
                alt={name}
                fill
                sizes="210px"
                draggable={false}
                className="object-cover object-top [filter:saturate(0.6)_contrast(1.1)_brightness(0.95)]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-orange-900/40 via-transparent to-violet-900/20 mix-blend-multiply" />
            </div>
            {/* scanlines over everything */}
            <div className="absolute inset-0 bg-[repeating-linear-gradient(to_bottom,rgba(0,0,0,0.2)_0px,rgba(0,0,0,0.2)_1px,transparent_1px,transparent_3px)]" />
          </div>
          <p className="mt-2 font-pixel text-[15px] sm:text-[20px] leading-none tracking-wider text-white">{name}</p>
          <p className="mt-1 font-mono text-[8px] sm:text-[9px] uppercase tracking-[0.18em] text-orange-300/90">{role}</p>
          <div className="mt-2 flex items-end justify-between gap-2">
            <div className="h-6 flex-1 bg-[repeating-linear-gradient(90deg,#e5e7eb_0px,#e5e7eb_2px,transparent_2px,transparent_4px,#e5e7eb_4px,#e5e7eb_5px,transparent_5px,transparent_8px)] opacity-70" />
            <span className="font-pixel text-[11px] leading-none text-white/50">IPB·SE</span>
          </div>
          <p className="mt-1.5 hidden sm:block font-pixel text-[12px] leading-none tracking-widest text-orange-300/60">HOVER TO UNMASK · DRAG TO SWING</p>
          {/* moving glare */}
          <div
            ref={glareRef}
            className="pointer-events-none absolute -inset-y-4 -left-1/2 w-[200%] bg-[linear-gradient(110deg,transparent_40%,rgba(255,255,255,0.10)_50%,transparent_60%)]"
          />
        </div>
      </div>
    </div>
  );
}

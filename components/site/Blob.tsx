"use client";

import React, { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useMotionValue, useReducedMotion, useSpring } from "framer-motion";

export type BlobMood = "happy" | "sad";

interface BlobProps {
  /** Rendered width in px (height follows the 220x210 artboard). */
  size?: number;
  mood?: BlobMood;
  /** Waves its little arm every few seconds. */
  wave?: boolean;
  /** Cable pulled out of the socket (used on the 404 page). */
  unplugged?: boolean;
  /** Pupils follow the pointer. */
  track?: boolean;
  className?: string;
  label?: string;
  /** Every few seconds (random between the two values, in ms) do a bouncy hop while blinking. */
  bounceEvery?: [number, number];
}

const BODY = "M100 30 C 150 30 172 66 170 106 C 168 148 140 174 100 174 C 58 174 30 148 30 106 C 30 64 52 30 100 30 Z";
const CABLE_A = "M146 158 C 176 172 196 176 194 194";
const CABLE_B = "M146 158 C 168 182 204 170 194 194";
const CABLE_LOOSE_A = "M146 158 C 170 170 186 172 184 184";
const CABLE_LOOSE_B = "M146 158 C 166 176 192 168 184 184";

/**
 * "Colokan", the site's mascot: a round blue blob with a plug for a tail.
 * It bobs and squashes while idle, blinks, follows the pointer with its eyes,
 * sways its cable, waves, and jumps with a happy face when hovered or tapped.
 */
export function Blob({
  size = 160,
  mood = "happy",
  wave = false,
  unplugged = false,
  track = true,
  className = "",
  label = "Colokan, the blob mascot",
  bounceEvery,
}: BlobProps) {
  const reduce = useReducedMotion();
  const ref = useRef<SVGSVGElement>(null);
  const [blink, setBlink] = useState(false);
  const [excited, setExcited] = useState(false);
  const [pops, setPops] = useState<number[]>([]);
  const [bouncing, setBouncing] = useState(false);

  // Pupils: spring towards the pointer, a few units at most.
  const px = useMotionValue(0);
  const py = useMotionValue(0);
  const sx = useSpring(px, { stiffness: 220, damping: 18 });
  const sy = useSpring(py, { stiffness: 220, damping: 18 });

  useEffect(() => {
    if (!track || reduce) return;
    const onMove = (e: PointerEvent) => {
      const el = ref.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      const dx = (e.clientX - (r.left + r.width / 2)) / 260;
      const dy = (e.clientY - (r.top + r.height / 2)) / 260;
      px.set(Math.max(-1, Math.min(1, dx)) * 5);
      py.set(Math.max(-1, Math.min(1, dy)) * 4);
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, [track, reduce, px, py]);

  // Blink at random intervals.
  useEffect(() => {
    if (reduce) return;
    let t: number;
    const loop = () => {
      t = window.setTimeout(() => {
        setBlink(true);
        window.setTimeout(() => setBlink(false), 140);
        loop();
      }, 2200 + Math.random() * 3200);
    };
    loop();
    return () => window.clearTimeout(t);
  }, [reduce]);

  // Periodic bounce burst: three hops that get smaller, with a double blink.
  const minGap = bounceEvery?.[0];
  const maxGap = bounceEvery?.[1];
  useEffect(() => {
    if (reduce || minGap === undefined || maxGap === undefined) return;
    const timers: number[] = [];
    let next: number;
    const schedule = () => {
      next = window.setTimeout(() => {
        setBouncing(true);
        [0, 160, 520, 680].forEach((at, i) => timers.push(window.setTimeout(() => setBlink(i % 2 === 0), at)));
        timers.push(window.setTimeout(() => setBouncing(false), 1100));
        schedule();
      }, minGap + Math.random() * (maxGap - minGap));
    };
    schedule();
    return () => {
      window.clearTimeout(next);
      timers.forEach((t) => window.clearTimeout(t));
    };
  }, [reduce, minGap, maxGap]);

  const sad = mood === "sad";
  const happyFace = excited && !sad;

  const poke = () => {
    if (reduce) return;
    setExcited(true);
    setPops((p) => [...p, Date.now()]);
    window.setTimeout(() => setExcited(false), 900);
  };

  const loop = (duration: number, delay = 0) =>
    reduce ? undefined : { duration, repeat: Infinity, ease: "easeInOut" as const, delay };

  return (
    <motion.svg
      ref={ref}
      viewBox="0 0 220 210"
      width={size}
      height={(size * 210) / 220}
      role="img"
      aria-label={label}
      className={`select-none overflow-visible ${className}`}
      onPointerEnter={() => !reduce && setExcited(true)}
      onPointerLeave={() => setExcited(false)}
      onClick={poke}
      style={{ cursor: "pointer", WebkitTapHighlightColor: "transparent" }}
    >
      {/* ground shadow */}
      <motion.ellipse
        cx="100"
        cy="192"
        rx="52"
        ry="7"
        fill="#111114"
        opacity={0.08}
        animate={reduce ? undefined : { rx: [52, 44, 52], opacity: [0.08, 0.05, 0.08] }}
        transition={loop(2.6)}
      />

      {/* cable + plug */}
      {unplugged ? (
        <g>
          <motion.path
            d={CABLE_LOOSE_A}
            fill="none"
            stroke="#111114"
            strokeWidth="6"
            strokeLinecap="round"
            animate={reduce ? undefined : { d: [CABLE_LOOSE_A, CABLE_LOOSE_B, CABLE_LOOSE_A] }}
            transition={loop(3)}
          />
          <g transform="rotate(28 206 196)">
            <rect x="196" y="189" width="20" height="14" rx="3" fill="#111114" />
            <rect x="216" y="192" width="8" height="3" rx="1" fill="#111114" />
            <rect x="216" y="198" width="8" height="3" rx="1" fill="#111114" />
          </g>
          {[
            "M186 176 L 192 170",
            "M190 186 L 198 186",
            "M180 172 L 180 164",
          ].map((d, i) => (
            <motion.path
              key={d}
              d={d}
              stroke="#f5a623"
              strokeWidth="3"
              strokeLinecap="round"
              animate={reduce ? undefined : { opacity: [0, 1, 0] }}
              transition={loop(1.1, i * 0.25)}
            />
          ))}
        </g>
      ) : (
        <g>
          <motion.path
            d={CABLE_A}
            fill="none"
            stroke="#111114"
            strokeWidth="6"
            strokeLinecap="round"
            animate={reduce ? undefined : { d: [CABLE_A, CABLE_B, CABLE_A] }}
            transition={loop(3.2)}
          />
          <rect x="184" y="190" width="20" height="14" rx="3" fill="#111114" />
          <rect x="204" y="193" width="8" height="3" rx="1" fill="#111114" />
          <rect x="204" y="199" width="8" height="3" rx="1" fill="#111114" />
        </g>
      )}

      {/* body: idle bob + squash, jumps when excited */}
      <motion.g
        style={{ originX: "100px", originY: "174px" }}
        animate={
          reduce
            ? undefined
            : excited
              ? { y: [0, -18, 0], scaleY: [1, 1.06, 0.94, 1], scaleX: [1, 0.95, 1.05, 1] }
              : bouncing
                ? {
                    y: [0, -26, 0, -14, 0, -6, 0],
                    scaleY: [1, 1.08, 0.88, 1.05, 0.93, 1.02, 1],
                    scaleX: [1, 0.94, 1.1, 0.97, 1.06, 0.99, 1],
                  }
                : { y: [0, -5, 0], scaleY: [1, 1.025, 1], scaleX: [1, 0.985, 1] }
        }
        transition={
          excited
            ? { duration: 0.55, ease: "easeOut" }
            : bouncing
              ? { duration: 1.05, ease: "easeOut" }
              : loop(2.6)
        }
      >
        {/* waving arm (behind body) */}
        {wave && (
          <motion.g
            style={{ originX: "44px", originY: "112px" }}
            animate={reduce ? undefined : { rotate: [0, -28, 8, -28, 0, 0, 0] }}
            transition={loop(3.4)}
          >
            <ellipse cx="30" cy="100" rx="12" ry="18" fill="#2f6bff" transform="rotate(-30 30 100)" />
          </motion.g>
        )}

        <path d={BODY} fill="#2f6bff" />
        <ellipse cx="72" cy="58" rx="16" ry="9" fill="#ffffff" opacity="0.22" transform="rotate(-28 72 58)" />

        {/* cheeks */}
        <circle cx="60" cy="126" r="8" fill="#ff8ab0" opacity={happyFace ? 1 : 0.75} />
        <circle cx="140" cy="126" r="8" fill="#ff8ab0" opacity={happyFace ? 1 : 0.75} />

        {/* eyes */}
        {happyFace ? (
          <g fill="none" stroke="#ffffff" strokeWidth="5" strokeLinecap="round">
            <path d="M66 100 Q 78 86 90 100" />
            <path d="M110 100 Q 122 86 134 100" />
          </g>
        ) : (
          [78, 122].map((cx) => (
            <motion.g
              key={cx}
              style={{ originX: `${cx}px`, originY: "98px" }}
              animate={{ scaleY: blink ? 0.12 : 1 }}
              transition={{ duration: 0.08 }}
            >
              <circle cx={cx} cy="98" r="15" fill="#ffffff" />
              <motion.circle cx={cx} cy={sad ? 103 : 98} r="7" fill="#111114" style={{ x: sx, y: sy }} />
              <circle cx={cx + 3} cy={sad ? 99 : 94} r="2" fill="#ffffff" />
            </motion.g>
          ))
        )}

        {/* sad brows */}
        {sad && (
          <g stroke="#ffffff" strokeWidth="4" strokeLinecap="round">
            <path d="M64 76 L 88 82" />
            <path d="M136 76 L 112 82" />
          </g>
        )}

        {/* mouth */}
        {sad ? (
          <path d="M86 140 Q 100 128 114 140" fill="none" stroke="#ffffff" strokeWidth="5" strokeLinecap="round" />
        ) : happyFace ? (
          <path d="M84 122 Q 100 150 116 122 Z" fill="#0b1e66" stroke="#ffffff" strokeWidth="4" strokeLinejoin="round" />
        ) : (
          <path d="M86 126 Q 100 140 114 126" fill="none" stroke="#ffffff" strokeWidth="5" strokeLinecap="round" />
        )}

        {/* sweat drop when sad */}
        {sad && (
          <motion.path
            d="M156 74 C 156 74 148 86 148 91 C 148 96 152 99 156 99 C 160 99 164 96 164 91 C 164 86 156 74 156 74 Z"
            fill="#9ec5ff"
            animate={reduce ? undefined : { y: [0, 6, 0], opacity: [1, 0.6, 1] }}
            transition={loop(2)}
          />
        )}
      </motion.g>

      {/* little sparkles when poked */}
      <AnimatePresence>
        {pops.map((id) => (
          <motion.g
            key={id}
            initial={{ opacity: 1, scale: 0.4, y: 0 }}
            animate={{ opacity: 0, scale: 1.2, y: -36 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            onAnimationComplete={() => setPops((p) => p.filter((x) => x !== id))}
            style={{ originX: "100px", originY: "30px" }}
          >
            <path d="M100 6 C 101 14 106 19 114 20 C 106 21 101 26 100 34 C 99 26 94 21 86 20 C 94 19 99 14 100 6 Z" fill="#f5a623" />
            <circle cx="70" cy="24" r="4" fill="#ff5a3d" />
            <circle cx="132" cy="22" r="4" fill="#12b76a" />
          </motion.g>
        ))}
      </AnimatePresence>
    </motion.svg>
  );
}

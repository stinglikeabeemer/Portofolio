"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion, useInView, useReducedMotion, type PanInfo } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import type { GalleryItem } from "@/data/portfolio";

interface CardShotsProps {
  shots: GalleryItem[];
  title: string;
  /** Detail page the cover links to. */
  href: string;
}

const INTERVAL_MS = 3800;
/** How far (px) or how fast (px/s) a drag must go to count as a swipe. */
const SWIPE_DISTANCE = 50;
const SWIPE_VELOCITY = 400;

const slide = {
  enter: (dir: number) => ({ x: dir > 0 ? "100%" : "-100%", opacity: 0.6 }),
  center: { x: 0, opacity: 1 },
  exit: (dir: number) => ({ x: dir > 0 ? "-100%" : "100%", opacity: 0.6 }),
};

/**
 * Cover for a project card: the project's interface screenshots, which can be
 * swiped or dragged left and right, stepped with the arrows or dots, and which
 * advance on their own while the card is on screen (paused on hover and when
 * reduced motion is on). Clicking the image opens the detail page.
 */
export function CardShots({ shots, title, href }: CardShotsProps) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { amount: 0.4 });
  const reduce = useReducedMotion();
  const [[index, dir], setState] = useState<[number, number]>([0, 1]);
  const [paused, setPaused] = useState(false);
  // Set while dragging so the drag's trailing click doesn't open the detail page.
  const dragged = useRef(false);

  const count = shots.length;

  const go = useCallback(
    (step: number) => {
      setState(([i]) => [(i + step + count) % count, step > 0 ? 1 : -1]);
    },
    [count],
  );

  const jump = (target: number) => {
    setState(([i]) => [target, target >= i ? 1 : -1]);
  };

  useEffect(() => {
    if (reduce || paused || !inView || count < 2) return;
    const id = window.setInterval(() => go(1), INTERVAL_MS);
    return () => window.clearInterval(id);
  }, [reduce, paused, inView, count, go, index]);

  const onDragEnd = (_: unknown, info: PanInfo) => {
    if (info.offset.x < -SWIPE_DISTANCE || info.velocity.x < -SWIPE_VELOCITY) go(1);
    else if (info.offset.x > SWIPE_DISTANCE || info.velocity.x > SWIPE_VELOCITY) go(-1);
    // Let the click that ends the drag pass first, then allow clicks again.
    window.setTimeout(() => {
      dragged.current = false;
    }, 0);
  };

  const shot = shots[index];

  return (
    <div
      ref={ref}
      className="absolute inset-0 overflow-hidden"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <Link
        href={href}
        aria-label={`${title} details`}
        className="absolute inset-0 block"
        draggable={false}
        onClick={(e) => {
          if (dragged.current) e.preventDefault();
        }}
      >
        <AnimatePresence initial={false} custom={dir}>
          <motion.div
            key={shot.src}
            custom={dir}
            variants={slide}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{ x: { type: "spring", stiffness: 320, damping: 34 }, opacity: { duration: 0.25 } }}
            drag={count > 1 ? "x" : false}
            dragConstraints={{ left: 0, right: 0 }}
            dragElastic={0.35}
            onDragStart={() => {
              dragged.current = true;
            }}
            onDragEnd={onDragEnd}
            className="absolute inset-0 cursor-grab touch-pan-y active:cursor-grabbing"
          >
            <Image
              src={shot.src}
              alt={`${title}: ${shot.caption}`}
              fill
              draggable={false}
              sizes="(max-width: 1024px) 100vw, 640px"
              className="pointer-events-none select-none object-cover object-top"
            />
          </motion.div>
        </AnimatePresence>
      </Link>

      {/* Soft fade at the bottom so the dots stay readable */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-14 bg-gradient-to-t from-black/35 to-transparent" />

      {count > 1 && (
        <>
          {[
            { step: -1, label: "Previous screenshot", Icon: ChevronLeft, side: "left-2" },
            { step: 1, label: "Next screenshot", Icon: ChevronRight, side: "right-2" },
          ].map(({ step, label, Icon, side }) => (
            <button
              key={step}
              type="button"
              aria-label={label}
              onClick={() => go(step)}
              className={`absolute ${side} top-1/2 z-10 -translate-y-1/2 flex h-9 w-9 items-center justify-center rounded-full bg-white/90 text-ink opacity-0 shadow-card backdrop-blur transition-all hover:scale-105 focus-visible:opacity-100 group-hover:opacity-100`}
            >
              <Icon className="h-4 w-4" />
            </button>
          ))}

          <div className="absolute inset-x-0 bottom-3 z-10 flex justify-center gap-1.5">
            {shots.map((s, i) => (
              <button
                key={s.src}
                type="button"
                aria-label={`Show screenshot ${i + 1} of ${count}`}
                aria-current={i === index}
                onClick={() => jump(i)}
                className={`h-1.5 rounded-full transition-all ${
                  i === index ? "w-5 bg-white" : "w-1.5 bg-white/55 hover:bg-white/85"
                }`}
              />
            ))}
          </div>
        </>
      )}
    </div>
  );
}

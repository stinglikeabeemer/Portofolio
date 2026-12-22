"use client";

import React, { useEffect, useLayoutEffect, useRef, useState } from "react";
import { useReducedMotion } from "framer-motion";

interface Word {
  text: string;
  color: string;
}

const STEP_MS = 2400;
const SLIDE_MS = 600;

/**
 * Cycles through words by sliding a column of them upwards inside a one-line
 * window, while the window's width eases to fit the next word. Uses plain CSS
 * transitions so it stays smooth. It is an inline-flex box, whose baseline comes from the
 * first word (transforms don't move it), so the visible word sits on the text's baseline.
 */
export function WordRotator({ words }: { words: Word[] }) {
  const reduce = useReducedMotion();
  // The list ends with a copy of the first word so the loop can wrap seamlessly.
  const list = [...words, words[0]];
  const [index, setIndex] = useState(0);
  const [animate, setAnimate] = useState(true);
  const [widths, setWidths] = useState<number[]>([]);
  const refs = useRef<(HTMLSpanElement | null)[]>([]);

  // Measure every word so the window can ease between widths.
  useLayoutEffect(() => {
    const measure = () => setWidths(refs.current.map((el) => (el ? el.getBoundingClientRect().width : 0)));
    measure();
    document.fonts?.ready.then(measure);
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, []);

  useEffect(() => {
    if (reduce) return;
    const t = window.setInterval(() => {
      setAnimate(true);
      setIndex((i) => i + 1);
    }, STEP_MS);
    return () => window.clearInterval(t);
  }, [reduce]);

  // After sliding onto the copy of the first word, jump back to the real one without animating.
  useEffect(() => {
    if (index !== words.length) return;
    const t = window.setTimeout(() => {
      setAnimate(false);
      setIndex(0);
    }, SLIDE_MS + 50);
    return () => window.clearTimeout(t);
  }, [index, words.length]);

  const width = widths[index];
  const transition = animate
    ? `transform ${SLIDE_MS}ms cubic-bezier(0.22, 1, 0.36, 1)`
    : "none";

  return (
    <span
      className="relative inline-flex h-[1.3em] overflow-hidden whitespace-nowrap"
      style={{
        width: width ? `${width}px` : undefined,
        transition: animate ? `width ${SLIDE_MS}ms cubic-bezier(0.22, 1, 0.36, 1)` : "none",
      }}
      aria-live="polite"
    >
      <span className="sr-only">{words[index % words.length].text}</span>
      <span
        aria-hidden="true"
        className="flex flex-col items-start"
        style={{ transform: `translateY(-${index * 1.3}em)`, transition }}
      >
        {list.map((w, i) => (
          <span
            key={`${w.text}-${i}`}
            ref={(el) => {
              refs.current[i] = el;
            }}
            className="block h-[1.3em] leading-[1.3] transition-opacity duration-500"
            style={{ color: w.color, opacity: i === index ? 1 : 0.15 }}
          >
            {w.text}
          </span>
        ))}
      </span>
    </span>
  );
}

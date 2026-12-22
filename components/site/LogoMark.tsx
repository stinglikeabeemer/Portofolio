"use client";

import { motion, useReducedMotion } from "framer-motion";
import { POP_CYCLE } from "@/components/site/ui";

/** "galih" wordmark with a dot that slowly cycles through the accent colours. */
export function LogoMark({ className = "text-[19px]" }: { className?: string }) {
  const reduce = useReducedMotion();
  return (
    <span className={`inline-flex items-baseline font-extrabold tracking-[-0.04em] text-ink ${className}`}>
      galih
      <motion.span
        aria-hidden="true"
        className="ml-[0.08em] inline-block h-[0.28em] w-[0.28em] rounded-full"
        style={{ backgroundColor: POP_CYCLE[0] }}
        animate={reduce ? undefined : { backgroundColor: [...POP_CYCLE, POP_CYCLE[0]] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
      />
    </span>
  );
}

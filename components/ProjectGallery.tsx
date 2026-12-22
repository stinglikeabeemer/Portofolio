"use client";

import React, { useCallback, useEffect, useMemo, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Maximize2, X } from "lucide-react";
import type { GalleryItem } from "@/data/portfolio";

/**
 * Documentation gallery for a project page: a large viewer, a thumbnail strip,
 * a segmented control to split app screenshots from research figures, and a
 * full-screen lightbox. Keyboard: ← / → to browse, Esc to close the lightbox.
 */

const TABS = [
  { id: "all", label: "All" },
  { id: "screen", label: "Interface" },
  { id: "figure", label: "Research & architecture" },
] as const;

type TabId = (typeof TABS)[number]["id"];

export function ProjectGallery({
  items,
  projectTitle,
  accent = "#2f6bff",
}: {
  items: GalleryItem[];
  projectTitle: string;
  accent?: string;
}) {
  const hasBothKinds = items.some((i) => i.kind === "figure") && items.some((i) => i.kind !== "figure");
  const [tab, setTab] = useState<TabId>("all");
  const [[index, dir], setState] = useState<[number, number]>([0, 1]);
  const [open, setOpen] = useState(false);

  const visible = useMemo(
    () => items.filter((i) => tab === "all" || (tab === "figure" ? i.kind === "figure" : i.kind !== "figure")),
    [items, tab],
  );
  const safeIndex = Math.min(index, visible.length - 1);
  const current = visible[safeIndex];

  const go = useCallback(
    (step: 1 | -1) => setState(([i]) => [(i + step + visible.length) % visible.length, step]),
    [visible.length],
  );
  const jump = (i: number) => setState(([prev]) => [i, i >= prev ? 1 : -1]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
      if (e.key === "ArrowRight") go(1);
      if (e.key === "ArrowLeft") go(-1);
    };
    window.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [open, go]);

  if (!current) return null;
  const isFigure = current.kind === "figure";
  const counter = `${safeIndex + 1} / ${visible.length}`;

  return (
    <section aria-label={`${projectTitle} documentation`}>
      <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h2 className="text-4xl font-extrabold leading-[1.02] tracking-[-0.04em] text-ink sm:text-5xl">
            Inside the build<span style={{ color: accent }}>.</span>
          </h2>
          <p className="mt-3 text-lg text-muted">Screenshots and figures from the real thing.</p>
        </div>

        {hasBothKinds && (
          <div role="tablist" aria-label="Filter images" className="relative flex w-fit rounded-full bg-mist p-1">
            {TABS.map(({ id, label }) => {
              const active = tab === id;
              const count =
                id === "all"
                  ? items.length
                  : items.filter((i) => (id === "figure" ? i.kind === "figure" : i.kind !== "figure")).length;
              return (
                <button
                  key={id}
                  role="tab"
                  type="button"
                  aria-selected={active}
                  onClick={() => {
                    setTab(id);
                    setState([0, 1]);
                  }}
                  className={`relative rounded-full px-3.5 py-2 text-[13px] font-semibold transition-colors sm:px-4 ${
                    active ? "text-ink" : "text-muted hover:text-ink"
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="gallery-tab"
                      className="absolute inset-0 rounded-full bg-white shadow-card"
                      transition={{ type: "spring", stiffness: 420, damping: 34 }}
                    />
                  )}
                  <span className="relative">
                    {label} <span className="text-muted">{count}</span>
                  </span>
                </button>
              );
            })}
          </div>
        )}
      </div>

      {/* Viewer */}
      <div className="mt-10 rounded-[36px] bg-mist p-3 sm:p-4">
        <div className="relative overflow-hidden rounded-[28px] bg-white">
          <button
            type="button"
            onClick={() => setOpen(true)}
            className="group relative block aspect-[16/10] w-full cursor-zoom-in overflow-hidden"
            aria-label={`Open "${current.caption}" full screen`}
          >
            <AnimatePresence initial={false} custom={dir} mode="popLayout">
              <motion.div
                key={`${tab}-${current.src}`}
                custom={dir}
                initial={{ opacity: 0, x: dir * 60 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: dir * -60 }}
                transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                className={`absolute inset-0 ${isFigure ? "p-4 sm:p-8" : ""}`}
              >
                <div className="relative h-full w-full">
                  <Image
                    src={current.src}
                    alt={current.caption}
                    fill
                    sizes="(max-width: 1024px) 100vw, 1100px"
                    className={isFigure ? "object-contain" : "object-cover object-top"}
                  />
                </div>
              </motion.div>
            </AnimatePresence>
            <span className="pointer-events-none absolute right-4 top-4 inline-flex items-center gap-1.5 rounded-full bg-white/90 px-3 py-1.5 text-[12px] font-semibold text-ink opacity-0 shadow-card backdrop-blur transition-opacity group-hover:opacity-100">
              <Maximize2 className="h-3.5 w-3.5" /> Full screen
            </span>
          </button>

          {visible.length > 1 && (
            <>
              {[
                { step: -1 as const, Icon: ChevronLeft, label: "Previous image", side: "left-3 sm:left-4" },
                { step: 1 as const, Icon: ChevronRight, label: "Next image", side: "right-3 sm:right-4" },
              ].map(({ step, Icon, label, side }) => (
                <button
                  key={step}
                  type="button"
                  onClick={() => go(step)}
                  aria-label={label}
                  className={`absolute ${side} top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-ink shadow-card backdrop-blur transition-transform hover:scale-105`}
                >
                  <Icon className="h-5 w-5" />
                </button>
              ))}
            </>
          )}
        </div>

        <div className="flex items-start gap-4 px-3 pb-2 pt-4 sm:items-center">
          <p className="flex-1 text-[15px] leading-relaxed text-ink-2">{current.caption}</p>
          <span className="shrink-0 rounded-full bg-white px-3 py-1 text-[13px] font-bold tabular-nums text-ink">
            {counter}
          </span>
        </div>
      </div>

      {/* Thumbnails */}
      {visible.length > 1 && (
        <div className="no-scrollbar mt-4 flex gap-3 overflow-x-auto pb-2">
          {visible.map((item, i) => {
            const active = i === safeIndex;
            return (
              <button
                key={item.src}
                type="button"
                onClick={() => jump(i)}
                aria-label={`Show image ${i + 1}: ${item.caption}`}
                aria-current={active}
                className={`relative aspect-[16/10] w-28 shrink-0 overflow-hidden rounded-2xl bg-mist transition-all sm:w-36 ${
                  active ? "ring-2 ring-offset-2" : "opacity-55 hover:opacity-100"
                }`}
                style={active ? ({ "--tw-ring-color": accent } as React.CSSProperties) : undefined}
              >
                <Image
                  src={item.src}
                  alt=""
                  fill
                  sizes="144px"
                  className={item.kind === "figure" ? "object-contain p-1" : "object-cover object-top"}
                />
              </button>
            );
          })}
        </div>
      )}

      {/* Lightbox */}
      <AnimatePresence>
        {open && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={current.caption}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[80] flex flex-col bg-white/95 backdrop-blur-xl"
            onClick={() => setOpen(false)}
          >
            <div className="flex items-center justify-between px-4 py-4 sm:px-6">
              <span className="rounded-full bg-mist px-3 py-1 text-[13px] font-bold tabular-nums text-ink">{counter}</span>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close"
                className="flex h-11 w-11 items-center justify-center rounded-full bg-mist text-ink hover:bg-line"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="relative flex-1" onClick={(e) => e.stopPropagation()}>
              <div className="absolute inset-4 sm:inset-x-24">
                <div className="relative h-full w-full">
                  <Image src={current.src} alt={current.caption} fill sizes="100vw" className="object-contain" />
                </div>
              </div>
              {visible.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={() => go(-1)}
                    aria-label="Previous image"
                    className="absolute left-2 top-1/2 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full bg-white text-ink shadow-card sm:left-6"
                  >
                    <ChevronLeft className="h-6 w-6" />
                  </button>
                  <button
                    type="button"
                    onClick={() => go(1)}
                    aria-label="Next image"
                    className="absolute right-2 top-1/2 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full bg-white text-ink shadow-card sm:right-6"
                  >
                    <ChevronRight className="h-6 w-6" />
                  </button>
                </>
              )}
            </div>
            <p
              className="mx-auto max-w-3xl px-6 pb-8 pt-4 text-center text-[15px] text-ink-2"
              onClick={(e) => e.stopPropagation()}
            >
              {current.caption}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

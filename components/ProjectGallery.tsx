"use client";

import React, { useCallback, useEffect, useMemo, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Maximize2, X, Monitor, FlaskConical } from "lucide-react";
import type { GalleryItem } from "@/data/portfolio";

/**
 * Project documentation gallery, styled as an old CRT monitor to match the
 * night-shift theme: a main viewer, a thumbnail strip, optional tabs to split
 * app screenshots from research figures, and a full-screen lightbox.
 * Keyboard: ← / → to browse, Esc to close the lightbox.
 */

const TABS = [
  { id: "all", label: "All", icon: null },
  { id: "screen", label: "Interface", icon: Monitor },
  { id: "figure", label: "Research & Architecture", icon: FlaskConical },
] as const;

type TabId = (typeof TABS)[number]["id"];

export function ProjectGallery({ items, projectTitle }: { items: GalleryItem[]; projectTitle: string }) {
  const hasBothKinds = items.some((i) => i.kind === "figure") && items.some((i) => i.kind !== "figure");
  const [tab, setTab] = useState<TabId>("all");
  const [index, setIndex] = useState(0);
  const [open, setOpen] = useState(false);

  const visible = useMemo(
    () => items.filter((i) => tab === "all" || (tab === "figure" ? i.kind === "figure" : i.kind !== "figure")),
    [items, tab]
  );
  const current = visible[Math.min(index, visible.length - 1)];

  const go = useCallback(
    (dir: 1 | -1) => setIndex((i) => (i + dir + visible.length) % visible.length),
    [visible.length]
  );

  // keyboard navigation while the lightbox is open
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

  return (
    <section aria-label={`${projectTitle} documentation`}>
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="font-mono text-xs font-bold uppercase tracking-[0.28em] text-emerald-600 dark:text-emerald-400">
            Documentation
          </p>
          <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
            Inside the build
          </h2>
        </div>
        {hasBothKinds && (
          <div role="tablist" className="flex flex-wrap gap-2">
            {TABS.map(({ id, label, icon: Icon }) => {
              const active = tab === id;
              const count = id === "all" ? items.length : items.filter((i) => (id === "figure" ? i.kind === "figure" : i.kind !== "figure")).length;
              return (
                <button
                  key={id}
                  role="tab"
                  type="button"
                  aria-selected={active}
                  onClick={() => {
                    setTab(id);
                    setIndex(0);
                  }}
                  className={`inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 font-mono text-xs font-semibold transition-colors ${
                    active
                      ? "border-emerald-500 bg-emerald-500/15 text-emerald-700 dark:text-emerald-300"
                      : "border-slate-200 text-slate-500 hover:border-emerald-500/50 hover:text-emerald-600 dark:border-white/10 dark:text-slate-400 dark:hover:text-emerald-300"
                  }`}
                >
                  {Icon && <Icon className="h-3.5 w-3.5" />}
                  {label}
                  <span className="opacity-60">{count}</span>
                </button>
              );
            })}
          </div>
        )}
      </div>

      {/* CRT monitor viewer */}
      <div className="mt-8 rounded-[28px] border border-[#2c2436] bg-[#16111c] p-3 shadow-[0_30px_80px_-20px_rgba(0,0,0,0.7),0_0_60px_-20px_rgba(249,115,22,0.25)] sm:p-4">
        <div className="relative overflow-hidden rounded-[20px] bg-[#05030a]">
          <button
            type="button"
            onClick={() => setOpen(true)}
            className="group relative block aspect-[16/10] w-full cursor-zoom-in"
            aria-label={`Open "${current.caption}" full screen`}
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={current.src}
                initial={{ opacity: 0, filter: "brightness(2) blur(2px)" }}
                animate={{ opacity: 1, filter: "brightness(1) blur(0px)" }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.25 }}
                className={`absolute inset-0 ${isFigure ? "bg-white p-4 sm:p-8" : ""}`}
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
            {/* scanlines + vignette */}
            <span className="pointer-events-none absolute inset-0 bg-[repeating-linear-gradient(to_bottom,rgba(0,0,0,0.08)_0px,rgba(0,0,0,0.08)_1px,transparent_1px,transparent_3px)]" />
            {!isFigure && (
              <span className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_62%,rgba(0,0,0,0.45))]" />
            )}
            <span className="pointer-events-none absolute right-3 top-3 inline-flex items-center gap-1.5 rounded-full bg-black/70 px-2.5 py-1 font-mono text-[11px] text-orange-200 opacity-0 transition-opacity group-hover:opacity-100">
              <Maximize2 className="h-3 w-3" /> Full screen
            </span>
          </button>

          {visible.length > 1 && (
            <>
              <button
                type="button"
                onClick={() => go(-1)}
                aria-label="Previous image"
                className="absolute left-3 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-white/15 bg-black/70 text-orange-200 backdrop-blur transition hover:border-orange-400 hover:text-white"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              <button
                type="button"
                onClick={() => go(1)}
                aria-label="Next image"
                className="absolute right-3 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-white/15 bg-black/70 text-orange-200 backdrop-blur transition hover:border-orange-400 hover:text-white"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </>
          )}
        </div>

        {/* bezel: caption + counter + power LED */}
        <div className="flex items-start gap-3 px-2 pb-1 pt-3 sm:items-center">
          <p className="flex-1 text-sm leading-relaxed text-slate-300">{current.caption}</p>
          <span className="shrink-0 font-pixel text-lg tracking-widest text-orange-300/80">
            {String(Math.min(index, visible.length - 1) + 1).padStart(2, "0")} / {String(visible.length).padStart(2, "0")}
          </span>
          <span className="mt-1.5 h-2.5 w-2.5 shrink-0 rounded-full bg-orange-500 shadow-[0_0_10px_3px_rgba(249,115,22,0.5)] sm:mt-0" />
        </div>
      </div>

      {/* thumbnails */}
      {visible.length > 1 && (
        <div className="mt-4 flex gap-3 overflow-x-auto pb-2 [scrollbar-width:thin]">
          {visible.map((item, i) => {
            const active = i === Math.min(index, visible.length - 1);
            return (
              <button
                key={item.src}
                type="button"
                onClick={() => setIndex(i)}
                aria-label={`Show image ${i + 1}: ${item.caption}`}
                aria-current={active}
                className={`relative aspect-[16/10] w-28 shrink-0 overflow-hidden rounded-lg border-2 transition sm:w-36 ${
                  active ? "border-orange-500 shadow-[0_0_18px_rgba(249,115,22,0.35)]" : "border-transparent opacity-55 hover:opacity-100"
                } ${item.kind === "figure" ? "bg-white" : "bg-black"}`}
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

      {/* lightbox */}
      <AnimatePresence>
        {open && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={current.caption}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[80] flex flex-col bg-black/92 backdrop-blur-sm"
            onClick={() => setOpen(false)}
          >
            <div className="flex items-center justify-between px-4 py-3 sm:px-6">
              <span className="font-pixel text-xl tracking-widest text-orange-300">
                {String(Math.min(index, visible.length - 1) + 1).padStart(2, "0")} / {String(visible.length).padStart(2, "0")}
              </span>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 text-white hover:border-orange-400"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="relative flex-1" onClick={(e) => e.stopPropagation()}>
              <div className={`absolute inset-4 sm:inset-x-20 ${isFigure ? "rounded-xl bg-white p-4" : ""}`}>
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
                    className="absolute left-2 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/15 bg-black/70 text-white hover:border-orange-400 sm:left-4"
                  >
                    <ChevronLeft className="h-6 w-6" />
                  </button>
                  <button
                    type="button"
                    onClick={() => go(1)}
                    aria-label="Next image"
                    className="absolute right-2 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/15 bg-black/70 text-white hover:border-orange-400 sm:right-4"
                  >
                    <ChevronRight className="h-6 w-6" />
                  </button>
                </>
              )}
            </div>
            <p className="px-6 pb-6 pt-3 text-center text-sm text-slate-300" onClick={(e) => e.stopPropagation()}>
              {current.caption}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

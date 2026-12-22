"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { portfolioData } from "@/data/portfolio";
import { LogoMark } from "@/components/site/LogoMark";

const LINKS = [
  { id: "work", label: "Work" },
  { id: "toolbox", label: "Toolbox" },
  { id: "about", label: "About" },
  { id: "contact", label: "Contact" },
];

export function Nav() {
  const pathname = usePathname();
  const onHome = pathname === "/";
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState<string | null>(null);
  const [hovered, setHovered] = useState<string | null>(null);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Highlight the section currently in the middle of the screen (home page only).
  useEffect(() => {
    if (!onHome) return;
    const sections = LINKS.map((l) => document.getElementById(l.id)).filter(Boolean) as HTMLElement[];
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(e.target.id);
        });
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    sections.forEach((s) => io.observe(s));
    return () => io.disconnect();
  }, [onHome]);

  const href = (id: string) => (onHome ? `#${id}` : `/#${id}`);
  const pill = hovered ?? (onHome ? active : null);

  return (
    <header className="pointer-events-none fixed inset-x-0 top-0 z-50 flex justify-center px-3 pt-3 sm:pt-4">
      <motion.nav
        initial={{ y: -24, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className={`pointer-events-auto flex w-full max-w-[680px] items-center justify-between gap-2 rounded-full border py-1.5 pl-4 pr-1.5 backdrop-blur-xl transition-all duration-300 ${
          scrolled
            ? "border-line bg-white/80 shadow-card"
            : "border-transparent bg-white/60"
        }`}
        aria-label="Main"
      >
        <Link href="/" className="flex items-center" aria-label="Galih — home" onClick={() => setOpen(false)}>
          <LogoMark />
        </Link>

        <ul className="hidden items-center sm:flex" onMouseLeave={() => setHovered(null)}>
          {LINKS.map((l) => (
            <li key={l.id}>
              <a
                href={href(l.id)}
                onMouseEnter={() => setHovered(l.id)}
                className={`relative block rounded-full px-4 py-2 text-[14px] font-semibold transition-colors ${
                  pill === l.id ? "text-ink" : "text-muted hover:text-ink"
                }`}
              >
                {pill === l.id && (
                  <motion.span
                    layoutId="nav-pill"
                    className="absolute inset-0 -z-10 rounded-full bg-mist"
                    transition={{ type: "spring", stiffness: 420, damping: 34 }}
                  />
                )}
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-1">
          <a
            href={portfolioData.personal.resumeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group hidden items-center gap-1.5 rounded-full bg-ink px-4 py-2 text-[14px] font-semibold text-white transition-transform hover:scale-[1.03] active:scale-95 sm:inline-flex"
          >
            Resume
            <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </a>
          <button
            type="button"
            onClick={() => setOpen((o) => !o)}
            aria-expanded={open}
            aria-label={open ? "Close menu" : "Open menu"}
            className="flex h-10 w-10 items-center justify-center rounded-full bg-mist text-ink sm:hidden"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </motion.nav>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -8, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.98 }}
            transition={{ duration: 0.2 }}
            className="pointer-events-auto absolute inset-x-3 top-[72px] rounded-3xl border border-line bg-white/95 p-2 shadow-lift backdrop-blur-xl sm:hidden"
          >
            {LINKS.map((l) => (
              <a
                key={l.id}
                href={href(l.id)}
                onClick={() => setOpen(false)}
                className="block rounded-2xl px-4 py-3 text-lg font-semibold text-ink hover:bg-mist"
              >
                {l.label}
              </a>
            ))}
            <a
              href={portfolioData.personal.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-1 flex items-center justify-center gap-1.5 rounded-2xl bg-ink px-4 py-3 text-base font-semibold text-white"
            >
              Resume <ArrowUpRight className="h-4 w-4" />
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

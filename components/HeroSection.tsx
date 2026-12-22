"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useTheme } from "next-themes";
import { Sun, Moon, ArrowRight, ChevronDown, Menu, X, Mail } from "lucide-react";
import { portfolioData } from "@/data/portfolio";
import { TextGenerateEffect } from "@/components/TextGenerateEffect";
import { HauntedStage } from "@/components/HauntedStage";
import { Lanyard } from "@/components/Lanyard";

const navItems = [
  { label: "Home", href: "#hero", active: true },
  { label: "About", href: "#about" },
  { label: "Projects", href: "#projects" },
  { label: "Experience", href: "#experience" },
  { label: "Contact", href: "#contact" },
];

export function HeroSection() {
  const { personal } = portfolioData;
  const { resolvedTheme, setTheme } = useTheme();
  const [hoveredHeroTab, setHoveredHeroTab] = useState<string | null>(null);
  const [menuOpen, setMenuOpen] = useState(false);

  const toggleTheme = () => {
    setTheme(resolvedTheme === "dark" ? "light" : "dark");
  };

  return (
    <section
      id="hero"
      className="relative w-full min-h-screen min-h-[100svh] flex flex-col justify-between overflow-hidden"
    >
      {/* Background: original dark back-room scene with a flickering ceiling lamp */}
      <HauntedStage />

      {/* Hanging ID-card lanyard (drag to swing) */}
      <Lanyard
        photo="/images/galih.jpg"
        name="GALIH P."
        role="Backend & API Engineer"
        className="absolute z-20 top-0 right-[2%] sm:right-[8%] lg:right-[12%] h-[28svh] sm:h-[78vh] w-[150px] sm:w-[300px] lg:w-[340px]"
      />

      {/* TOP BAR (Full Width Header right on the background) */}
      <div className="relative z-30 flex items-center justify-between px-4 sm:px-10 lg:px-16 pt-5 sm:pt-8 md:pt-10">
        {/* Left: Minimalist Geometric Glyph Logo & Nav Links */}
        <div className="flex items-center gap-6 sm:gap-10 md:gap-12">
          <a href="#hero" className="group flex items-center" aria-label="Home">
            <svg
              className="h-8 w-8 text-slate-900 transition-transform group-hover:scale-105 dark:text-white dark:drop-shadow-[0_2px_8px_rgba(0,0,0,0.8)]"
              viewBox="0 0 32 32"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M16 4L28 26H22L16 14.5L10 26H4L16 4Z"
                fill="currentColor"
              />
              <polygon points="16,19 13,25 19,25" fill="#FB923C" />
            </svg>
          </a>

          {/* Navigation Links with Active Underline & Hover Glow Animation */}
          <nav
            className="hidden sm:flex items-center gap-7 md:gap-9 relative"
            onMouseLeave={() => setHoveredHeroTab(null)}
          >
            {navItems.map((item) => {
              const isHovered = hoveredHeroTab === item.label;
              return (
                <a
                  key={item.label}
                  href={item.href}
                  onMouseEnter={() => setHoveredHeroTab(item.label)}
                  className="relative group py-1.5 text-sm md:text-base font-semibold tracking-wide text-slate-800 hover:text-emerald-600 dark:text-white dark:drop-shadow-[0_2px_6px_rgba(0,0,0,0.85)] dark:hover:text-emerald-300 transition-colors flex items-center justify-center"
                >
                  <span className="relative z-10">{item.label}</span>

                  {/* Active Indicator Underline for Home */}
                  {item.active && (
                    <motion.span
                      layoutId="heroActiveUnderline"
                      className="absolute -bottom-1 left-0 right-0 h-[3px] bg-slate-900 rounded-full dark:bg-white dark:shadow-[0_0_12px_rgba(255,255,255,0.9)]"
                    />
                  )}

                  {/* Animated Hover Gliding Glow */}
                  {isHovered && !item.active && (
                    <motion.span
                      layoutId="heroHoverUnderline"
                      className="absolute -bottom-1 left-0 right-0 h-[2.5px] bg-emerald-400 rounded-full shadow-[0_0_10px_#FB923C]"
                      transition={{ type: "spring", stiffness: 400, damping: 30 }}
                    />
                  )}
                </a>
              );
            })}
          </nav>
        </div>

        {/* Right: IPB University Badge and Theme Toggle */}
        <div className="flex items-center gap-4">
          <div className="text-right hidden xs:block sm:block dark:drop-shadow-[0_2px_6px_rgba(0,0,0,0.9)]">
            <p className="font-display text-[11px] sm:text-xs font-black tracking-[0.22em] text-slate-900 dark:text-white uppercase">
              IPB UNIVERSITY
            </p>
            <p className="font-mono text-[9px] sm:text-[10px] tracking-widest text-emerald-600 dark:text-emerald-400 uppercase font-bold">
              SOFTWARE ENGINEERING
            </p>
          </div>

          {/* Thin divider between the campus label and the theme toggle */}
          <span className="hidden sm:block h-8 w-px bg-slate-400/50 dark:bg-white/30" aria-hidden="true" />

          {/* Theme Toggle Button */}
          <button
            type="button"
            onClick={toggleTheme}
            aria-label="Toggle Dark or Light Mode"
            className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-300 bg-white/80 text-emerald-600 shadow-md backdrop-blur-md transition-all hover:border-emerald-500 dark:border-white/40 dark:bg-black/60 dark:text-emerald-300 dark:shadow-xl dark:hover:border-white/80 dark:hover:text-white"
          >
            <Sun className="hidden h-4 w-4 dark:block" />
            <Moon className="block h-4 w-4 text-emerald-600 dark:hidden" />
          </button>

          {/* Mobile menu toggle (desktop links are inline) */}
          <button
            type="button"
            onClick={() => setMenuOpen((v) => !v)}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            className="flex sm:hidden h-9 w-9 items-center justify-center rounded-lg border border-slate-300 bg-white/80 text-slate-900 shadow-md backdrop-blur-md transition-all dark:border-white/40 dark:bg-black/60 dark:text-white dark:shadow-xl dark:hover:border-white/80"
          >
            {menuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>

        {/* Mobile dropdown menu */}
        <AnimatePresence>
          {menuOpen && (
            <motion.nav
              aria-label="Mobile navigation"
              initial={{ opacity: 0, y: -8, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -8, scale: 0.98 }}
              transition={{ duration: 0.18 }}
              className="absolute inset-x-4 top-full mt-3 origin-top rounded-2xl border border-slate-200 bg-white/95 p-2 shadow-2xl backdrop-blur-xl dark:border-white/15 dark:bg-[#09060f]/95 sm:hidden"
            >
              {navItems.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  onClick={() => setMenuOpen(false)}
                  className={`flex items-center justify-between rounded-xl px-4 py-3 text-base font-semibold transition-colors ${
                    item.active ? "bg-emerald-500/15 text-emerald-700 dark:text-emerald-300" : "text-slate-800 hover:bg-slate-100 hover:text-emerald-600 dark:text-white/90 dark:hover:bg-white/5 dark:hover:text-emerald-300"
                  }`}
                >
                  {item.label}
                  <ArrowRight className="h-4 w-4 opacity-50" />
                </a>
              ))}
              <p className="mt-1 border-t border-slate-200 px-4 pb-2 pt-3 font-mono text-[10px] font-bold uppercase tracking-[0.22em] text-emerald-600 dark:border-white/10 dark:text-emerald-400">
                IPB University · Software Engineering
              </p>
            </motion.nav>
          )}
        </AnimatePresence>
      </div>

      {/* MAIN HERO CONTENT (LEFT-ALIGNED TYPOGRAPHY & LORE BIO) */}
      <div className="relative z-30 mt-auto mb-4 sm:my-auto px-4 sm:px-10 lg:px-16 pt-24 sm:pt-6 pb-4 sm:pb-8 max-w-2xl lg:max-w-xl xl:max-w-2xl">
        {/* Availability Status Chip */}
        <motion.span
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.05 }}
          className="mb-4 sm:mb-5 inline-flex items-center gap-2 rounded-full border border-emerald-500/40 bg-white/70 px-3 py-1 font-mono text-[10px] sm:text-xs font-semibold uppercase tracking-wider text-emerald-700 backdrop-blur-md dark:border-emerald-400/40 dark:bg-black/50 dark:text-emerald-300"
        >
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
          </span>
          Open to Backend Internships
        </motion.span>

        {/* Giant Title: GALIH */}
        <TextGenerateEffect
          text="GALIH"
          as="h1"
          delay={0.1}
          className="neon-flicker font-pixel text-7xl sm:text-8xl md:text-9xl lg:text-[10rem] font-normal tracking-wide text-orange-600 dark:text-orange-100 uppercase leading-[0.8]"
        />

        {/* Subtitle: RADEN MAS GALIH PRADITYO */}
        <TextGenerateEffect
          text="Raden Mas Galih Pradityo"
          as="p"
          delay={0.25}
          className="mt-3 font-pixel text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-normal uppercase tracking-[0.12em] text-slate-900 dark:text-white dark:drop-shadow-[0_2px_10px_rgba(0,0,0,0.9)]"
        />

        {/* Specialist Tag */}
        <TextGenerateEffect
          text="Backend & API Architecture Specialist"
          as="p"
          delay={0.4}
          className="mt-1 font-mono text-xs sm:text-sm md:text-base font-bold tracking-widest text-emerald-600 uppercase dark:text-emerald-300 dark:drop-shadow-[0_2px_8px_rgba(0,0,0,0.9)]"
        />

        {/* Narrative Bio Paragraph */}
        <TextGenerateEffect
          text="Fifth-semester Software Engineering student at IPB University (GPA 3.80/4.00) focused on backend development, API design and database modeling."
          as="p"
          delay={0.55}
          className="mt-4 sm:mt-5 max-w-2xl text-sm sm:text-base md:text-lg leading-relaxed text-slate-700 font-normal dark:text-white dark:drop-shadow-[0_2px_10px_rgba(0,0,0,0.95)]"
        />

        {/* Primary Calls to Action */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="mt-6 sm:mt-8 flex flex-wrap items-center gap-3"
        >
          <a
            href="#projects"
            className="group inline-flex items-center gap-2 rounded-full bg-emerald-500 px-5 sm:px-6 py-2.5 sm:py-3 text-sm sm:text-base font-semibold text-[#1a0a00] shadow-lg shadow-emerald-500/30 transition-all hover:-translate-y-0.5 hover:bg-emerald-400"
          >
            View Projects
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
          </a>
          <a
            href="#contact"
            className="inline-flex items-center gap-2 rounded-full border border-slate-300 bg-white/70 px-5 sm:px-6 py-2.5 sm:py-3 text-sm sm:text-base font-semibold text-slate-900 backdrop-blur-md transition-all hover:-translate-y-0.5 hover:border-emerald-500 hover:text-emerald-600 dark:border-white/40 dark:bg-black/40 dark:text-white dark:hover:border-emerald-300 dark:hover:text-emerald-300"
          >
            <Mail className="h-4 w-4" />
            Get in Touch
          </a>
        </motion.div>
      </div>

      {/* BOTTOM BAR (Watermarks on Left) */}
      <div className="relative z-30 flex items-center justify-between px-4 sm:px-10 lg:px-16 pb-6 sm:pb-10">
        {/* Left Watermark / Handle */}
        <div className="flex items-center gap-3 dark:drop-shadow-[0_2px_8px_rgba(0,0,0,0.9)]">
          <a
            href={personal.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="font-mono text-xs sm:text-sm text-slate-700 hover:text-emerald-600 dark:text-white/90 dark:hover:text-emerald-300 transition-colors tracking-wide"
          >
            linkedin.com/in/galihpradityo
          </a>
        </div>

        {/* Right: Scroll Cue */}
        <a
          href="#about"
          aria-label="Scroll to About section"
          className="hidden sm:inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] text-slate-600 transition-colors hover:text-emerald-600 dark:text-white/80 dark:drop-shadow-[0_2px_8px_rgba(0,0,0,0.9)] dark:hover:text-emerald-300"
        >
          Scroll
          <ChevronDown className="h-4 w-4 animate-bounce" />
        </a>
      </div>
    </section>
  );
}

"use client";

import React, { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Github, Linkedin, Mail, MapPin, Plus } from "lucide-react";
import { portfolioData } from "@/data/portfolio";
import { POP, Reveal, ease } from "@/components/site/ui";

const EXP_COLORS = [POP.blue, POP.coral, POP.mint];

export function About() {
  const { personal, experience } = portfolioData;
  const [open, setOpen] = useState<string | null>(experience[0]?.id ?? null);

  return (
    <section id="about" className="bg-mist py-24 sm:py-32">
      <div className="mx-auto grid max-w-6xl gap-14 px-5 sm:px-6 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
        {/* Photo */}
        <Reveal className="relative mx-auto w-full max-w-[400px] lg:sticky lg:top-28 lg:self-start">
          <motion.div
            initial={{ rotate: -5 }}
            whileHover={{ rotate: 0, scale: 1.02 }}
            transition={{ type: "spring", stiffness: 200, damping: 18 }}
            className="relative aspect-[4/5] overflow-hidden rounded-[36px] bg-pop-blue shadow-lift ring-8 ring-white"
          >
            <Image
              src="/images/galih.jpg"
              alt={`Portrait of ${personal.name}`}
              fill
              sizes="400px"
              className="object-cover object-[50%_30%]"
            />
          </motion.div>

          <motion.span
            animate={{ y: [0, -8, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            className="absolute -right-3 top-10 rotate-6 rounded-full bg-pop-sun px-4 py-2 text-[14px] font-bold text-ink shadow-card sm:-right-8"
          >
            Backend nerd
          </motion.span>
          <motion.span
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
            className="absolute -left-3 bottom-16 -rotate-3 inline-flex items-center gap-1.5 rounded-full bg-white px-4 py-2 text-[14px] font-bold text-ink shadow-card sm:-left-8"
          >
            <MapPin className="h-4 w-4 text-pop-coral" />
            {personal.location.split(",")[0]}
          </motion.span>
        </Reveal>

        {/* Text */}
        <div>
          <Reveal>
            <h2 className="text-[2.6rem] font-extrabold leading-[1] tracking-[-0.04em] text-ink sm:text-6xl">
              Hey, I&apos;m Galih<span className="text-pop-blue">.</span>
            </h2>
            <p className="mt-6 text-lg leading-relaxed text-ink-2">
              {/* GPA already has its own card above, so drop it from the summary here */}
              {personal.summary.replace(/\s*\(GPA[^)]*\)/, "")}
            </p>
          </Reveal>

          <Reveal delay={0.1} className="mt-10">
            <h3 className="text-[13px] font-semibold uppercase tracking-[0.18em] text-muted">Beyond the code</h3>
            <ul className="mt-4 space-y-2.5">
              {experience.map((x, i) => {
                const isOpen = open === x.id;
                const color = EXP_COLORS[i % EXP_COLORS.length];
                return (
                  <li key={x.id} className="overflow-hidden rounded-3xl bg-white shadow-[0_1px_2px_rgba(17,17,20,0.04)]">
                    <button
                      type="button"
                      onClick={() => setOpen(isOpen ? null : x.id)}
                      aria-expanded={isOpen}
                      className="flex w-full items-center gap-4 px-5 py-4 text-left sm:px-6"
                    >
                      <span
                        className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl text-[15px] font-extrabold text-white"
                        style={{ backgroundColor: color }}
                      >
                        {x.organization
                          .split(" ")
                          .filter((w) => /^[A-Z]/.test(w))
                          .slice(0, 2)
                          .map((w) => w[0])
                          .join("")}
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="block text-[16px] font-bold text-ink">{x.role}</span>
                        <span className="block truncate text-[14px] text-muted">
                          {x.organization} · {x.period}
                        </span>
                      </span>
                      <motion.span
                        animate={{ rotate: isOpen ? 45 : 0 }}
                        className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-mist text-ink"
                      >
                        <Plus className="h-4 w-4" />
                      </motion.span>
                    </button>
                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.35, ease }}
                        >
                          <div className="px-5 pb-5 sm:px-6 sm:pl-[84px]">
                            <p className="text-[15px] leading-relaxed text-ink-2">{x.description}</p>
                            <ul className="mt-3 space-y-2">
                              {x.highlights.map((h) => (
                                <li key={h} className="flex gap-2.5 text-[14px] leading-relaxed text-muted">
                                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full" style={{ backgroundColor: color }} />
                                  {h}
                                </li>
                              ))}
                            </ul>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </li>
                );
              })}
            </ul>
          </Reveal>

          <Reveal delay={0.15} className="mt-8 flex flex-wrap items-center gap-2">
            {[
              { href: `mailto:${personal.email}`, label: personal.email, Icon: Mail },
              { href: personal.linkedin, label: "LinkedIn", Icon: Linkedin },
              { href: personal.github, label: "GitHub", Icon: Github },
            ].map(({ href, label, Icon }) => (
              <a
                key={label}
                href={href}
                target={href.startsWith("mailto") ? undefined : "_blank"}
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2.5 text-[14px] font-semibold text-ink ring-1 ring-line transition-all hover:-translate-y-0.5 hover:ring-ink/25"
              >
                <Icon className="h-4 w-4" /> {label}
              </a>
            ))}
            <a
              href={personal.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-1.5 rounded-full bg-ink px-4 py-2.5 text-[14px] font-semibold text-white transition-transform hover:scale-[1.03]"
            >
              Read my CV
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </a>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

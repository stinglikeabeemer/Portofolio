"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Check, Copy, Github, Linkedin } from "lucide-react";
import { portfolioData } from "@/data/portfolio";
import { POP, Reveal } from "@/components/site/ui";
import { Blob } from "@/components/site/Blob";

export function Contact() {
  const { personal } = portfolioData;
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(personal.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      window.location.href = `mailto:${personal.email}`;
    }
  };

  return (
    <section id="contact" className="relative overflow-hidden pb-28 pt-8 sm:pb-36">
      <div className="mx-auto flex max-w-4xl flex-col items-center px-5 text-center">
        <Reveal className="flex flex-col items-center">
          <Blob size={120} wave className="mb-4" label="Colokan the blob, waving hello" />
          <span className="inline-flex items-center gap-2 rounded-full bg-white px-3 py-1 text-[13px] font-semibold text-ink-2 ring-1 ring-line">
            <span className="h-2 w-2 rounded-full bg-pop-mint" />
            Open for a backend internship
          </span>
          <h2 className="mt-6 text-[clamp(2.8rem,8vw,6rem)] font-extrabold leading-[0.95] tracking-[-0.05em] text-ink">
            Let&apos;s build
            <br />
            something{" "}
            <span className="relative inline-block">
              <span className="relative z-10">solid</span>
              <motion.span
                aria-hidden="true"
                initial={{ scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
                className="absolute inset-x-[-0.05em] bottom-[0.08em] z-0 h-[0.3em] origin-left rounded-full"
                style={{ backgroundColor: `${POP.sun}` }}
              />
            </span>
            <span className="text-pop-coral">.</span>
          </h2>
          <p className="mt-6 max-w-lg text-lg leading-relaxed text-muted">
            Got an internship, a project or a question about one of my builds? My inbox is open.
          </p>
        </Reveal>

        <Reveal delay={0.15} className="mt-10 flex w-full flex-col items-center gap-3">
          <div className="flex w-full max-w-md items-center gap-1 rounded-full bg-mist p-1.5 ring-1 ring-line">
            <a
              href={`mailto:${personal.email}`}
              className="min-w-0 flex-1 truncate px-4 text-left text-[15px] font-semibold text-ink sm:text-base"
            >
              {personal.email}
            </a>
            <button
              type="button"
              onClick={copy}
              className="relative inline-flex h-11 shrink-0 items-center gap-1.5 overflow-hidden rounded-full bg-ink px-5 text-[14px] font-semibold text-white transition-transform active:scale-95"
            >
              <AnimatePresence mode="wait" initial={false}>
                <motion.span
                  key={copied ? "done" : "copy"}
                  initial={{ y: 14, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  exit={{ y: -14, opacity: 0 }}
                  transition={{ duration: 0.18 }}
                  className="inline-flex items-center gap-1.5"
                >
                  {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
                  {copied ? "Copied" : "Copy"}
                </motion.span>
              </AnimatePresence>
            </button>
          </div>

          <div className="mt-2 flex flex-wrap justify-center gap-2">
            {[
              { href: personal.linkedin, label: "LinkedIn", Icon: Linkedin },
              { href: personal.github, label: "GitHub", Icon: Github },
              { href: personal.resumeUrl, label: "Resume", Icon: ArrowUpRight },
            ].map(({ href, label, Icon }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full px-4 py-2 text-[15px] font-semibold text-pop-blue transition-colors hover:bg-mist"
              >
                <Icon className="h-4 w-4" />
                {label}
              </a>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useScroll, useSpring } from "framer-motion";
import { ArrowLeft, ArrowRight, ArrowUpRight, Github } from "lucide-react";
import { ProjectItem, portfolioData } from "@/data/portfolio";
import { ProjectGallery } from "@/components/ProjectGallery";
import { Reveal, accentFor, ease } from "@/components/site/ui";
import { TechLogo } from "@/components/site/TechLogo";

function thumbOf(p: ProjectItem) {
  return p.gallery?.find((g) => g.kind !== "figure")?.src ?? p.image;
}

export function ProjectDetailView({ project }: { project: ProjectItem }) {
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 140, damping: 30, mass: 0.3 });
  const color = accentFor(project.id);

  const allProjects = portfolioData.projects;
  const currentIndex = allProjects.findIndex((p) => p.id === project.id);
  const isSide = currentIndex === -1;
  const prevProject = allProjects[(currentIndex - 1 + allProjects.length) % allProjects.length];
  const nextProject = allProjects[(currentIndex + 1) % allProjects.length];

  // Main projects use a dark illustrated SVG cover; side projects use a light raster figure.
  const coverIsSvg = project.image.endsWith(".svg");

  const facts = [
    { label: "Role", value: project.role },
    { label: "Timeline", value: project.period },
    { label: "Type", value: project.category },
  ];

  return (
    <main className="relative pb-24">
      <motion.div
        style={{ scaleX: progress, backgroundColor: color }}
        className="fixed inset-x-0 top-0 z-[60] h-[3px] origin-left"
      />

      {/* ── HERO ─────────────────────────────────────────── */}
      <section className="relative overflow-hidden pt-28 sm:pt-36">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-20 left-1/2 h-[420px] w-[900px] -translate-x-1/2 rounded-full opacity-50 blur-3xl"
          style={{ background: `radial-gradient(closest-side, ${color}22, transparent)` }}
        />
        <div className="relative mx-auto max-w-6xl px-5 sm:px-6">
          <Link
            href="/#work"
            className="group inline-flex items-center gap-1.5 rounded-full bg-mist px-3.5 py-2 text-[14px] font-semibold text-ink-2 transition-colors hover:text-ink"
          >
            <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-0.5" />
            All work
          </Link>

          <div className="mt-8 grid gap-10 lg:grid-cols-12 lg:gap-12">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease }}
              className="lg:col-span-8"
            >
              <p className="flex items-center gap-2 text-[14px] font-semibold text-muted">
                <span className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: color }} />
                {isSide
                  ? "Side project · Case study"
                  : `Case study ${currentIndex + 1} of ${allProjects.length}`}
              </p>
              <h1 className="mt-4 text-[clamp(2.8rem,8vw,5.5rem)] font-extrabold leading-[0.95] tracking-[-0.05em] text-ink">
                {project.title}
                <span style={{ color }}>.</span>
              </h1>
              <p className="mt-4 text-xl font-semibold tracking-[-0.01em] text-ink-2 sm:text-2xl">{project.subtitle}</p>
              <p className="mt-5 max-w-2xl text-lg leading-relaxed text-muted">{project.description}</p>

              {(project.githubUrl || project.liveUrl) && (
                <div className="mt-8 flex flex-wrap gap-3">
                  {project.githubUrl && (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group inline-flex items-center gap-2 rounded-full bg-ink px-6 py-3 text-[15px] font-semibold text-white transition-transform hover:scale-[1.03]"
                    >
                      <Github className="h-4 w-4" />
                      View repository
                      <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                    </a>
                  )}
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-[15px] font-semibold text-ink ring-1 ring-line transition-all hover:ring-ink/30"
                    >
                      Live app
                      <ArrowUpRight className="h-4 w-4" />
                    </a>
                  )}
                </div>
              )}
            </motion.div>

            <motion.aside
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.1, ease }}
              className="lg:col-span-4 lg:pt-10"
            >
              <dl className="grid grid-cols-1 gap-2 sm:grid-cols-3 lg:grid-cols-1">
                {facts.map((f) => (
                  <div key={f.label} className="rounded-3xl bg-mist px-5 py-4">
                    <dt className="text-[12px] font-semibold uppercase tracking-[0.14em] text-muted">{f.label}</dt>
                    <dd className="mt-1 text-[15px] font-bold text-ink">{f.value}</dd>
                  </div>
                ))}
              </dl>
              <div className="mt-2 rounded-3xl px-5 py-4" style={{ backgroundColor: `${color}12` }}>
                <p className="text-[12px] font-semibold uppercase tracking-[0.14em]" style={{ color }}>
                  Key focus
                </p>
                <p className="mt-1 text-[15px] font-medium leading-relaxed text-ink-2">{project.featureHighlight}</p>
              </div>
            </motion.aside>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-6xl px-5 sm:px-6">
        {/* ── SYSTEM OVERVIEW ───────────────────────────────── */}
        {/* The illustrated .svg covers belong to the old night-shift theme, so only raster figures show here. */}
        {!coverIsSvg && (
        <motion.figure
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease }}
          className={`mt-14 overflow-hidden rounded-[36px] p-3 sm:mt-20 sm:p-4 ${coverIsSvg ? "bg-[#0c0817]" : "bg-mist"}`}
        >
          <div className={`relative overflow-hidden rounded-[28px] ${coverIsSvg ? "" : "bg-white"} p-3 sm:p-8`}>
            <div className="relative mx-auto aspect-[16/9] w-full max-w-4xl">
              <Image
                src={project.image}
                alt={`${project.title} system overview`}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 900px"
                className="object-contain"
              />
            </div>
          </div>
          <figcaption
            className={`px-3 pb-1 pt-3 text-[13px] font-semibold ${coverIsSvg ? "text-white/60" : "text-muted"}`}
          >
            System overview
          </figcaption>
        </motion.figure>
        )}

        {/* ── DOCUMENTATION GALLERY ─────────────────────────── */}
        {project.gallery && project.gallery.length > 0 && (
          <div className="mt-24 sm:mt-32">
            <ProjectGallery items={project.gallery} projectTitle={project.title} accent={color} />
          </div>
        )}

        {/* ── HIGHLIGHTS + STACK ────────────────────────────── */}
        <div className="mt-24 grid gap-12 sm:mt-32 lg:grid-cols-12">
          <section className="lg:col-span-8">
            <Reveal>
              <h2 className="text-4xl font-extrabold leading-[1.02] tracking-[-0.04em] text-ink sm:text-5xl">
                What I built<span style={{ color }}>.</span>
              </h2>
              <p className="mt-3 text-lg text-muted">And how the pieces fit together.</p>
            </Reveal>
            <ol className="mt-10 space-y-3">
              {project.architectureHighlights.map((h, i) => (
                <Reveal
                  as="li"
                  key={i}
                  delay={Math.min(i, 4) * 0.06}
                  className="flex gap-5 rounded-[28px] bg-mist p-5 sm:p-6"
                >
                  <span
                    className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl text-[15px] font-extrabold text-white"
                    style={{ backgroundColor: color }}
                  >
                    {i + 1}
                  </span>
                  <p className="pt-1.5 text-[16px] leading-relaxed text-ink-2">{h}</p>
                </Reveal>
              ))}
            </ol>
          </section>

          <Reveal className="lg:col-span-4">
            <div className="rounded-[28px] bg-white p-6 ring-1 ring-line lg:sticky lg:top-28">
              <h3 className="flex items-center justify-between text-[13px] font-semibold uppercase tracking-[0.14em] text-muted">
                Tech stack
                <span className="rounded-full bg-mist px-2.5 py-0.5 text-ink">{project.techStack.length}</span>
              </h3>
              <ul className="mt-5 grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-2">
                {project.techStack.map((t, i) => (
                  <motion.li
                    key={t}
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: i * 0.04, ease }}
                    className="flex items-center gap-2.5 rounded-2xl bg-mist p-2 pr-3 transition-colors hover:bg-line/70"
                  >
                    <TechLogo tech={t} />
                    <span className="min-w-0 text-[13px] font-semibold leading-tight text-ink-2">{t}</span>
                  </motion.li>
                ))}
              </ul>
              {project.githubUrl && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group mt-6 flex items-center justify-between rounded-2xl bg-mist px-4 py-3 text-[14px] font-semibold text-ink transition-colors hover:bg-line"
                >
                  <span className="flex items-center gap-2">
                    <Github className="h-4 w-4" /> Source code
                  </span>
                  <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </a>
              )}
            </div>
          </Reveal>
        </div>

        {/* ── PREV / NEXT ───────────────────────────────────── */}
        <nav aria-label="More projects" className="mt-24 sm:mt-32">
          <h2 className="text-3xl font-extrabold tracking-[-0.03em] text-ink">Keep exploring.</h2>
          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            {[
              { p: prevProject, label: "Previous", dir: "prev" as const },
              { p: nextProject, label: "Next", dir: "next" as const },
            ].map(({ p, label, dir }) => (
              <Link
                key={dir}
                href={`/projects/${p.id}`}
                className="group overflow-hidden rounded-[28px] bg-mist p-3 transition-all duration-500 hover:-translate-y-1 hover:shadow-lift"
              >
                <div className="relative aspect-[16/9] overflow-hidden rounded-[20px] bg-white">
                  <Image
                    src={thumbOf(p)}
                    alt=""
                    fill
                    sizes="(max-width: 640px) 100vw, 560px"
                    className="object-cover object-top transition-transform duration-700 group-hover:scale-[1.04]"
                  />
                </div>
                <div className="flex items-center justify-between gap-3 px-2 pb-1 pt-4">
                  <div className="min-w-0">
                    <p className="flex items-center gap-1.5 text-[13px] font-semibold text-muted">
                      {dir === "prev" && <ArrowLeft className="h-3.5 w-3.5" />}
                      {label}
                      {dir === "next" && <ArrowRight className="h-3.5 w-3.5" />}
                    </p>
                    <p className="truncate text-xl font-extrabold tracking-[-0.02em] text-ink">{p.title}</p>
                  </div>
                  <span
                    className="h-3 w-3 shrink-0 rounded-full transition-transform group-hover:scale-150"
                    style={{ backgroundColor: accentFor(p.id) }}
                  />
                </div>
              </Link>
            ))}
          </div>
        </nav>
      </div>
    </main>
  );
}

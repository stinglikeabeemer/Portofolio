"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useScroll, useSpring } from "framer-motion";
import { ArrowRight, ChevronLeft, ChevronRight, Github, Glasses, Database, MapPinned } from "lucide-react";
import { portfolioData, type ProjectItem, type SideProjectItem } from "@/data/portfolio";
import { CardShots } from "@/components/CardShots";
import { POP, Reveal, SectionHead, accentFor } from "@/components/site/ui";

export function Work() {
  const { projects, sideProjects } = portfolioData;
  const track = useRef<HTMLDivElement>(null);
  const [edges, setEdges] = useState({ start: true, end: false });
  const { scrollXProgress } = useScroll({ container: track });
  const progress = useSpring(scrollXProgress, { stiffness: 200, damping: 30 });

  const update = useCallback(() => {
    const el = track.current;
    if (!el) return;
    setEdges({ start: el.scrollLeft < 8, end: el.scrollLeft + el.clientWidth > el.scrollWidth - 8 });
  }, []);

  useEffect(() => {
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, [update]);

  const scrollBy = (dir: 1 | -1) => {
    const el = track.current;
    if (!el) return;
    const card = el.querySelector<HTMLElement>("[data-card]");
    el.scrollBy({ left: dir * ((card?.offsetWidth ?? 520) + 20), behavior: "smooth" });
  };

  const arrows = (
    <div className="hidden gap-2 sm:flex">
      {[
        { dir: -1 as const, Icon: ChevronLeft, label: "Previous projects", disabled: edges.start },
        { dir: 1 as const, Icon: ChevronRight, label: "Next projects", disabled: edges.end },
      ].map(({ dir, Icon, label, disabled }) => (
        <button
          key={dir}
          type="button"
          aria-label={label}
          disabled={disabled}
          onClick={() => scrollBy(dir)}
          className="flex h-11 w-11 items-center justify-center rounded-full bg-white text-ink shadow-card ring-1 ring-line transition-all hover:scale-105 disabled:cursor-default disabled:opacity-35 disabled:hover:scale-100"
        >
          <Icon className="h-5 w-5" />
        </button>
      ))}
    </div>
  );

  return (
    <section id="work" className="bg-mist py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-5 sm:px-6">
        <SectionHead
          eyebrow="Selected work"
          title={
            <>
              Things I&apos;ve built<span className="text-pop-coral">.</span>
            </>
          }
          lead="Six projects, from AI-assisted healthcare to WebGIS, each with screenshots and a write-up of how the backend fits together."
          color={POP.coral}
          action={arrows}
        />
      </div>

      <div
        ref={track}
        onScroll={update}
        className="no-scrollbar mt-12 flex snap-x snap-mandatory gap-5 overflow-x-auto pb-6 pt-2 [scroll-padding-inline:max(1.25rem,calc((100vw-72rem)/2+1.5rem))] [padding-inline:max(1.25rem,calc((100vw-72rem)/2+1.5rem))]"
      >
        {projects.map((p, i) => (
          <ProjectTile key={p.id} project={p} index={i} />
        ))}
      </div>

      <div className="mx-auto mt-4 max-w-6xl px-5 sm:px-6">
        <div className="h-1 w-full overflow-hidden rounded-full bg-black/[0.06]">
          <motion.div style={{ scaleX: progress }} className="h-full origin-left rounded-full bg-ink" />
        </div>
      </div>

      <div className="mx-auto mt-24 max-w-6xl px-5 sm:px-6">
        <Reveal>
          <h3 className="text-3xl font-extrabold tracking-[-0.03em] text-ink sm:text-4xl">Also on the bench.</h3>
          <p className="mt-2 max-w-lg text-lg text-muted">Coursework that went further than it had to.</p>
        </Reveal>
        <div className="mt-8 grid gap-5 lg:grid-cols-2">
          {sideProjects.map((s, i) => (
            <SideTile key={s.id} side={s} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}

function ProjectTile({ project, index }: { project: ProjectItem; index: number }) {
  const shots = (project.gallery ?? []).filter((g) => g.kind !== "figure");
  const color = accentFor(project.id);
  const extra = project.techStack.length - 4;

  return (
    <motion.article
      data-card
      initial={{ opacity: 0, x: 60 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.7, delay: Math.min(index, 3) * 0.08, ease: [0.22, 1, 0.36, 1] }}
      className="group flex w-[86vw] max-w-[560px] shrink-0 snap-start flex-col rounded-[32px] bg-white p-3 shadow-card transition-shadow duration-500 hover:shadow-lift sm:w-[540px]"
    >
      <div className="relative aspect-[16/10] overflow-hidden rounded-[24px] bg-mist">
        {shots.length > 0 ? (
          <CardShots shots={shots} title={project.title} href={`/projects/${project.id}`} />
        ) : (
          <Image src={project.image} alt="" fill sizes="540px" className="object-contain" />
        )}
      </div>

      <div className="flex flex-1 flex-col px-3 pb-3 pt-5 sm:px-4">
        <p className="flex items-center gap-2 text-[13px] font-semibold text-muted">
          <span className="h-2 w-2 rounded-full" style={{ backgroundColor: color }} />
          {project.category}
          <span className="text-line">•</span>
          {project.period}
        </p>
        <h3 className="mt-2 text-[1.75rem] font-extrabold leading-tight tracking-[-0.03em] text-ink">{project.title}</h3>
        <p className="mt-1 text-[15px] font-medium text-ink-2">{project.subtitle}</p>
        <p className="mt-3 line-clamp-3 text-[15px] leading-relaxed text-muted">{project.shortDescription}</p>

        <ul className="mt-4 flex flex-wrap gap-1.5">
          {project.techStack.slice(0, 4).map((t) => (
            <li key={t} className="rounded-full bg-mist px-2.5 py-1 text-[12px] font-semibold text-ink-2">
              {t}
            </li>
          ))}
          {extra > 0 && (
            <li className="rounded-full px-2 py-1 text-[12px] font-semibold text-muted">+{extra}</li>
          )}
        </ul>

        <div className="mt-auto flex items-center gap-3 pt-6">
          <Link
            href={`/projects/${project.id}`}
            className="group/btn inline-flex items-center gap-1.5 rounded-full px-5 py-2.5 text-[14px] font-semibold text-white transition-transform hover:scale-[1.03] active:scale-95"
            style={{ backgroundColor: POP.blue }}
          >
            Learn more
            <ArrowRight className="h-4 w-4 transition-transform group-hover/btn:translate-x-0.5" />
          </Link>
          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-[14px] font-semibold text-pop-blue hover:underline"
            >
              <Github className="h-4 w-4" /> Code
            </a>
          )}
        </div>
      </div>
    </motion.article>
  );
}

const SIDE_ICON = { map: MapPinned, ar: Glasses, data: Database } as const;

function SideTile({ side, index }: { side: SideProjectItem; index: number }) {
  const color = accentFor(side.id);
  const Icon = SIDE_ICON[side.icon];
  const shots = side.detail?.gallery.filter((g) => g.kind !== "figure") ?? [];
  const href = side.detail ? `/projects/${side.id}` : null;

  return (
    <Reveal delay={index * 0.1} className="flex flex-col overflow-hidden rounded-[32px] bg-white p-3 shadow-card">
      <div className="relative aspect-[16/9] overflow-hidden rounded-[24px]" style={{ backgroundColor: `${color}14` }}>
        {shots.length > 0 && href ? (
          <div className="group absolute inset-0">
            <CardShots shots={shots} title={side.title} href={href} />
          </div>
        ) : (
          <div className="absolute inset-0 flex items-center justify-center">
            <motion.div
              animate={{ y: [0, -10, 0], rotate: [0, -4, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
              className="flex h-24 w-24 items-center justify-center rounded-[28px] text-white shadow-lift"
              style={{ backgroundColor: color }}
            >
              <Icon className="h-11 w-11" />
            </motion.div>
            <span className="absolute left-[18%] top-[24%] h-4 w-4 rounded-full bg-pop-sun" />
            <span className="absolute bottom-[22%] right-[20%] h-6 w-6 rounded-full border-4 border-pop-blue" />
            <span className="absolute right-[30%] top-[18%] h-3 w-8 rounded-full bg-pop-mint" />
          </div>
        )}
      </div>
      <div className="flex flex-1 flex-col px-3 pb-3 pt-5 sm:px-4">
        <p className="flex items-center gap-2 text-[13px] font-semibold text-muted">
          <span className="h-2 w-2 rounded-full" style={{ backgroundColor: color }} />
          {side.category}
          <span className="text-line">•</span>
          {side.period}
        </p>
        <h4 className="mt-2 text-2xl font-extrabold leading-tight tracking-[-0.03em] text-ink">{side.title}</h4>
        <p className="mt-1 text-[15px] font-medium text-ink-2">{side.subtitle}</p>
        <p className="mt-3 line-clamp-3 text-[15px] leading-relaxed text-muted">{side.highlights[0]}</p>
        <ul className="mt-4 flex flex-wrap gap-1.5">
          {side.tools.slice(0, 5).map((t) => (
            <li key={t} className="rounded-full bg-mist px-2.5 py-1 text-[12px] font-semibold text-ink-2">
              {t}
            </li>
          ))}
        </ul>
        {href && (
          <Link
            href={href}
            className="group/btn mt-6 inline-flex w-fit items-center gap-1.5 text-[15px] font-semibold text-pop-blue"
          >
            See the case study
            <ArrowRight className="h-4 w-4 transition-transform group-hover/btn:translate-x-1" />
          </Link>
        )}
      </div>
    </Reveal>
  );
}

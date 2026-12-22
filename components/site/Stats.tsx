"use client";

import React, { useEffect, useRef, useState } from "react";
import { animate, useInView, useReducedMotion } from "framer-motion";
import { portfolioData } from "@/data/portfolio";
import { POP, Reveal } from "@/components/site/ui";

function CountUp({ to, decimals = 0 }: { to: number; decimals?: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.6 });
  const reduce = useReducedMotion();
  const [value, setValue] = useState(reduce ? to : 0);

  useEffect(() => {
    if (!inView || reduce) return;
    const controls = animate(0, to, {
      duration: 1.4,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (v) => setValue(v),
    });
    return () => controls.stop();
  }, [inView, reduce, to]);

  return <span ref={ref}>{value.toFixed(decimals)}</span>;
}

export function Stats() {
  const { personal, projects, sideProjects, achievements } = portfolioData;
  const gpa = parseFloat(personal.education.gpa);

  const stats = [
    { value: <CountUp to={gpa} decimals={2} />, label: "GPA at IPB University", color: POP.blue },
    { value: <CountUp to={projects.length + sideProjects.length} />, label: "Projects built & documented", color: POP.coral },
    { value: <CountUp to={achievements.length} />, label: "Awards & recognitions", color: POP.sun },
    {
      value: (
        <>
          <CountUp to={1} />M
        </>
      ),
      label: "Rows in my largest data pipeline",
      sub: "PySpark · Parquet",
      color: POP.mint,
    },
  ];

  return (
    <section aria-label="At a glance" className="px-4 sm:px-6">
      <div className="mx-auto grid max-w-6xl grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
        {stats.map((s, i) => (
          <Reveal key={s.label} delay={i * 0.08} className="rounded-[28px] bg-mist p-6 sm:p-7">
            <span className="block h-1.5 w-8 rounded-full" style={{ backgroundColor: s.color }} />
            <p className="mt-5 text-5xl font-extrabold tracking-[-0.05em] text-ink sm:text-6xl">{s.value}</p>
            <p className="mt-2 text-[15px] font-medium leading-snug text-muted">{s.label}</p>
            {s.sub && <p className="mt-1 text-[13px] font-semibold text-ink-2">{s.sub}</p>}
          </Reveal>
        ))}
      </div>
    </section>
  );
}

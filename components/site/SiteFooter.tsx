import Link from "next/link";
import { portfolioData } from "@/data/portfolio";
import { LogoMark } from "@/components/site/LogoMark";

export function SiteFooter() {
  const { personal } = portfolioData;
  const year = new Date().getFullYear();

  const cols = [
    {
      title: "Site",
      links: [
        { label: "Work", href: "/#work" },
        { label: "Toolbox", href: "/#toolbox" },
        { label: "About", href: "/#about" },
        { label: "Contact", href: "/#contact" },
      ],
    },
    {
      title: "Projects",
      links: portfolioData.projects.slice(0, 4).map((p) => ({ label: p.title, href: `/projects/${p.id}` })),
    },
    {
      title: "Elsewhere",
      links: [
        { label: "LinkedIn", href: personal.linkedin },
        { label: "GitHub", href: personal.github },
        { label: "Resume", href: personal.resumeUrl },
        { label: "Email", href: `mailto:${personal.email}` },
      ],
    },
  ];

  return (
    <footer className="border-t border-line bg-mist">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-14 sm:px-6 md:grid-cols-[1.4fr_repeat(3,1fr)]">
        <div>
          <LogoMark className="text-[28px]" />
          <p className="mt-3 max-w-xs text-[14px] leading-relaxed text-muted">
            {personal.name}. Backend & API engineering, built in {personal.location.split(",")[0]}.
          </p>
        </div>
        {cols.map((c) => (
          <div key={c.title}>
            <p className="text-[13px] font-semibold text-ink">{c.title}</p>
            <ul className="mt-3 space-y-2">
              {c.links.map((l) => {
                const external = l.href.startsWith("http") || l.href.startsWith("mailto") || l.href.endsWith(".pdf");
                return (
                  <li key={l.label}>
                    {external ? (
                      <a
                        href={l.href}
                        target={l.href.startsWith("mailto") ? undefined : "_blank"}
                        rel="noopener noreferrer"
                        className="text-[14px] text-muted transition-colors hover:text-ink"
                      >
                        {l.label}
                      </a>
                    ) : (
                      <Link href={l.href} className="text-[14px] text-muted transition-colors hover:text-ink">
                        {l.label}
                      </Link>
                    )}
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </div>
      <div className="mx-auto flex max-w-6xl flex-col gap-2 border-t border-line px-5 py-6 text-[13px] text-muted sm:flex-row sm:justify-between sm:px-6">
        <p>© {year} {personal.name}. All rights reserved.</p>
        <p>Designed & built with Next.js, Tailwind and Framer Motion.</p>
      </div>
    </footer>
  );
}

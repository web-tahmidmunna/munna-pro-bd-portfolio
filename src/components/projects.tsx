"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { projects, type Project } from "@/content/site";
import { ease, SectionHeader } from "./reveal";

const spans = [
  "sm:col-span-1 lg:col-span-3",
  "sm:col-span-1 lg:col-span-3",
  "sm:col-span-1 lg:col-span-2",
  "sm:col-span-1 lg:col-span-2",
  "sm:col-span-2 lg:col-span-2",
];

function onMove(e: React.PointerEvent<HTMLElement>) {
  const r = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty("--mx", `${e.clientX - r.left}px`);
  e.currentTarget.style.setProperty("--my", `${e.clientY - r.top}px`);
}

function CardBody({ project, index }: { project: Project; index: number }) {
  const host = project.url ? new URL(project.url).hostname.replace(/^www\./, "") : null;
  return (
    <>
      {/* pointer glow */}
      <span
        aria-hidden
        className="pointer-events-none absolute inset-0 rounded-[inherit] opacity-0 transition-opacity duration-500 group-hover:opacity-100"
        style={{
          background:
            "radial-gradient(420px circle at var(--mx, 50%) var(--my, 50%), var(--blue-soft), transparent 60%)",
        }}
      />
      <div className="relative flex items-start justify-between gap-4">
        <span className="label text-faint">{String(index + 1).padStart(2, "0")}</span>
        {project.url && (
          <span className="grid size-9 place-items-center rounded-full border border-line-strong transition-all duration-300 group-hover:border-orange group-hover:bg-orange group-hover:text-white">
            <ArrowUpRight
              aria-hidden
              className="size-4 transition-transform duration-300 group-hover:-translate-y-px group-hover:translate-x-px"
              strokeWidth={2}
            />
          </span>
        )}
      </div>

      <div className="relative mt-12 sm:mt-16">
        <p className="label text-orange">{project.role}</p>
        <h3 className="mt-3 font-display text-[1.75rem] font-semibold leading-none tracking-[-0.035em] sm:text-[2rem]">
          {project.name}
        </h3>
        <p className="mt-3 max-w-[36ch] text-[0.9375rem] leading-relaxed text-muted">{project.outcome}</p>
        {host && (
          <p className="mt-5 font-mono text-xs text-faint transition-colors group-hover:text-fg">{host}</p>
        )}
      </div>
    </>
  );
}

export function Projects() {
  return (
    <section id="projects" aria-labelledby="projects-title" className="relative py-20 sm:py-28">
      <div className="container-x">
        <SectionHeader
          id="projects-title"
          index="02"
          label="Projects"
          title="Platforms built for students."
          aside={<span className="label">{String(projects.length).padStart(2, "0")} projects</span>}
        />

        <ul className="grid gap-3 sm:grid-cols-2 sm:gap-4 lg:grid-cols-6">
          {projects.map((p, i) => {
            const cls = `group relative flex h-full flex-col justify-between overflow-hidden rounded-3xl border border-line bg-surface p-6 transition-[transform,border-color,box-shadow] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1 hover:border-line-strong hover:shadow-card sm:p-7`;
            return (
              <motion.li
                key={p.name}
                className={spans[i % spans.length]}
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "0px 0px -10% 0px" }}
                transition={{ duration: 0.8, ease, delay: (i % 3) * 0.08 }}
              >
                {p.url ? (
                  <a
                    href={p.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    onPointerMove={onMove}
                    className={cls}
                  >
                    <CardBody project={p} index={i} />
                    <span className="sr-only"> (opens in a new tab)</span>
                  </a>
                ) : (
                  <article onPointerMove={onMove} className={cls}>
                    <CardBody project={p} index={i} />
                  </article>
                )}
              </motion.li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}

"use client";

import { motion } from "framer-motion";
import { certificates, skills } from "@/content/site";
import { ease, Reveal, SectionHeader } from "./reveal";

export function Achievements() {
  return (
    <section id="achievements" aria-labelledby="achievements-title" className="relative py-20 sm:py-28">
      <div className="container-x">
        <SectionHeader
          id="achievements-title"
          index="03"
          label="Achievements"
          title="Learning, on the record."
          aside={
            <span className="label">{String(certificates.length).padStart(2, "0")} certificates</span>
          }
        />

        <ul className="border-t border-line">
          {certificates.map((c, i) => (
            <motion.li
              key={`${c.name}-${c.year}`}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "0px 0px -8% 0px" }}
              transition={{ duration: 0.6, ease, delay: Math.min(i, 4) * 0.04 }}
              className="group grid grid-cols-[3.25rem_1fr] items-baseline gap-x-4 border-b border-line py-5 sm:grid-cols-[5rem_1fr_auto] sm:gap-x-6 sm:py-6"
            >
              <span className="font-mono text-xs text-faint transition-colors duration-300 group-hover:text-orange">
                {c.year}
              </span>
              <span className="font-display text-[1.0625rem] font-medium leading-snug tracking-[-0.015em] transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-1 sm:text-xl">
                {c.name}
              </span>
              <span className="col-start-2 mt-1 text-sm text-muted sm:col-start-3 sm:mt-0 sm:text-right">
                {c.issuer}
              </span>
            </motion.li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function Skills() {
  return (
    <section aria-labelledby="skills-title" className="relative py-16 sm:py-24">
      <div className="container-x grid gap-10 lg:grid-cols-12">
        <Reveal className="lg:col-span-4">
          <p className="label mb-5 flex items-center gap-3 text-muted">
            <span className="text-orange">04</span>
            <span aria-hidden className="h-px w-8 bg-line-strong" />
            Skills
          </p>
          <h2
            id="skills-title"
            className="font-display text-[2.125rem] font-semibold leading-[1.02] tracking-[-0.035em] sm:text-5xl"
          >
            Toolkit.
          </h2>
        </Reveal>

        <ul className="flex flex-wrap content-start gap-2 sm:gap-2.5 lg:col-span-8 lg:pt-10">
          {skills.map((s, i) => (
            <motion.li
              key={s}
              initial={{ opacity: 0, scale: 0.92 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "0px 0px -8% 0px" }}
              transition={{ duration: 0.5, ease, delay: i * 0.035 }}
              className="rounded-full border border-line bg-surface px-4 py-2.5 text-sm transition-[border-color,transform,color] duration-300 hover:-translate-y-0.5 hover:border-blue hover:text-blue sm:px-5"
            >
              {s}
            </motion.li>
          ))}
        </ul>
      </div>
    </section>
  );
}

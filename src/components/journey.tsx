"use client";

import { motion, useInView, useReducedMotion, useScroll, useSpring } from "framer-motion";
import { useRef } from "react";
import { journey, type JourneyEntry } from "@/content/site";
import { ease, SectionHeader } from "./reveal";

function Level({ entry, index }: { entry: JourneyEntry; index: number }) {
  const ref = useRef<HTMLLIElement>(null);
  const reduce = useReducedMotion();
  // Active once the node passes 60% of the viewport — in sync with the drawn path.
  const inView = useInView(ref, { margin: "10000px 0px -40% 0px" });
  const active = reduce || inView;
  const current = !!entry.current;
  const left = index % 2 === 0;
  const lv = String(index + 1).padStart(2, "0");

  return (
    <li ref={ref} className="relative pb-11 pl-16 last:pb-0 sm:pb-14 md:pb-0 md:pl-0 md:[&:not(:first-child)]:-mt-2">
      {/* node */}
      <div className="absolute left-5 top-0 -translate-x-1/2 md:left-1/2">
        {current && active && (
          <span aria-hidden className="animate-pulse-ring absolute inset-0 rounded-full bg-orange" />
        )}
        <motion.div
          aria-hidden
          initial={false}
          animate={{ scale: active ? 1 : 0.82 }}
          transition={{ type: "spring", stiffness: 320, damping: 22 }}
          className={`relative grid size-10 place-items-center rounded-full border font-mono text-[0.6875rem] font-medium transition-colors duration-500 ${
            active
              ? current
                ? "border-orange bg-orange text-white shadow-[0_0_0_6px_var(--orange-soft),0_8px_30px_-6px_var(--orange)]"
                : "border-blue bg-blue text-white shadow-[0_0_0_5px_var(--blue-soft)] dark:text-[#06070b]"
              : "border-line-strong bg-bg text-faint"
          }`}
        >
          {lv}
        </motion.div>
      </div>

      {/* content */}
      <motion.div
        initial={false}
        animate={{ opacity: active ? 1 : 0.38, x: 0 }}
        transition={{ duration: 0.6, ease }}
        className={`md:w-1/2 ${left ? "md:pr-16 md:text-right" : "md:ml-auto md:pl-16"}`}
      >
        <div
          className={`relative ${
            current
              ? "rounded-2xl border border-orange/40 bg-orange-soft p-5 sm:p-6"
              : "pt-1.5"
          }`}
        >
          <p
            className={`label flex items-center gap-2.5 ${left ? "md:justify-end" : ""} ${
              current ? "text-orange" : "text-muted"
            }`}
          >
            <span>{entry.year}</span>
            <span aria-hidden className="h-px w-4 bg-current opacity-40" />
            <span>Level {lv}</span>
            {current && (
              <span className="rounded-full bg-orange px-2 py-1 text-[0.625rem] tracking-[0.14em] text-white">
                Next
              </span>
            )}
          </p>
          <h3 className="mt-3 font-display text-xl font-semibold tracking-[-0.02em] sm:text-2xl">
            {entry.title}
          </h3>
          <p className={`mt-1.5 max-w-[42ch] text-[0.9375rem] leading-relaxed text-muted ${left ? "md:ml-auto" : ""}`}>
            {entry.line}
          </p>
        </div>
      </motion.div>
    </li>
  );
}

export function Journey() {
  const listRef = useRef<HTMLOListElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: listRef, offset: ["start 60%", "end 60%"] });
  const progress = useSpring(scrollYProgress, { stiffness: 140, damping: 28, mass: 0.4 });

  const first = journey[0]?.year;
  const last = journey[journey.length - 1]?.year;

  return (
    <section id="journey" aria-labelledby="journey-title" className="relative py-20 sm:py-28">
      <div className="container-x">
        <SectionHeader
          id="journey-title"
          index="01"
          label="Journey"
          title="Ten years. Nine levels."
          aside={
            <span className="label">
              {first} <span className="text-orange">→</span> {last}
            </span>
          }
        />

        <div className="relative">
          {/* track */}
          <div aria-hidden className="absolute bottom-0 left-5 top-5 w-px -translate-x-1/2 bg-line-strong md:left-1/2" />
          {/* future tail */}
          <div
            aria-hidden
            className="absolute -bottom-20 left-5 h-20 w-px -translate-x-1/2 bg-[linear-gradient(to_bottom,var(--orange)_50%,transparent_50%)] bg-[length:1px_8px] [mask-image:linear-gradient(to_bottom,#000,transparent)] md:left-1/2"
          />
          {/* drawn path */}
          <motion.div
            aria-hidden
            style={{ scaleY: reduce ? 1 : progress }}
            className="absolute bottom-0 left-5 top-5 w-[2px] origin-top -translate-x-1/2 bg-gradient-to-b from-blue via-blue to-orange md:left-1/2"
          />

          <ol ref={listRef} className="relative">
            {journey.map((entry, i) => (
              <Level key={entry.year} entry={entry} index={i} />
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

"use client";

import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { ArrowDown, ArrowRight, MapPin } from "lucide-react";
import { useRef } from "react";
import { profile } from "@/content/site";
import { ease } from "./reveal";

function HeroVisual() {
  const reduce = useReducedMotion();
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
      {/* grid, faded towards the edges */}
      <div className="bg-grid absolute inset-0 [mask-image:radial-gradient(ellipse_75%_60%_at_70%_35%,#000_30%,transparent_75%)]" />

      {/* glows */}
      <div className="absolute -right-[20%] -top-[10%] size-[34rem] rounded-full bg-blue opacity-[0.16] blur-[110px] sm:size-[44rem] dark:opacity-[0.22]" />
      <div className="absolute right-[8%] top-[38%] size-[16rem] rounded-full bg-orange opacity-[0.14] blur-[90px] sm:size-[22rem] dark:opacity-[0.16]" />

      {/* geometric orbit composition */}
      <div className="absolute -right-[62%] -top-[6%] w-[36rem] max-w-none opacity-45 sm:-right-[22%] sm:top-[4%] sm:w-[44rem] sm:opacity-70 lg:-right-[8%] lg:top-[8%] lg:w-[46rem] lg:opacity-100">
        <svg viewBox="0 0 600 600" className="h-auto w-full" fill="none">
          <defs>
            <linearGradient id="arc" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="var(--blue)" />
              <stop offset="100%" stopColor="var(--orange)" />
            </linearGradient>
          </defs>
          {[90, 150, 210, 270].map((r) => (
            <circle key={r} cx="300" cy="300" r={r} stroke="var(--line-strong)" strokeWidth="1" />
          ))}
          <g className="animate-spin-slow" style={{ transformOrigin: "300px 300px" }}>
            <circle cx="300" cy="300" r="180" stroke="var(--line-strong)" strokeDasharray="2 10" />
            <circle cx="480" cy="300" r="3" fill="var(--blue)" />
          </g>
          <motion.path
            d="M 300 90 A 210 210 0 1 1 90 300"
            stroke="url(#arc)"
            strokeWidth="2"
            strokeLinecap="round"
            initial={reduce ? false : { pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 2.2, ease, delay: 0.5 }}
          />
          <motion.g
            initial={reduce ? false : { opacity: 0, scale: 0.4 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, ease, delay: 2.4 }}
            style={{ transformOrigin: "90px 300px" }}
          >
            <circle cx="90" cy="300" r="14" fill="var(--orange)" opacity="0.18" />
            <circle cx="90" cy="300" r="6" fill="var(--orange)" />
          </motion.g>
          <rect
            x="282"
            y="282"
            width="36"
            height="36"
            rx="4"
            stroke="var(--blue)"
            strokeWidth="1.5"
            transform="rotate(45 300 300)"
          />
          {[
            [300, 20],
            [580, 300],
            [300, 580],
          ].map(([x, y]) => (
            <g key={`${x}-${y}`} stroke="var(--faint)" strokeWidth="1">
              <line x1={x - 6} y1={y} x2={x + 6} y2={y} />
              <line x1={x} y1={y - 6} x2={x} y2={y + 6} />
            </g>
          ))}
        </svg>
      </div>

      {/* fade into the page */}
      <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-b from-transparent to-bg" />
    </div>
  );
}

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0.2, 1], [0, reduce ? 0 : 80]);
  const opacity = useTransform(scrollYProgress, [0.3, 0.9], [1, reduce ? 1 : 0]);

  const item = (i: number) => ({
    initial: reduce ? false : { opacity: 0, y: 18 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.8, ease, delay: 0.15 + i * 0.1 },
  });

  const lines = [
    { text: "Tahmid Islam", accent: false },
    { text: "Munna", accent: true },
  ];

  return (
    <section
      id="top"
      ref={ref}
      aria-labelledby="hero-title"
      className="relative isolate flex min-h-[100svh] flex-col justify-end overflow-hidden pb-14 pt-28 sm:pb-20 sm:pt-36 lg:min-h-[94svh]"
    >
      <HeroVisual />

      <motion.div style={{ y, opacity }} className="container-x relative">
        <motion.p {...item(0)} className="label mb-7 flex items-center gap-2 text-muted sm:mb-9">
          <MapPin aria-hidden className="size-3.5 text-orange" strokeWidth={2} />
          {profile.location}
        </motion.p>

        <h1
          id="hero-title"
          className="font-display text-[clamp(2.75rem,12.6vw,9.75rem)] font-semibold leading-[0.9] tracking-[-0.055em]"
        >
          {lines.map((line, i) => (
            <span key={line.text} className="block overflow-hidden pb-[0.08em]">
              <motion.span
                className={`block ${line.accent ? "text-gradient" : ""}`}
                initial={reduce ? false : { y: "105%" }}
                animate={{ y: "0%" }}
                transition={{ duration: 1.05, ease, delay: 0.25 + i * 0.12 }}
              >
                {line.text}
              </motion.span>
            </span>
          ))}
        </h1>

        <div className="mt-8 grid gap-8 sm:mt-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <motion.p
              {...item(4)}
              className="font-display text-xl font-medium tracking-tight sm:text-2xl"
            >
              {profile.title}
            </motion.p>
            <motion.p {...item(5)} className="mt-3 max-w-[38ch] text-base leading-relaxed text-muted sm:text-lg">
              {profile.tagline}
            </motion.p>
          </div>

          <motion.div
            {...item(6)}
            className="flex flex-col gap-3 sm:flex-row lg:col-span-5 lg:justify-end"
          >
            <a
              href="#journey"
              className="group inline-flex h-12 items-center justify-center gap-2 rounded-full bg-blue px-6 text-[0.9375rem] font-medium text-white shadow-[0_10px_30px_-10px_var(--blue)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_16px_36px_-12px_var(--blue)] dark:text-[#06070b]"
            >
              Explore My Journey
              <ArrowDown
                aria-hidden
                className="size-4 transition-transform duration-300 group-hover:translate-y-0.5"
                strokeWidth={2}
              />
            </a>
            <a
              href="#projects"
              className="group inline-flex h-12 items-center justify-center gap-2 rounded-full border border-line-strong px-6 text-[0.9375rem] font-medium transition-all duration-300 hover:-translate-y-0.5 hover:bg-surface-2"
            >
              View Projects
              <ArrowRight
                aria-hidden
                className="size-4 transition-transform duration-300 group-hover:translate-x-0.5"
                strokeWidth={2}
              />
            </a>
          </motion.div>
        </div>

        <motion.ul
          {...item(7)}
          aria-label="Highlights"
          className="mt-12 flex flex-wrap items-center gap-x-6 gap-y-2.5 border-t border-line pt-6 text-sm text-muted sm:mt-16 sm:gap-x-8"
        >
          {profile.stats.map((s, i) => (
            <li key={s} className="flex items-center gap-2.5">
              <span aria-hidden className={`size-1.5 rounded-full ${i === 0 ? "bg-orange" : "bg-blue"}`} />
              <span className={i === 0 ? "font-medium text-fg" : ""}>{s}</span>
            </li>
          ))}
        </motion.ul>
      </motion.div>
    </section>
  );
}

"use client";

import { motion, type HTMLMotionProps } from "framer-motion";

export const ease = [0.22, 1, 0.36, 1] as const;

type RevealProps = HTMLMotionProps<"div"> & { delay?: number; y?: number };

/** Fades + lifts content in once it scrolls into view. */
export function Reveal({ delay = 0, y = 24, children, ...rest }: RevealProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -12% 0px" }}
      transition={{ duration: 0.8, ease, delay }}
      {...rest}
    >
      {children}
    </motion.div>
  );
}

export function SectionHeader({
  index,
  label,
  title,
  aside,
  id,
}: {
  index: string;
  label: string;
  title: React.ReactNode;
  aside?: React.ReactNode;
  id: string;
}) {
  return (
    <Reveal className="mb-10 flex flex-col gap-5 sm:mb-14 md:flex-row md:items-end md:justify-between">
      <div>
        <p className="label mb-5 flex items-center gap-3 text-muted">
          <span className="text-orange">{index}</span>
          <span aria-hidden className="h-px w-8 bg-line-strong" />
          {label}
        </p>
        <h2
          id={id}
          className="max-w-[18ch] font-display text-[2.125rem] font-semibold leading-[1.02] tracking-[-0.035em] text-balance sm:text-5xl lg:text-[3.5rem]"
        >
          {title}
        </h2>
      </div>
      {aside && <div className="text-sm text-muted md:pb-2 md:text-right">{aside}</div>}
    </Reveal>
  );
}

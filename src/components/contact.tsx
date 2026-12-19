"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ArrowUp, ArrowUpRight, Check, Copy } from "lucide-react";
import { useState } from "react";
import { contact, profile, socials } from "@/content/site";
import { BrandIcon } from "./brand-icons";
import { ease, Reveal } from "./reveal";

export function Contact() {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {}
  };

  return (
    <footer id="contact" aria-labelledby="contact-title" className="relative isolate overflow-hidden pt-20 sm:pt-28">
      {/* ambient glow */}
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="bg-grid absolute inset-0 [mask-image:radial-gradient(ellipse_60%_55%_at_50%_100%,#000_20%,transparent_70%)]" />
        <div className="absolute -bottom-40 left-1/2 size-[36rem] -translate-x-1/2 rounded-full bg-blue opacity-[0.14] blur-[120px] dark:opacity-[0.2]" />
        <div className="absolute -bottom-24 left-[60%] size-[18rem] rounded-full bg-orange opacity-[0.12] blur-[100px]" />
      </div>

      <div className="container-x">
        <Reveal>
          <p className="label mb-6 flex items-center gap-3 text-muted">
            <span className="text-orange">05</span>
            <span aria-hidden className="h-px w-8 bg-line-strong" />
            Contact
          </p>
          <h2
            id="contact-title"
            className="max-w-[14ch] font-display text-[clamp(2.5rem,9.5vw,6.5rem)] font-semibold leading-[0.95] tracking-[-0.045em] text-balance"
          >
            {contact.heading}
          </h2>
        </Reveal>

        <Reveal delay={0.1} className="mt-10 flex flex-col gap-6 sm:mt-14 md:flex-row md:items-center md:justify-between">
          <div className="flex min-w-0 items-center gap-2">
            <a
              href={`mailto:${profile.email}`}
              className="group inline-flex h-12 min-w-0 items-center gap-2.5 rounded-full bg-fg pl-4 pr-1.5 text-bg transition-transform duration-300 hover:-translate-y-0.5 sm:h-14 sm:gap-3 sm:pl-6 sm:pr-2"
            >
              <span className="truncate text-sm font-medium sm:text-base">{profile.email}</span>
              <span className="grid size-9 shrink-0 place-items-center rounded-full bg-orange text-white sm:size-10">
                <ArrowUpRight
                  aria-hidden
                  className="size-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  strokeWidth={2.25}
                />
              </span>
            </a>
            <button
              type="button"
              onClick={copy}
              aria-label={copied ? "Email copied" : "Copy email address"}
              className="relative grid size-12 shrink-0 place-items-center rounded-full border border-line-strong bg-surface/60 backdrop-blur transition-colors hover:bg-surface-2 sm:size-14"
            >
              <AnimatePresence mode="wait" initial={false}>
                <motion.span
                  key={copied ? "y" : "n"}
                  initial={{ opacity: 0, scale: 0.6 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.6 }}
                  transition={{ duration: 0.2, ease }}
                >
                  {copied ? (
                    <Check aria-hidden className="size-4 text-orange" strokeWidth={2.25} />
                  ) : (
                    <Copy aria-hidden className="size-4" strokeWidth={1.75} />
                  )}
                </motion.span>
              </AnimatePresence>
              <span role="status" aria-live="polite" className="sr-only">
                {copied ? "Email copied to clipboard" : ""}
              </span>
            </button>
          </div>

          <ul className="flex items-center gap-2" aria-label="Social links">
            {socials.map((s) => (
              <li key={s.key}>
                <a
                  href={s.url}
                  target="_blank"
                  rel="noopener noreferrer me"
                  aria-label={`${s.label} (opens in a new tab)`}
                  title={s.label}
                  className="grid size-12 place-items-center rounded-full border border-line-strong bg-surface/60 text-muted backdrop-blur transition-all duration-300 hover:-translate-y-0.5 hover:border-blue hover:text-blue"
                >
                  <BrandIcon name={s.key} className="size-[18px]" />
                </a>
              </li>
            ))}
          </ul>
        </Reveal>

        <div className="mt-20 flex flex-col-reverse gap-4 border-t border-line py-8 text-sm text-muted sm:mt-28 sm:flex-row sm:items-center sm:justify-between">
          <p>© {contact.footerYear} {profile.name}</p>
          <div className="flex items-center justify-between gap-6 sm:justify-end">
            <p>{profile.location}</p>
            <a
              href="#top"
              className="group inline-flex items-center gap-1.5 text-fg"
              aria-label="Back to top"
            >
              <span className="label">Top</span>
              <ArrowUp
                aria-hidden
                className="size-4 transition-transform duration-300 group-hover:-translate-y-0.5"
                strokeWidth={2}
              />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}

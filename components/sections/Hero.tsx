"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, ExternalLink, Sparkles } from "lucide-react";
import { hero, site } from "@/lib/content";

export function Hero() {
  const reduce = useReducedMotion();

  return (
    <section
      className="relative flex min-h-[92vh] flex-col items-center justify-center px-4 pb-24 pt-28 text-center md:pt-32"
      aria-labelledby="hero-heading"
    >
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_70%_50%_at_50%_-10%,rgba(59,158,255,0.12),transparent)]" />

      <motion.div
        initial={reduce ? false : { opacity: 0, y: 20 }}
        animate={reduce ? undefined : { opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="relative mb-6 inline-flex items-center gap-2 rounded-full border border-white/10 bg-black/40 px-4 py-1.5 text-sm text-accent-soft backdrop-blur-sm"
      >
        <Sparkles className="h-4 w-4" aria-hidden />
        {site.tagline}
      </motion.div>

      <motion.h1
        id="hero-heading"
        initial={reduce ? false : { opacity: 0, y: 24 }}
        animate={reduce ? undefined : { opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.08 }}
        className="relative max-w-4xl text-4xl font-bold leading-[1.15] tracking-tight text-white md:text-5xl lg:text-6xl"
      >
        {hero.catch}
      </motion.h1>

      <motion.p
        initial={reduce ? false : { opacity: 0, y: 24 }}
        animate={reduce ? undefined : { opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.16 }}
        className="relative mt-8 max-w-2xl whitespace-pre-line text-base leading-relaxed text-slate-300 md:text-lg"
      >
        {hero.sub}
      </motion.p>

      <motion.div
        initial={reduce ? false : { opacity: 0, y: 24 }}
        animate={reduce ? undefined : { opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.24 }}
        className="relative mt-12 flex w-full max-w-lg flex-col items-stretch gap-4 sm:mx-auto sm:max-w-none sm:flex-row sm:justify-center"
      >
        <a
          href={hero.ctaPrimaryUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-2 rounded-xl bg-accent px-8 py-4 text-base font-semibold text-[#030712] shadow-lg shadow-accent/25 transition hover:bg-accent-soft"
        >
          {hero.ctaPrimary}
          <ExternalLink className="h-5 w-5" aria-hidden />
        </a>
        <a
          href="#services"
          className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/5 px-8 py-4 text-base font-semibold text-white backdrop-blur transition hover:border-white/25 hover:bg-white/10"
        >
          {hero.ctaSecondary}
          <ArrowRight className="h-5 w-5" aria-hidden />
        </a>
      </motion.div>
    </section>
  );
}

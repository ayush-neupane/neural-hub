"use client";

import dynamic from "next/dynamic";
import { motion } from "framer-motion";
import { identity } from "@/lib/data";

const ParticleNetwork = dynamic(() => import("./ParticleNetwork"), { ssr: false });

const fadeUp = {
  hidden: { opacity: 0, y: 32 },
  show: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: 0.15 * i, duration: 0.8, ease: [0.22, 1, 0.36, 1] as const },
  }),
};

export default function Hero() {
  return (
    <section id="home" className="relative flex min-h-screen items-center justify-center overflow-hidden">
      <div className="grid-bg absolute inset-0" />
      <div className="absolute inset-0">
        <ParticleNetwork />
      </div>
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_35%,#04060f_92%)]" />

      <div className="relative z-10 mx-auto max-w-5xl px-6 text-center">
        <motion.p
          variants={fadeUp}
          initial="hidden"
          animate="show"
          custom={0}
          className="mb-6 inline-flex items-center gap-2 rounded-full border border-cyan-400/30 px-4 py-1.5 text-xs tracking-[0.25em] text-cyan-300/90 uppercase glass"
        >
          <span className="h-2 w-2 rounded-full bg-mint animate-glow" />
          Neural Hub · Online
        </motion.p>

        <motion.h1
          variants={fadeUp}
          initial="hidden"
          animate="show"
          custom={1}
          className="text-5xl leading-tight font-bold sm:text-6xl md:text-7xl"
        >
          <span className="text-gradient text-glow">{identity.name}</span>
        </motion.h1>

        <motion.h2
          variants={fadeUp}
          initial="hidden"
          animate="show"
          custom={2}
          className="mx-auto mt-6 max-w-3xl text-lg font-medium text-slate-200 sm:text-xl md:text-2xl"
        >
          Computing &amp; Artificial Intelligence undergraduate{" "}
          <span className="text-neon">bridging technical</span> and{" "}
          <span className="text-pulse">business outcomes</span>
        </motion.h2>

        <motion.p
          variants={fadeUp}
          initial="hidden"
          animate="show"
          custom={3}
          className="mx-auto mt-6 max-w-2xl text-sm text-slate-400 sm:text-base"
        >
          {identity.tagline}
        </motion.p>

        <motion.div
          variants={fadeUp}
          initial="hidden"
          animate="show"
          custom={4}
          className="mt-10 flex flex-wrap items-center justify-center gap-4"
        >
          <a
            href="#projects"
            className="rounded-full bg-gradient-to-r from-neon to-pulse px-8 py-3 text-sm font-semibold text-white transition-transform duration-300 hover:scale-105 neon-ring"
          >
            Explore My Work
          </a>
          <a
            href="#terminal-hint"
            onClick={(e) => {
              e.preventDefault();
              window.dispatchEvent(new Event("neural:openTerminal"));
            }}
            className="rounded-full border border-slate-600 px-8 py-3 text-sm font-semibold text-slate-300 transition-colors duration-300 hover:border-neon hover:text-neon"
          >
            Talk to My AI Twin
          </a>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.6 }}
        className="absolute bottom-8 left-1/2 z-10 -translate-x-1/2"
      >
        <div className="flex h-10 w-6 items-start justify-center rounded-full border border-slate-600 p-1.5">
          <motion.div
            animate={{ y: [0, 14, 0], opacity: [1, 0.2, 1] }}
            transition={{ repeat: Infinity, duration: 1.8 }}
            className="h-2 w-1 rounded-full bg-neon"
          />
        </div>
      </motion.div>
    </section>
  );
}

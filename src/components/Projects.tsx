"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { projects } from "@/lib/data";
import type { Project } from "@/lib/types";

export default function Projects() {
  const [active, setActive] = useState<Project | null>(null);

  return (
    <section id="projects" className="mx-auto max-w-6xl px-6 py-28">
      <h2 className="mb-4 text-center text-sm tracking-[0.35em] text-neon uppercase">
        Build Log
      </h2>
      <p className="mb-20 text-center text-3xl font-bold sm:text-4xl">
        Featured <span className="text-gradient">Projects</span>
      </p>

      <div className="grid gap-8 md:grid-cols-3">
        {projects.map((p, i) => (
          <motion.button
            key={p.id}
            type="button"
            onClick={() => setActive(p)}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.7, delay: i * 0.12 }}
            className="glass group relative overflow-hidden rounded-3xl p-8 text-left transition-all duration-500 hover:-translate-y-2"
          >
            <div
              className="absolute -top-16 -right-16 h-40 w-40 rounded-full opacity-20 blur-3xl transition-opacity duration-500 group-hover:opacity-60"
              style={{ background: p.accent }}
            />
            <span
              className="font-mono text-xs tracking-widest"
              style={{ color: p.accent }}
            >
              {String(i + 1).padStart(2, "0")} / {p.stack[0]}
            </span>
            <h3 className="mt-4 text-xl font-semibold text-slate-100">{p.title}</h3>
            <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-slate-400">{p.summary}</p>

            <div className="mt-6 flex flex-wrap gap-2">
              {p.stack.map((t) => (
                <span
                  key={t}
                  className="rounded-full border border-white/10 px-3 py-1 text-xs text-slate-300"
                >
                  {t}
                </span>
              ))}
            </div>

            <div className="absolute inset-x-0 bottom-0 translate-y-full bg-gradient-to-t from-black/85 to-transparent p-8 pt-14 transition-transform duration-500 group-hover:translate-y-0">
              <span className="text-sm font-semibold" style={{ color: p.accent }}>
                Open case study →
              </span>
            </div>
          </motion.button>
        ))}
      </div>

      <AnimatePresence>
        {active && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActive(null)}
            className="fixed inset-0 z-[70] flex items-center justify-center bg-black/70 p-4 backdrop-blur-md"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 40 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.92, y: 30 }}
              transition={{ type: "spring", damping: 26, stiffness: 260 }}
              onClick={(e) => e.stopPropagation()}
              className="glass-strong relative w-full max-w-lg overflow-hidden rounded-3xl p-10"
            >
              <div
                className="absolute inset-x-0 top-0 h-1"
                style={{ background: active.accent, boxShadow: `0 0 18px ${active.accent}` }}
              />
              <button
                type="button"
                onClick={() => setActive(null)}
                className="absolute top-5 right-6 text-slate-500 transition-colors hover:text-white"
                aria-label="Close"
              >
                ✕
              </button>
              <span
                className="text-xs font-semibold tracking-widest uppercase"
                style={{ color: active.accent }}
              >
                Case Study
              </span>
              <h3 className="mt-2 text-2xl font-bold text-white">{active.title}</h3>
              <p className="mt-4 leading-relaxed text-slate-300">{active.summary}</p>
              <ul className="mt-6 space-y-3">
                {active.highlights.map((h) => (
                  <li key={h} className="flex items-start gap-3 text-sm text-slate-300">
                    <span style={{ color: active.accent }}>▸</span>
                    {h}
                  </li>
                ))}
              </ul>
              <div className="mt-8 flex flex-wrap gap-2">
                {active.stack.map((t) => (
                  <span
                    key={t}
                    className="rounded-full px-3 py-1 text-xs font-medium"
                    style={{
                      background: `${active.accent}1a`,
                      color: active.accent,
                      border: `1px solid ${active.accent}44`,
                    }}
                  >
                    {t}
                  </span>
                ))}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

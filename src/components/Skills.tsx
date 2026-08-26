"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { skills, awsCertifications } from "@/lib/data";

function SkillBar({ skill, index }: { skill: (typeof skills)[number]; index: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <div ref={ref} className="group">
      <div className="mb-2 flex items-baseline justify-between">
        <div>
          <span className="font-semibold text-slate-100">{skill.name}</span>
          <span className="ml-3 text-xs text-slate-500">{skill.blurb}</span>
        </div>
        <span className="font-mono text-sm" style={{ color: skill.color }}>
          {skill.level}%
        </span>
      </div>
      <div className="h-2.5 overflow-hidden rounded-full bg-white/5">
        <motion.div
          initial={{ width: 0 }}
          animate={inView ? { width: `${skill.level}%` } : {}}
          transition={{ duration: 1.2, delay: index * 0.12, ease: [0.22, 1, 0.36, 1] }}
          className="relative h-full rounded-full"
          style={{
            background: `linear-gradient(90deg, ${skill.color}55, ${skill.color})`,
            boxShadow: `0 0 14px ${skill.color}88`,
          }}
        >
          <motion.span
            animate={{ opacity: [0.4, 1, 0.4] }}
            transition={{ repeat: Infinity, duration: 2 }}
            className="absolute inset-y-0 right-0 w-8 bg-white/30 blur-sm"
          />
        </motion.div>
      </div>
    </div>
  );
}

export default function Skills() {
  return (
    <section id="skills" className="mx-auto max-w-5xl px-6 py-28">
      <h2 className="mb-4 text-center text-sm tracking-[0.35em] text-neon uppercase">
        Capability Matrix
      </h2>
      <p className="mb-20 text-center text-3xl font-bold sm:text-4xl">
        Tech Stack, <span className="text-gradient">Visualized</span>
      </p>

      <div className="glass rounded-3xl p-8 sm:p-10">
        <div className="space-y-7">
          {skills.map((s, i) => (
            <SkillBar key={s.name} skill={s} index={i} />
          ))}
        </div>
      </div>

      <p className="mt-16 mb-8 text-center text-xs tracking-[0.3em] text-slate-400 uppercase">
        AWS Academy Graduate Certifications
      </p>
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {awsCertifications.map((cert, i) => (
          <motion.div
            key={cert.title}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.6, delay: i * 0.1 }}
            whileHover={{ y: -6, scale: 1.03 }}
            className="glass group relative flex flex-col items-center gap-3 overflow-hidden rounded-2xl p-6 text-center"
          >
            <div
              className="absolute inset-x-0 top-0 h-[2px]"
              style={{ background: cert.accent, boxShadow: `0 0 12px ${cert.accent}` }}
            />
            <span
              className="text-3xl transition-transform duration-300 group-hover:scale-125"
              style={{ color: cert.accent, filter: `drop-shadow(0 0 10px ${cert.accent})` }}
            >
              {cert.icon}
            </span>
            <span className="text-sm leading-snug font-medium text-slate-200">{cert.title}</span>
            <span className="text-[10px] tracking-widest text-slate-500 uppercase">
              AWS Academy Graduate
            </span>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

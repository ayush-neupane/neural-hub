"use client";

import { useEffect, useRef, useState } from "react";
import { animate, motion, useInView } from "framer-motion";
import { impactStats } from "@/lib/data";

function Odometer({ value, suffix, color }: { value: number; suffix: string; color: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!inView) return;
    const controls = animate(0, value, {
      duration: 2.2,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (v) => setDisplay(Math.round(v)),
    });
    return () => controls.stop();
  }, [inView, value]);

  return (
    <span ref={ref} className="font-mono text-5xl font-bold tabular-nums">
      {display.toLocaleString()}
      <span style={{ color, textShadow: `0 0 18px ${color}88` }}>{suffix}</span>
    </span>
  );
}

export default function Impact() {
  return (
    <section id="impact" className="relative mx-auto max-w-6xl px-6 py-28">
      <div className="pointer-events-none absolute top-1/2 left-1/2 h-[420px] w-[720px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-pulse/10 blur-[140px]" />
      <h2 className="mb-4 text-center text-sm tracking-[0.35em] text-neon uppercase">
        Leadership &amp; Impact
      </h2>
      <p className="mb-20 text-center text-3xl font-bold sm:text-4xl">
        Numbers That <span className="text-gradient">Move</span>
      </p>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {impactStats.map((stat, i) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.7, delay: i * 0.1 }}
            className="glass group relative overflow-hidden rounded-3xl p-8 text-center"
          >
            <div
              className="absolute inset-x-0 bottom-0 h-[3px] opacity-70 transition-opacity group-hover:opacity-100"
              style={{ background: stat.color, boxShadow: `0 0 16px ${stat.color}` }}
            />
            <Odometer value={stat.value} suffix={stat.suffix} color={stat.color} />
            <p className="mt-3 text-sm font-semibold" style={{ color: stat.color }}>
              {stat.label}
            </p>
            <p className="mt-2 text-xs leading-relaxed text-slate-500">{stat.sub}</p>
          </motion.div>
        ))}
      </div>

      <motion.p
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ delay: 0.4, duration: 1 }}
        className="mx-auto mt-14 max-w-2xl text-center text-sm leading-relaxed text-slate-400"
      >
        As the operational lead of the{" "}
        <span className="font-semibold text-neon">Futurama Showcase</span>, I managed a
        1,000+ attendee tech exhibition — coordinating sponsors, speakers and volunteer
        crews while keeping the business development pipeline running.
      </motion.p>
    </section>
  );
}

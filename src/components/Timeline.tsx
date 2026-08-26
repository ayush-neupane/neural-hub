"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { timeline } from "@/lib/data";

export default function Timeline() {
  const rootRef = useRef<HTMLDivElement>(null);
  const lineRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      gsap.fromTo(
        lineRef.current,
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: "none",
          scrollTrigger: {
            trigger: rootRef.current,
            start: "top 70%",
            end: "bottom 60%",
            scrub: 0.6,
          },
        }
      );
      gsap.utils.toArray<HTMLElement>("[data-node]").forEach((node) => {
        gsap.fromTo(
          node,
          { opacity: 0, y: 60, scale: 0.96 },
          {
            opacity: 1,
            y: 0,
            scale: 1,
            duration: 0.9,
            ease: "power3.out",
            scrollTrigger: { trigger: node, start: "top 82%" },
          }
        );
      });
    }, rootRef);
    return () => ctx.revert();
  }, []);

  return (
    <section id="timeline" ref={rootRef} className="relative mx-auto max-w-5xl px-6 py-28">
      <h2 className="mb-4 text-center text-sm tracking-[0.35em] text-neon uppercase">
        The Journey
      </h2>
      <p className="mb-20 text-center text-3xl font-bold sm:text-4xl">
        Education, <span className="text-gradient">Decoded</span>
      </p>

      <div className="relative">
        <div className="absolute top-0 bottom-0 left-4 w-px bg-slate-800 md:left-1/2" />
        <div
          ref={lineRef}
          className="absolute top-0 bottom-0 left-4 w-px origin-top bg-gradient-to-b from-neon via-indigo-400 to-pulse shadow-[0_0_12px_rgba(34,211,238,0.8)] md:left-1/2"
        />

        <div className="space-y-16">
          {timeline.map((item, i) => (
            <div
              key={item.title}
              data-node
              className={`relative flex flex-col gap-4 pl-14 md:w-1/2 md:pl-0 ${
                i % 2 === 0
                  ? "md:pr-14 md:text-right"
                  : "md:ml-auto md:pl-14"
              }`}
            >
              <span
                className={`absolute top-1 left-[9px] h-3.5 w-3.5 rounded-full border-2 md:left-auto ${
                  i % 2 === 0 ? "md:-right-[7px]" : "md:-left-[7px]"
                }`}
                style={{
                  borderColor: item.accent,
                  background: item.current ? item.accent : "#04060f",
                  boxShadow: `0 0 14px ${item.accent}`,
                }}
              />
              <div className="glass rounded-2xl p-6 transition-all duration-300 hover:-translate-y-1 hover:border-white/25">
                <span
                  className="text-xs font-semibold tracking-widest uppercase"
                  style={{ color: item.accent }}
                >
                  {item.year}
                </span>
                <h3 className="mt-2 text-xl font-semibold">{item.title}</h3>
                <p className="mt-1 text-sm text-slate-400">{item.org}</p>
                <p className="mt-3 text-sm leading-relaxed text-slate-300">{item.detail}</p>
                {item.current && (
                  <span className="mt-4 inline-block rounded-full bg-mint/10 px-3 py-1 text-xs text-mint">
                    ● Currently enrolled
                  </span>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

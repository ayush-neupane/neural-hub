"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";

const links = [
  { href: "#home", label: "Home" },
  { href: "#timeline", label: "Journey" },
  { href: "#skills", label: "Skills" },
  { href: "#projects", label: "Projects" },
  { href: "#impact", label: "Impact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.7, ease: "easeOut" }}
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled ? "glass-strong" : "bg-transparent"
      }`}
    >
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <a href="#home" className="text-sm font-bold tracking-widest text-gradient uppercase">
          A·N
        </a>
        <ul className="hidden gap-8 text-sm text-slate-300 sm:flex">
          {links.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                className="transition-colors duration-300 hover:text-neon"
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>
        <a
          href="#terminal-hint"
          onClick={(e) => {
            e.preventDefault();
            window.dispatchEvent(new Event("neural:openTerminal"));
          }}
          className="hidden rounded-full border border-cyan-400/40 px-4 py-1.5 text-xs text-cyan-300 transition-colors hover:bg-cyan-400/10 sm:block"
        >
          Ask AI
        </a>
      </nav>
    </motion.header>
  );
}

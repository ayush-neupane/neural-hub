"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { terminalPrompts } from "@/lib/data";

interface Line {
  type: "cmd" | "out";
  text: string;
}

interface PendingRun {
  id: number;
  lines: Line[];
}

function TypedOutput({ lines, onDone }: { lines: Line[]; onDone: () => void }) {
  const [shown, setShown] = useState<string[]>(() => lines.map(() => ""));

  useEffect(() => {
    let li = 0;
    let ci = 0;
    const id = setInterval(() => {
      ci += 3;
      const text = lines[li].text.slice(0, ci);
      setShown((prev) => {
        const next = [...prev];
        next[li] = text;
        return next;
      });
      if (ci >= lines[li].text.length) {
        li++;
        ci = 0;
        if (li >= lines.length) {
          clearInterval(id);
          onDone();
        }
      }
    }, 24);
    return () => clearInterval(id);
  }, [lines, onDone]);

  return (
    <>
      {shown.map(
        (text, i) =>
          text && (
            <p key={i} className="text-slate-300">
              {text}
              <span className="ml-0.5 inline-block h-3 w-1.5 animate-pulse bg-neon align-middle" />
            </p>
          )
      )}
    </>
  );
}

export default function Terminal() {
  const [open, setOpen] = useState(false);
  const [history, setHistory] = useState<Line[]>([
    { type: "out", text: "NEURAL://OS v2.6 — Ayush's AI assistant online." },
    { type: "out", text: "Select a prompt below to query my technical sales & leadership profile." },
  ]);
  const [pending, setPending] = useState<PendingRun | null>(null);
  const bodyRef = useRef<HTMLDivElement>(null);
  const runId = useRef(0);

  useEffect(() => {
    bodyRef.current?.scrollTo({ top: bodyRef.current.scrollHeight });
  }, [history, pending, open]);

  useEffect(() => {
    const handler = () => setOpen(true);
    window.addEventListener("neural:openTerminal", handler);
    return () => window.removeEventListener("neural:openTerminal", handler);
  }, []);

  const handleDone = useCallback(() => {
    setHistory((h) => [...h, ...pending!.lines]);
    setPending(null);
  }, [pending]);

  const runPrompt = (cmd: string, answer: string) => {
    if (pending) return;
    setHistory((h) => [...h, { type: "cmd", text: cmd }]);
    setPending({
      id: ++runId.current,
      lines: [
        { type: "out", text: answer },
        { type: "out", text: " " },
      ],
    });
  };

  return (
    <div id="terminal-hint" className="fixed right-5 bottom-5 z-[60] flex flex-col items-end gap-3">
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 30, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 30, scale: 0.95 }}
            transition={{ type: "spring", damping: 26, stiffness: 280 }}
            className="glass-strong flex h-[420px] w-[min(92vw,400px)] flex-col overflow-hidden rounded-2xl neon-ring"
          >
            <div className="flex items-center gap-2 border-b border-white/10 px-4 py-3">
              <span className="h-3 w-3 rounded-full bg-red-500/80" />
              <span className="h-3 w-3 rounded-full bg-yellow-500/80" />
              <span className="h-3 w-3 rounded-full bg-green-500/80" />
              <span className="ml-3 font-mono text-xs text-slate-400">ayush@neural-hub: ~</span>
            </div>

            <div ref={bodyRef} className="flex-1 space-y-2 overflow-y-auto p-4 font-mono text-xs leading-relaxed">
              {history.map((l, i) =>
                l.type === "cmd" ? (
                  <p key={i} className="text-neon">
                    <span className="text-slate-500">$ </span>
                    {l.text}
                  </p>
                ) : (
                  l.text !== " " && <p key={i} className="text-slate-300">{l.text}</p>
                )
              )}
              {pending && <TypedOutput key={pending.id} lines={pending.lines} onDone={handleDone} />}
            </div>

            <div className="flex flex-wrap gap-2 border-t border-white/10 p-3">
              {terminalPrompts.map((p) => (
                <button
                  key={p.cmd}
                  type="button"
                  disabled={pending !== null}
                  onClick={() => runPrompt(p.cmd, p.answer)}
                  className="rounded-full border border-cyan-400/30 px-3 py-1 text-[11px] text-cyan-300 transition-all hover:bg-cyan-400/10 disabled:opacity-40"
                >
                  {p.cmd.replace("ayush ", "")}
                </button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.button
        type="button"
        onClick={() => setOpen((o) => !o)}
        whileHover={{ scale: 1.08 }}
        whileTap={{ scale: 0.94 }}
        aria-label="Toggle AI assistant terminal"
        className="flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-br from-neon to-pulse text-xl shadow-[0_0_28px_rgba(34,211,238,0.5)]"
      >
        {open ? "✕" : ">_"}
      </motion.button>
    </div>
  );
}

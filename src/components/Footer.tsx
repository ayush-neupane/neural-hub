import { identity } from "@/lib/data";

export default function Footer() {
  return (
    <footer className="border-t border-white/5 py-10 text-center">
      <p className="text-sm text-slate-500">
        <span className="text-gradient font-semibold">{identity.name}</span> — designed &
        engineered in the Neural Hub.
      </p>
      <p className="mt-2 text-xs text-slate-600">
        Next.js · React Three Fiber · GSAP · Framer Motion · Tailwind CSS
      </p>
    </footer>
  );
}

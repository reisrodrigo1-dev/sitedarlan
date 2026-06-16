"use client";

import { useEffect, useRef, useState } from "react";
import { stats } from "@/lib/content";

function useCountUp(target: number, run: boolean, duration = 1400) {
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (!run) return;
    if (typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setValue(target);
      return;
    }
    let raf = 0;
    let start: number | null = null;
    const step = (ts: number) => {
      if (start === null) start = ts;
      const progress = Math.min((ts - start) / duration, 1);
      // easing easeOutCubic
      const eased = 1 - Math.pow(1 - progress, 3);
      setValue(Math.round(eased * target));
      if (progress < 1) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [target, run, duration]);

  return value;
}

function StatItem({
  value,
  suffix,
  label,
  since,
  run,
}: {
  value: string;
  suffix: string;
  label: string;
  since?: string;
  run: boolean;
}) {
  const numeric = Number(value);
  const count = useCountUp(numeric, run);
  const display = Number.isNaN(numeric) ? value : count.toString();

  return (
    <div className="text-center sm:text-left">
      <div className="flex items-baseline justify-center gap-0.5 sm:justify-start">
        <span className="font-serif text-5xl font-semibold text-grad sm:text-6xl">{display}</span>
        <span className="font-serif text-2xl font-semibold text-amber sm:text-3xl">{suffix}</span>
      </div>
      <p className="mt-2 text-sm font-medium text-paper/70">{label}</p>
      {since && <p className="text-xs text-paper/35">{since}</p>}
    </div>
  );
}

export default function Stats() {
  const ref = useRef<HTMLDivElement | null>(null);
  const [run, setRun] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setRun(true);
          obs.disconnect();
        }
      },
      { threshold: 0.4 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  return (
    <section className="relative py-16">
      <div className="container-x">
        <div ref={ref} className="glass grid grid-cols-2 gap-y-10 rounded-3xl px-8 py-10 sm:px-12 lg:grid-cols-4 lg:gap-8">
          {stats.map((s) => (
            <StatItem key={s.label} {...s} run={run} />
          ))}
        </div>
      </div>
    </section>
  );
}

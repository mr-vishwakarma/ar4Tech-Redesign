"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";

function formatValue(n: number, suffix: string) {
  if (suffix.trim().startsWith("m")) {
    return `${n}${suffix}`;
  }
  return `${Math.round(n)}${suffix}`;
}

export function StatCounter({
  value,
  suffix,
  label,
}: {
  value: number;
  suffix: string;
  label: string;
}) {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-10%" });
  const [display, setDisplay] = useState(() => (reduce ? value : 0));

  useEffect(() => {
    if (reduce) return;
    if (!inView) return;
    const duration = 1200;
    const start = performance.now();
    const from = 0;
    const to = value;
    let frame: number;

    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / duration);
      const eased = 1 - (1 - t) ** 3;
      setDisplay(from + (to - from) * eased);
      if (t < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [inView, value, reduce]);

  return (
    <motion.div
      ref={ref}
      initial={reduce ? false : { opacity: 0, y: 8 }}
      whileInView={reduce ? undefined : { opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4 }}
      className="rounded-2xl border border-white/5 bg-white/[0.03] p-5 text-center"
    >
      <p className="text-3xl font-bold tracking-tight text-cyan-300 tabular-nums sm:text-4xl">
        {formatValue(display, suffix)}
      </p>
      <p className="mt-2 text-sm text-[var(--muted)]">{label}</p>
    </motion.div>
  );
}

"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";
import { useReducedMotionClient } from "@/components/hero/useReducedMotionClient";

const Scene = dynamic(() => import("@/components/hero/HeroScene"), {
  ssr: false,
  loading: () => <div className="hero-fallback absolute inset-0 rounded-3xl" aria-hidden />,
});

export function Hero3D() {
  const prefersReducedMotion = useReducedMotionClient();
  const [idleReady, setIdleReady] = useState(false);

  useEffect(() => {
    if (prefersReducedMotion) return;
    const win = window as Window & {
      requestIdleCallback?: (cb: IdleRequestCallback, opts?: IdleRequestOptions) => number;
      cancelIdleCallback?: (id: number) => void;
    };
    if (typeof win.requestIdleCallback === "function") {
      const id = win.requestIdleCallback(() => setIdleReady(true), { timeout: 1800 });
      return () => win.cancelIdleCallback?.(id);
    }
    const t = window.setTimeout(() => setIdleReady(true), 400);
    return () => window.clearTimeout(t);
  }, [prefersReducedMotion]);

  if (prefersReducedMotion || !idleReady) {
    return (
      <div
        className="hero-fallback relative h-[min(380px,50vh)] w-full rounded-3xl border border-cyan-500/10 md:h-[min(440px,55vh)]"
        role="img"
        aria-label="Abstract EV powertrain illustration"
      />
    );
  }

  return (
    <div className="relative h-[min(380px,50vh)] w-full overflow-hidden rounded-3xl border border-cyan-500/10 bg-gradient-to-b from-cyan-500/5 to-transparent md:h-[min(440px,55vh)]">
      <Scene />
    </div>
  );
}

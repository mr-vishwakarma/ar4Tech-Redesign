"use client";

import { useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { portfolioItems } from "@/content/site";
import { cn } from "@/lib/utils";

const categories = ["all", ...Array.from(new Set(portfolioItems.map((p) => p.category)))] as const;

export function GalleryGrid() {
  const [filter, setFilter] = useState<(typeof categories)[number]>("all");

  const items = useMemo(() => {
    if (filter === "all") return portfolioItems;
    return portfolioItems.filter((p) => p.category === filter);
  }, [filter]);

  return (
    <div>
      <div className="flex flex-wrap gap-2">
        {categories.map((c) => (
          <button
            key={c}
            type="button"
            onClick={() => setFilter(c)}
            className={cn(
              "rounded-full border px-4 py-1.5 text-xs font-semibold uppercase tracking-wide transition",
              filter === c
                ? "border-cyan-400/60 bg-cyan-500/15 text-cyan-100"
                : "border-white/10 text-[var(--muted)] hover:border-white/20",
            )}
          >
            {c === "all" ? "All" : c}
          </button>
        ))}
      </div>
      <motion.ul layout className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <AnimatePresence mode="popLayout">
          {items.map((item) => (
            <motion.li
              key={item.title}
              layout
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.98 }}
              transition={{ duration: 0.2 }}
              className="rounded-2xl border border-white/5 bg-[var(--card)]/80 p-5"
            >
              <p className="text-xs font-semibold uppercase tracking-wider text-cyan-400/80">
                {item.category}
              </p>
              <h3 className="mt-2 text-lg font-semibold">{item.title}</h3>
              <p className="mt-2 text-sm text-[var(--muted)]">{item.summary}</p>
              <div className="mt-4 aspect-video w-full rounded-xl bg-gradient-to-br from-cyan-500/10 to-teal-600/5 ring-1 ring-inset ring-white/5" />
            </motion.li>
          ))}
        </AnimatePresence>
      </motion.ul>
      <p className="mt-6 text-xs text-[var(--muted)]">
        Project photography and case studies can be added when assets are approved — placeholders
        above describe programme categories only.
      </p>
    </div>
  );
}

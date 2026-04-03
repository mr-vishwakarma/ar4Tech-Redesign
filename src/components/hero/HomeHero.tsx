import { Reveal } from "@/components/motion/Reveal";
import { Hero3D } from "@/components/hero/Hero3D";
import { Button } from "@/components/ui/Button";

export function HomeHero() {
  return (
    <section className="relative overflow-hidden border-b border-white/5">
      <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-16 sm:gap-12 sm:px-6 sm:py-20 lg:grid-cols-2 lg:py-24">
        <div>
          <Reveal>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-cyan-400/90">
              EV conversion · Training · Field support
            </p>
            <h1 className="mt-4 text-4xl font-bold leading-[1.1] tracking-tight text-foreground sm:text-5xl">
              Accelerate fleets with engineered retrofit programs
            </h1>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-[var(--muted)] sm:text-lg">
              AR4 Tech designs and delivers conversion pathways for two-wheelers, four-wheelers,
              and commercial vehicles — aligned with rigorous validation and responsible lifecycle
              practices.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button href="/contact">Talk to engineering</Button>
              <Button href="/products" variant="outline">
                View product lines
              </Button>
            </div>
            <p className="mt-6 text-xs text-[var(--muted)]">
              ARAI-aligned kits where applicable — confirm scope with our team for your platform.
            </p>
          </Reveal>
        </div>
        <Reveal delay={0.08} className="min-h-[280px]">
          <Hero3D />
          <p className="mt-3 text-center text-xs text-[var(--muted)]">
            Interactive scene loads after first paint; reduced-motion users see a static hero.
          </p>
        </Reveal>
      </div>
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#05080d] to-transparent" />
    </section>
  );
}

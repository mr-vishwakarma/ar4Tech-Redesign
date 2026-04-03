import Link from "next/link";
import { Reveal } from "@/components/motion/Reveal";
import { Card } from "@/components/ui/Card";
import { Section } from "@/components/ui/Section";
import { Button } from "@/components/ui/Button";
import { StatCounter } from "@/components/motion/StatCounter";
import { pillars, productCategories, stats, services } from "@/content/site";

export function HomeSections() {
  return (
    <>
      <Section id="pillars" className="pt-8">
        <Reveal>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-cyan-400/90">
            What we do
          </p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl">
            Retrofit · Refurbish · Repurpose · Recycle
          </h2>
          <p className="mt-3 max-w-2xl text-[var(--muted)]">
            Engineering expertise and manufacturing capability to convert ICE-driven vehicles to
            electric — with lifecycle-aware decisions and market support.
          </p>
        </Reveal>
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {pillars.map((p, i) => (
            <Reveal key={p.title} delay={i * 0.05}>
              <Card className="h-full">
                <h3 className="text-lg font-semibold text-cyan-200">{p.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[var(--muted)]">{p.body}</p>
              </Card>
            </Reveal>
          ))}
        </div>
        <div className="mt-8">
          <Button href="/about" variant="ghost">
            Read about our focus
          </Button>
        </div>
      </Section>

      <Section id="products" className="border-t border-white/5 bg-white/[0.02]">
        <Reveal>
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">Product lines</h2>
          <p className="mt-2 max-w-2xl text-[var(--muted)]">
            Explore conversion programs by vehicle class — each engagement starts with platform
            review and duty-cycle mapping.
          </p>
        </Reveal>
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {productCategories.map((c, i) => (
            <Reveal key={c.slug} delay={i * 0.06}>
              <Card className="flex h-full flex-col">
                <h3 className="text-xl font-semibold">{c.title}</h3>
                <p className="mt-2 flex-1 text-sm text-[var(--muted)]">{c.blurb}</p>
                <Link
                  href={c.href}
                  className="mt-4 text-sm font-semibold text-cyan-300 hover:text-cyan-200"
                >
                  View details →
                </Link>
              </Card>
            </Reveal>
          ))}
        </div>
      </Section>

      <Section id="services-preview">
        <Reveal>
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">Services</h2>
          <p className="mt-2 text-[var(--muted)]">
            Field-aligned programs from 2W through light four-wheelers.
          </p>
        </Reveal>
        <ul className="mt-8 grid gap-4 sm:grid-cols-2">
          {services.map((s, i) => (
            <Reveal key={s.title} delay={i * 0.04}>
              <li className="rounded-xl border border-white/5 bg-white/[0.02] px-4 py-3">
                <span className="font-medium text-foreground">{s.title}</span>
                <span className="mt-1 block text-sm text-[var(--muted)]">{s.body}</span>
              </li>
            </Reveal>
          ))}
        </ul>
        <div className="mt-8">
          <Button href="/services" variant="outline">
            All services
          </Button>
        </div>
      </Section>

      <Section id="impact" className="border-t border-white/5">
        <Reveal>
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">Impact snapshot</h2>
          <p className="mt-2 text-sm text-[var(--muted)]">
            Figures reflect program reporting — validate current numbers with AR4 before external
            use.
          </p>
        </Reveal>
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((s) => (
            <StatCounter key={s.label} value={s.value} suffix={s.suffix} label={s.label} />
          ))}
        </div>
      </Section>
    </>
  );
}

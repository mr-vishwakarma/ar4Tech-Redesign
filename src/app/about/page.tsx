import { Reveal } from "@/components/motion/Reveal";
import { Section } from "@/components/ui/Section";
import { StatCounter } from "@/components/motion/StatCounter";
import { stats } from "@/content/site";

export function generateMetadata() {
  return {
    title: "About",
    description:
      "Material saving, energy saving, faster EV adoption — AR4 Tech's focus on retrofit and lifecycle.",
  };
}

export default function AboutPage() {
  return (
    <>
      <Section className="pt-12 sm:pt-16">
        <Reveal>
          <h1 className="text-4xl font-bold tracking-tight">About AR4 Tech</h1>
          <p className="mt-3 max-w-2xl text-[var(--muted)]">
            AR4 Tech focuses on retrofit, refurbishment, repurposing, and recycling — so usable life
            extends, energy intensity drops, and EV adoption accelerates without always requiring
            brand-new vehicles. We pair manufacturing capability with after-sales support for
            operators who run real kilometres every day.
          </p>
        </Reveal>
        <div className="mt-12 grid gap-6 lg:grid-cols-2">
          <Reveal delay={0.05}>
            <div className="rounded-2xl border border-white/5 bg-white/[0.02] p-6">
              <h2 className="text-lg font-semibold text-cyan-200">Material & energy saving</h2>
              <p className="mt-2 text-sm text-[var(--muted)]">
                Responsible conversion reduces scrap pressure and aligns energy use with grid and
                depot realities.
              </p>
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="rounded-2xl border border-white/5 bg-white/[0.02] p-6">
              <h2 className="text-lg font-semibold text-cyan-200">Faster EV adoption</h2>
              <p className="mt-2 text-sm text-[var(--muted)]">
                Retrofit timelines can beat full fleet replacement when capital cycles are
                constrained — we help model the trade-offs honestly.
              </p>
            </div>
          </Reveal>
        </div>
      </Section>
      <Section className="border-t border-white/5">
        <Reveal>
          <h2 className="text-2xl font-bold tracking-tight">Impact snapshot</h2>
          <p className="mt-2 text-sm text-[var(--muted)]">
            Confirm current figures with AR4 before citing them in proposals or press.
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

import { Reveal } from "@/components/motion/Reveal";
import { Section } from "@/components/ui/Section";
import { Button } from "@/components/ui/Button";
import { services } from "@/content/site";

export function generateMetadata() {
  return {
    title: "Services & training",
    description:
      "EV conversion services, dual-power programs, and training aligned to workshop readiness.",
  };
}

export default function ServicesPage() {
  return (
    <Section className="pt-12 sm:pt-16">
      <Reveal>
        <h1 className="text-4xl font-bold tracking-tight">Services & training</h1>
        <p className="mt-3 max-w-2xl text-[var(--muted)]">
          From two-wheeler programs through light four-wheelers, AR4 Tech pairs engineered kits with
          training and field support. Training curricula and certification details are finalized with
          each cohort — reach out for the current schedule and locations.
        </p>
      </Reveal>
      <div className="mt-12 grid gap-6 md:grid-cols-2">
        {services.map((s, i) => (
          <Reveal key={s.title} delay={i * 0.05}>
            <article className="rounded-2xl border border-white/5 bg-white/[0.02] p-6">
              <h2 className="text-lg font-semibold text-foreground">{s.title}</h2>
              <p className="mt-2 text-sm text-[var(--muted)]">{s.body}</p>
            </article>
          </Reveal>
        ))}
      </div>
      <Reveal className="mt-12 rounded-2xl border border-cyan-500/20 bg-cyan-500/5 p-6">
        <h2 className="text-lg font-semibold">Training centre</h2>
        <p className="mt-2 text-sm text-[var(--muted)]">
          Professional EV conversion training is delivered through AR4&apos;s training programs.
          Dates, modules, and prerequisites are shared when you enquire — we do not publish
          placeholder schedules on this site.
        </p>
        <div className="mt-4">
          <Button href="/contact">Enquire about training</Button>
        </div>
      </Reveal>
    </Section>
  );
}

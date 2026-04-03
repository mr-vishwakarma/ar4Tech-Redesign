import { Reveal } from "@/components/motion/Reveal";
import { Section } from "@/components/ui/Section";
import { Button } from "@/components/ui/Button";

export function generateMetadata() {
  return {
    title: "Commercial vehicle EV conversion",
    description: "Buses, LCVs, and fleet platforms — scalable architectures and service programs.",
  };
}

export default function CommercialPage() {
  return (
    <Section className="pt-12 sm:pt-16">
      <Reveal>
        <h1 className="text-4xl font-bold tracking-tight">Commercial vehicles</h1>
        <p className="mt-3 max-w-2xl text-[var(--muted)]">
          Buses, LCVs, and fleet platforms require coordinated powertrain architecture, depot
          charging alignment, and operator training. We design scalable retrofit programs with
          clear after-sales support.
        </p>
      </Reveal>
      <ul className="mt-10 grid gap-4 sm:grid-cols-2">
        {[
          "Fleet profiling and route energy modelling",
          "Depot and opportunity charging considerations",
          "Maintenance playbooks and spare strategy",
          "Stakeholder training for drivers and workshop staff",
        ].map((item, i) => (
          <Reveal key={item} delay={i * 0.04}>
            <li className="rounded-xl border border-white/5 bg-white/[0.02] px-4 py-3 text-sm text-[var(--muted)]">
              {item}
            </li>
          </Reveal>
        ))}
      </ul>
      <div className="mt-10">
        <Button href="/contact">Talk to engineering</Button>
      </div>
    </Section>
  );
}

import { Reveal } from "@/components/motion/Reveal";
import { Section } from "@/components/ui/Section";
import { Button } from "@/components/ui/Button";

export function generateMetadata() {
  return {
    title: "Two-wheeler EV conversion",
    description: "Mopeds, scooters, and motorcycles — compact packs and thermal-aware integration.",
  };
}

export default function TwoWheelerPage() {
  return (
    <Section className="pt-12 sm:pt-16">
      <Reveal>
        <h1 className="text-4xl font-bold tracking-tight">Two-wheeler</h1>
        <p className="mt-3 max-w-2xl text-[var(--muted)]">
          Programs for mopeds, scooters, and motorcycles where packaging density, rider safety, and
          service access drive the integration plan. We align controller, motor, and battery choices
          with your duty cycle and regional requirements.
        </p>
      </Reveal>
      <ul className="mt-10 grid gap-4 sm:grid-cols-2">
        {[
          "Platform review and structural mounting strategy",
          "Thermal and ingress considerations for Indian operating conditions",
          "BMS and charger interoperability with field support",
          "ARAI-aligned pathways where applicable (confirm per SKU)",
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

import { Reveal } from "@/components/motion/Reveal";
import { Section } from "@/components/ui/Section";
import { Button } from "@/components/ui/Button";

export function generateMetadata() {
  return {
    title: "Four-wheeler EV conversion",
    description: "Light four-wheelers and load carriers — duty-matched motors, BMS, and safety interlocks.",
  };
}

export default function FourWheelerPage() {
  return (
    <Section className="pt-12 sm:pt-16">
      <Reveal>
        <h1 className="text-4xl font-bold tracking-tight">Four-wheeler</h1>
        <p className="mt-3 max-w-2xl text-[var(--muted)]">
          Light four-wheelers and load carriers benefit from torque-forward tuning, robust braking
          interfaces, and cabin-grade wiring discipline. We work with fleet operators to phase
          conversions without unnecessary downtime.
        </p>
      </Reveal>
      <ul className="mt-10 grid gap-4 sm:grid-cols-2">
        {[
          "Load-aware motor and inverter selection",
          "HV safety interlocks and isolation strategy",
          "Thermal management for sustained gradients",
          "Validation and documentation aligned to your deployment model",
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

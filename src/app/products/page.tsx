import Link from "next/link";
import { Reveal } from "@/components/motion/Reveal";
import { Card } from "@/components/ui/Card";
import { Section } from "@/components/ui/Section";
import { productCategories } from "@/content/site";

export function generateMetadata() {
  return {
    title: "Products",
    description: "EV conversion kits and programs by vehicle class — two-wheeler, four-wheeler, and commercial.",
  };
}

export default function ProductsPage() {
  return (
    <Section className="pt-12 sm:pt-16">
      <Reveal>
        <h1 className="text-4xl font-bold tracking-tight">Products</h1>
        <p className="mt-3 max-w-2xl text-[var(--muted)]">
          Conversion kits and integration programs are scoped per platform. Start with the line
          closest to your fleet — our team validates fitment, thermal behaviour, and compliance
          pathways.
        </p>
      </Reveal>
      <div className="mt-12 grid gap-6 md:grid-cols-3">
        {productCategories.map((c, i) => (
          <Reveal key={c.slug} delay={i * 0.06}>
            <Card className="flex h-full flex-col">
              <h2 className="text-xl font-semibold">{c.title}</h2>
              <p className="mt-2 flex-1 text-sm text-[var(--muted)]">{c.blurb}</p>
              <Link
                href={c.href}
                className="mt-4 text-sm font-semibold text-cyan-300 hover:text-cyan-200"
              >
                Open {c.title.toLowerCase()} →
              </Link>
            </Card>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}

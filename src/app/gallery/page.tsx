import { Reveal } from "@/components/motion/Reveal";
import { Section } from "@/components/ui/Section";
import { GalleryGrid } from "@/components/gallery/GalleryGrid";

export function generateMetadata() {
  return {
    title: "Gallery",
    description: "Selected project categories across transport, LCV, two-wheeler, and support programmes.",
  };
}

export default function GalleryPage() {
  return (
    <Section className="pt-12 sm:pt-16">
      <Reveal>
        <h1 className="text-4xl font-bold tracking-tight">Gallery</h1>
        <p className="mt-3 max-w-2xl text-[var(--muted)]">
          Explore representative categories from AR4&apos;s conversion work. Filter by segment — each
          card is a programme summary until media is signed off for public use.
        </p>
      </Reveal>
      <div className="mt-10">
        <GalleryGrid />
      </div>
    </Section>
  );
}

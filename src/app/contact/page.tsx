import { Reveal } from "@/components/motion/Reveal";
import { Section } from "@/components/ui/Section";
import { ContactForm } from "@/components/contact/ContactForm";
import { company } from "@/content/site";

export function generateMetadata() {
  return {
    title: "Contact",
    description: `Reach ${company.name} in Coimbatore — phone, email, and enquiry form.`,
  };
}

export default function ContactPage() {
  return (
    <Section className="pt-12 sm:pt-16">
      <div className="grid gap-12 lg:grid-cols-2">
        <div>
          <Reveal>
            <h1 className="text-4xl font-bold tracking-tight">Contact</h1>
            <p className="mt-3 text-[var(--muted)]">
              Share your platform, fleet size, and timeline — our team routes enquiries to the right
              engineering lead.
            </p>
          </Reveal>
          <Reveal className="mt-8 space-y-3 text-sm text-[var(--muted)]" delay={0.06}>
            <p>
              <span className="font-medium text-foreground">Phone: </span>
              <a className="hover:text-cyan-300" href={`tel:${company.phonePrimary.replace(/\s/g, "")}`}>
                {company.phonePrimary}
              </a>
              <br />
              <a className="hover:text-cyan-300" href={`tel:${company.phoneSecondary.replace(/\s/g, "")}`}>
                {company.phoneSecondary}
              </a>
            </p>
            <p>
              <span className="font-medium text-foreground">Email: </span>
              <a className="hover:text-cyan-300" href={`mailto:${company.email}`}>
                {company.email}
              </a>
            </p>
            <p>
              <span className="font-medium text-foreground">Address: </span>
              {company.address}
            </p>
          </Reveal>
        </div>
        <Reveal delay={0.08}>
          <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-6 sm:p-8">
            <ContactForm />
          </div>
        </Reveal>
      </div>
    </Section>
  );
}

import Link from "next/link";
import { company, nav } from "@/content/site";

export function Footer() {
  return (
    <footer className="mt-auto border-t border-white/5 bg-[#04070c]">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-3">
        <div>
          <p className="text-sm font-semibold text-foreground">{company.name}</p>
          <p className="mt-2 max-w-xs text-sm leading-relaxed text-[var(--muted)]">
            {company.description}
          </p>
        </div>
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-cyan-400/90">
            Explore
          </p>
          <ul className="mt-3 space-y-2">
            {nav.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="text-sm text-[var(--muted)] transition-colors hover:text-foreground"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-cyan-400/90">
            Contact
          </p>
          <ul className="mt-3 space-y-2 text-sm text-[var(--muted)]">
            <li>
              <a className="hover:text-foreground" href={`tel:${company.phonePrimary.replace(/\s/g, "")}`}>
                {company.phonePrimary}
              </a>
            </li>
            <li>
              <a className="hover:text-foreground" href={`tel:${company.phoneSecondary.replace(/\s/g, "")}`}>
                {company.phoneSecondary}
              </a>
            </li>
            <li>
              <a className="hover:text-foreground" href={`mailto:${company.email}`}>
                {company.email}
              </a>
            </li>
            <li className="pt-1 leading-relaxed">{company.address}</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/5 py-6 text-center text-xs text-[var(--muted)]">
        © {new Date().getFullYear()} {company.name}. All rights reserved.
      </div>
    </footer>
  );
}

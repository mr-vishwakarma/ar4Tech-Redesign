import Link from "next/link";
import { cn } from "@/lib/utils";

type ButtonProps = {
  children: React.ReactNode;
  className?: string;
  variant?: "primary" | "ghost" | "outline";
  href?: string;
  type?: "button" | "submit";
  disabled?: boolean;
};

export function Button({
  children,
  className,
  variant = "primary",
  href,
  type = "button",
  disabled,
}: ButtonProps) {
  const base =
    "inline-flex items-center justify-center gap-2 rounded-xl px-5 py-2.5 text-sm font-semibold tracking-tight transition-all duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-400 disabled:pointer-events-none disabled:opacity-50";
  const styles = {
    primary:
      "bg-gradient-to-r from-cyan-500 to-teal-500 text-slate-950 shadow-[0_0_24px_var(--glow)] hover:brightness-110 active:scale-[0.98]",
    ghost: "bg-white/5 text-foreground hover:bg-white/10",
    outline:
      "border border-cyan-500/40 text-foreground hover:border-cyan-400/80 hover:bg-cyan-500/10",
  }[variant];

  if (href) {
    return (
      <Link href={href} className={cn(base, styles, className)}>
        {children}
      </Link>
    );
  }

  return (
    <button type={type} disabled={disabled} className={cn(base, styles, className)}>
      {children}
    </button>
  );
}

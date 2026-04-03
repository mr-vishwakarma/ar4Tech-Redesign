import { cn } from "@/lib/utils";

export function Card({
  children,
  className,
  hover = true,
}: {
  children: React.ReactNode;
  className?: string;
  hover?: boolean;
}) {
  return (
    <div
      className={cn(
        "rounded-2xl border border-[var(--card-border)] bg-[var(--card)]/80 p-6 shadow-[0_0_0_1px_rgba(255,255,255,0.03)_inset] backdrop-blur-sm",
        hover &&
          "transition-transform duration-300 hover:-translate-y-0.5 hover:border-cyan-500/25 hover:shadow-[0_20px_50px_-20px_rgba(34,211,238,0.15)]",
        className,
      )}
    >
      {children}
    </div>
  );
}

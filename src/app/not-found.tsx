import Link from "next/link";
import { Button } from "@/components/ui/Button";

export default function NotFound() {
  return (
    <div className="mx-auto flex min-h-[50vh] max-w-lg flex-col items-center justify-center px-4 py-24 text-center">
      <p className="text-sm font-semibold text-cyan-400">404</p>
      <h1 className="mt-2 text-2xl font-bold tracking-tight">Page not found</h1>
      <p className="mt-2 text-[var(--muted)]">
        The page you are looking for does not exist or has moved.
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Button href="/">Back home</Button>
        <Button href="/contact" variant="outline">
          Contact
        </Button>
      </div>
      <Link href="/" className="mt-6 text-sm text-cyan-400/80 hover:text-cyan-300">
        ar4-tech.com
      </Link>
    </div>
  );
}

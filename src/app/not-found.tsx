import { Flame } from "lucide-react";
import { LinkButton } from "@/components/ui/link-button";

export default function NotFound() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-6 bg-brand-wash px-4 text-center">
      <span aria-hidden className="flex size-16 items-center justify-center rounded-2xl bg-brand-gradient text-white shadow-glow-coral">
        <Flame className="size-8" />
      </span>
      <div className="space-y-2">
        <p className="text-caption font-semibold uppercase tracking-[0.18em] text-coral">Page not found</p>
        <h1 className="font-display text-h1 text-foreground sm:text-display">This candle has burned out</h1>
        <p className="mx-auto max-w-md text-body text-foreground-muted">The page you are looking for has moved or no longer exists.</p>
      </div>
      <div className="flex flex-wrap justify-center gap-3">
        <LinkButton href="/" size="lg">
          Back to home
        </LinkButton>
        <LinkButton href="/catalogue" size="lg" variant="secondary">
          Browse the shop
        </LinkButton>
      </div>
    </main>
  );
}

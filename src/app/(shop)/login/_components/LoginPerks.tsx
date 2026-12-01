import { Package, ShieldCheck, Sparkles, Star, Truck } from "lucide-react";
import type { LucideIcon } from "lucide-react";

const PERKS: { icon: LucideIcon; text: string }[] = [
  { icon: Package, text: "See every order you have placed in one place" },
  { icon: Truck, text: "Follow live delivery status updates" },
  { icon: Star, text: "Review the pieces you have bought" },
  { icon: Sparkles, text: "Check out faster with saved addresses" },
];

export function LoginPerks() {
  return (
    <div className="flex h-full flex-col justify-between gap-10 bg-hero-gradient p-8 text-white sm:p-10">
      <div className="space-y-6">
        <div className="space-y-3">
          <p className="text-caption font-semibold uppercase tracking-[0.18em] text-white/70">The Little Cozy Moonshine</p>
          <h1 className="font-display text-h1 sm:text-display">Your cozy account awaits</h1>
          <p className="text-body text-white/70">Sign in to see your orders, saved addresses and studio updates.</p>
        </div>
        <ul className="space-y-3">
          {PERKS.map(({ icon: Icon, text }) => (
            <li key={text} className="flex items-center gap-3">
              <span className="flex size-8 shrink-0 items-center justify-center rounded-md bg-white/10">
                <Icon className="size-4" aria-hidden />
              </span>
              <span className="text-body text-white/90">{text}</span>
            </li>
          ))}
        </ul>
      </div>
      <p className="flex items-center gap-2 text-caption text-white/60">
        <ShieldCheck className="size-4" aria-hidden />
        No password needed. No spam, ever.
      </p>
    </div>
  );
}

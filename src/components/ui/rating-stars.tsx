"use client";

import { Star } from "lucide-react";
import { cn } from "@/lib/cn";

interface RatingStarsProps {
  value: number;
  size?: "sm" | "md" | "lg";
  onChange?: (value: number) => void;
  className?: string;
}

const sizes = { sm: "size-3.5", md: "size-4", lg: "size-7" };

export function RatingStars({ value, size = "md", onChange, className }: RatingStarsProps) {
  const rounded = Math.round(value);
  if (onChange) {
    return (
      <div role="radiogroup" aria-label="Rating" className={cn("flex items-center gap-1", className)}>
        {[1, 2, 3, 4, 5].map((n) => (
          <button
            key={n}
            type="button"
            role="radio"
            aria-checked={rounded === n}
            aria-label={`${n} star${n === 1 ? "" : "s"}`}
            onClick={() => onChange(n)}
            className="rounded p-0.5 transition-transform hover:scale-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-coral"
          >
            <Star className={cn(sizes[size], n <= rounded ? "fill-warning text-warning" : "text-border-strong")} aria-hidden />
          </button>
        ))}
      </div>
    );
  }
  return (
    <span className={cn("inline-flex items-center gap-0.5", className)} aria-label={`${value.toFixed(1)} out of 5`}>
      {[1, 2, 3, 4, 5].map((n) => (
        <Star key={n} className={cn(sizes[size], n <= rounded ? "fill-warning text-warning" : "text-border-strong")} aria-hidden />
      ))}
    </span>
  );
}

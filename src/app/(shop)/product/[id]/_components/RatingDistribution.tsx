import { Star } from "lucide-react";
import { Card } from "@/components/ui/card";
import { RatingStars } from "@/components/ui/rating-stars";
import { plural } from "@/lib/format";
import type { RatingSummary } from "@/types/api";

const STARS = [5, 4, 3, 2, 1];

export function RatingDistribution({ summary }: { summary: RatingSummary }) {
  return (
    <Card padding="md" className="space-y-5">
      <div className="flex items-end gap-3">
        <span className="font-display text-display text-foreground">{summary.average !== null ? summary.average.toFixed(1) : "0.0"}</span>
        <div className="space-y-1 pb-1">
          <RatingStars value={summary.average ?? 0} />
          <p className="text-caption text-foreground-muted">{plural(summary.count, "review")}</p>
        </div>
      </div>
      <ul className="space-y-2">
        {STARS.map((star) => {
          const count = summary.distribution[String(star)] ?? 0;
          const percent = summary.count > 0 ? Math.round((count / summary.count) * 100) : 0;
          return (
            <li key={star} className="flex items-center gap-3 text-body-sm">
              <span className="sr-only">{`${plural(star, "star")}: ${plural(count, "review")}`}</span>
              <span aria-hidden className="inline-flex w-8 items-center gap-1 text-foreground-muted">
                {star}
                <Star className="size-3 fill-warning text-warning" />
              </span>
              <span aria-hidden className="h-2 flex-1 overflow-hidden rounded-full bg-surface-muted">
                <span className="block h-full rounded-full bg-mint" style={{ width: `${percent}%` }} />
              </span>
              <span aria-hidden className="w-8 text-right tabular-nums text-foreground-muted">
                {count}
              </span>
            </li>
          );
        })}
      </ul>
    </Card>
  );
}

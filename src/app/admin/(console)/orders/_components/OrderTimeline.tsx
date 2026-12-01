import { OrderStatusBadge } from "@/components/ui/status-badge";
import { cn } from "@/lib/cn";
import { formatDateTime } from "@/lib/format";
import type { OrderEvent } from "@/types/api";
import { DetailSection } from "./DetailSection";

export function OrderTimeline({ events }: { events: OrderEvent[] }) {
  const newestFirst = [...events].reverse();

  return (
    <DetailSection title="Status timeline">
      {newestFirst.length === 0 ? (
        <p className="text-body text-foreground-muted">No status changes yet.</p>
      ) : (
        <ol className="space-y-0">
          {newestFirst.map((event, index) => (
            <li key={`${event.timestamp}-${event.status}`} className="relative flex gap-3 pb-4 last:pb-0">
              {index < newestFirst.length - 1 ? <span aria-hidden className="absolute left-[5px] top-4 h-full w-px bg-border" /> : null}
              <span aria-hidden className={cn("relative mt-1.5 size-[11px] shrink-0 rounded-full", index === 0 ? "bg-coral" : "bg-border-strong")} />
              <div className="min-w-0 space-y-1">
                <div className="flex flex-wrap items-center gap-2">
                  <OrderStatusBadge status={event.status} />
                  <time dateTime={event.timestamp} className="text-caption text-foreground-muted">
                    {formatDateTime(event.timestamp)}
                  </time>
                </div>
                {event.note ? <p className="whitespace-pre-wrap text-body-sm text-foreground">{event.note}</p> : null}
              </div>
            </li>
          ))}
        </ol>
      )}
    </DetailSection>
  );
}

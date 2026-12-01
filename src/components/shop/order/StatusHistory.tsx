import { OrderStatusBadge } from "@/components/ui/status-badge";
import { formatDateTime } from "@/lib/format";
import type { OrderEvent } from "@/types/api";

export function StatusHistory({ history }: { history: OrderEvent[] }) {
  if (!history.length) return null;
  const newestFirst = [...history].sort((a, b) => b.timestamp.localeCompare(a.timestamp));

  return (
    <ol className="space-y-3" aria-label="Status updates">
      {newestFirst.map((event) => (
        <li key={`${event.status}-${event.timestamp}`} className="flex flex-col gap-1 border-l-2 border-border pl-3 sm:flex-row sm:items-start sm:gap-3">
          <OrderStatusBadge status={event.status} />
          <div className="min-w-0 flex-1">
            {event.note ? <p className="text-body-sm text-foreground">{event.note}</p> : null}
            <p className="text-caption font-normal text-foreground-muted">{formatDateTime(event.timestamp)}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}

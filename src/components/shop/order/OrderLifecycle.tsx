import { Check, Dot } from "lucide-react";
import { Banner } from "@/components/ui/banner";
import { cn } from "@/lib/cn";
import { formatDateTime } from "@/lib/format";
import type { OrderEvent, OrderStatus } from "@/types/api";

type StepState = "done" | "current" | "future";

const LIFECYCLE: { status: OrderStatus; label: string; description: string }[] = [
  { status: "New", label: "New", description: "Order received at the studio" },
  { status: "Contacted", label: "Contacted", description: "We reached out to you" },
  { status: "Confirmed", label: "Confirmed", description: "Details verified and scheduled" },
  { status: "Preparing", label: "Preparing", description: "Hand-poured and curing" },
  { status: "Ready", label: "Ready", description: "Packed and ready to ship" },
  { status: "Shipped", label: "Shipped", description: "With our courier partner" },
  { status: "Delivered", label: "Delivered", description: "Enjoy your cozy glow" },
];

const circleClasses: Record<StepState, string> = {
  done: "bg-mint text-white",
  current: "bg-mint text-white ring-4 ring-mint/20",
  future: "border border-border-strong bg-surface text-foreground-subtle",
};

function reachedAt(history: OrderEvent[], status: OrderStatus): string | null {
  const event = history.find((entry) => entry.status === status);
  return event ? event.timestamp : null;
}

function LifecycleStepper({ status, history }: { status: OrderStatus; history: OrderEvent[] }) {
  const currentIndex = LIFECYCLE.findIndex((step) => step.status === status);

  return (
    <ol className="flex flex-col lg:flex-row" aria-label="Order progress">
      {LIFECYCLE.map((step, index) => {
        const state: StepState = index < currentIndex ? "done" : index === currentIndex ? "current" : "future";
        const timestamp = state === "future" ? null : reachedAt(history, step.status);
        const isLast = index === LIFECYCLE.length - 1;
        return (
          <li
            key={step.status}
            aria-current={state === "current" ? "step" : undefined}
            className="relative flex flex-1 gap-3 pb-6 last:pb-0 lg:flex-col lg:items-center lg:gap-2 lg:pb-0 lg:text-center"
          >
            {!isLast ? (
              <span
                aria-hidden
                className={cn(
                  "absolute bottom-0 left-3 top-7 w-px lg:bottom-auto lg:left-[calc(50%+1.25rem)] lg:right-[calc(-50%+1.25rem)] lg:top-3 lg:h-px lg:w-auto",
                  index < currentIndex ? "bg-mint" : "bg-border-strong",
                )}
              />
            ) : null}
            <span className={cn("relative z-10 flex size-6 shrink-0 items-center justify-center rounded-full text-caption", circleClasses[state])}>
              {state === "done" ? <Check className="size-3.5" aria-hidden /> : state === "current" ? <Dot className="size-5" aria-hidden /> : index + 1}
            </span>
            <div className="min-w-0 space-y-0.5 lg:px-1">
              <p className={cn("text-body-sm", state === "future" ? "text-foreground-muted" : "font-semibold text-foreground")}>
                {step.label}
                <span className="sr-only">{state === "done" ? ", completed" : state === "current" ? ", current step" : ", upcoming"}</span>
              </p>
              <p className="text-caption font-normal text-foreground-muted">{step.description}</p>
              {timestamp ? <p className="text-caption text-foreground-subtle">{formatDateTime(timestamp)}</p> : null}
            </div>
          </li>
        );
      })}
    </ol>
  );
}

export function OrderProgress({ status, history }: { status: OrderStatus; history: OrderEvent[] }) {
  if (status === "Cancelled") {
    const cancellation = [...history].reverse().find((event) => event.status === "Cancelled");
    return (
      <Banner
        tone="danger"
        title="This order was cancelled"
        description={cancellation?.note || "If you have questions about this, message the studio and we will help."}
      />
    );
  }
  return <LifecycleStepper status={status} history={history} />;
}

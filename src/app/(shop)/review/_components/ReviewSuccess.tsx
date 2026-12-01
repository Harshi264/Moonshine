import type { ReactNode } from "react";
import { Check } from "lucide-react";

interface ReviewSuccessProps {
  message: string;
  title?: string;
  actions?: ReactNode;
}

export function ReviewSuccess({ message, title = "Thank you for your review", actions }: ReviewSuccessProps) {
  return (
    <div role="status" className="animate-fade-up flex flex-col items-center gap-4 py-6 text-center">
      <span className="animate-pop-in flex size-14 items-center justify-center rounded-full bg-mint-soft text-mint">
        <Check className="size-7" aria-hidden />
      </span>
      <div className="space-y-1">
        <h2 className="font-display text-h2 text-foreground">{title}</h2>
        <p className="mx-auto max-w-md text-body text-foreground-muted">{message}</p>
      </div>
      {actions ? <div className="flex flex-col gap-2 sm:flex-row">{actions}</div> : null}
    </div>
  );
}

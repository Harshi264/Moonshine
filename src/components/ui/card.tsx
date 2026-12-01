import type { HTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/cn";

export interface CardProps extends HTMLAttributes<HTMLDivElement> {
  as?: "div" | "section" | "article";
  padding?: "none" | "sm" | "md" | "lg";
  interactive?: boolean;
}

const paddings = { none: "", sm: "p-4", md: "p-6", lg: "p-5 sm:p-8" };

export function Card({ as: Component = "div", padding = "md", interactive = false, className, children, ...props }: CardProps) {
  return (
    <Component
      className={cn(
        "rounded-lg border border-border bg-surface shadow-card-soft",
        paddings[padding],
        interactive &&
          "spotlight cursor-pointer transition-all duration-200 hover:-translate-y-0.5 hover:border-border-strong hover:shadow-panel active:translate-y-0",
        className,
      )}
      {...props}
    >
      {children}
    </Component>
  );
}

export interface SectionCardProps extends Omit<HTMLAttributes<HTMLDivElement>, "title"> {
  title?: ReactNode;
  description?: ReactNode;
  actions?: ReactNode;
  padding?: "sm" | "md" | "lg";
}

export function SectionCard({ title, description, actions, padding = "md", className, children, ...props }: SectionCardProps) {
  return (
    <Card padding={padding} className={cn("space-y-4", className)} {...props}>
      {(title || description || actions) && (
        <div className="flex items-start justify-between gap-4 border-b border-border pb-4">
          <div className="space-y-1">
            {title ? <h2 className="text-base font-semibold text-foreground">{title}</h2> : null}
            {description ? <p className="text-[13px] text-foreground-muted">{description}</p> : null}
          </div>
          {actions ? <div className="shrink-0">{actions}</div> : null}
        </div>
      )}
      {children}
    </Card>
  );
}

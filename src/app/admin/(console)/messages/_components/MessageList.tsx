"use client";

import { MessageStatusBadge } from "@/components/ui/status-badge";
import { cn } from "@/lib/cn";
import { formatDate } from "@/lib/format";
import type { ContactMessage } from "@/types/api";

interface MessageListProps {
  messages: ContactMessage[];
  selectedId: string | null;
  onSelect: (message: ContactMessage) => void;
}

export function MessageList({ messages, selectedId, onSelect }: MessageListProps) {
  return (
    <ul className="divide-y divide-border" aria-label="Messages">
      {messages.map((message) => {
        const selected = message.id === selectedId;
        const unread = message.status === "unread";
        return (
          <li key={message.id}>
            <button
              type="button"
              onClick={() => onSelect(message)}
              aria-current={selected ? "true" : undefined}
              className={cn(
                "spotlight relative block w-full px-4 py-3.5 text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-coral",
                selected ? "bg-coral-soft" : "hover:bg-surface-tint/60",
              )}
            >
              {selected ? <span aria-hidden className="absolute inset-y-0 left-0 w-0.5 bg-coral" /> : null}
              <div className="flex items-start justify-between gap-3">
                <p className={cn("min-w-0 truncate text-body text-foreground", unread ? "font-semibold" : "font-medium")}>
                  {unread ? <span className="sr-only">Unread: </span> : null}
                  {message.name}
                </p>
                <time dateTime={message.createdAt} className="shrink-0 text-caption text-foreground-muted">
                  {formatDate(message.createdAt)}
                </time>
              </div>
              <p className={cn("truncate text-body-sm", unread ? "font-medium text-foreground" : "text-foreground-muted")}>{message.subject}</p>
              <div className="mt-1 flex items-center justify-between gap-3">
                <p className="min-w-0 truncate text-body-sm text-foreground-muted">{message.message}</p>
                <MessageStatusBadge status={message.status} />
              </div>
            </button>
          </li>
        );
      })}
    </ul>
  );
}

"use client";

import { useState } from "react";
import { ArrowLeft, Mail, MessageCircle, Phone, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { buttonClasses } from "@/components/ui/button-styles";
import { Card } from "@/components/ui/card";
import { ConfirmDialog } from "@/components/ui/confirm-dialog";
import { Img } from "@/components/ui/image";
import { MessageStatusBadge } from "@/components/ui/status-badge";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/context/ToastContext";
import { errorMessage } from "@/lib/api/errors";
import { adminApi } from "@/lib/api/admin";
import { formatDateTime, whatsappLink } from "@/lib/format";
import type { ContactMessage } from "@/types/api";

const REPLY_NOTE_MAX = 2000;

interface MessageDetailProps {
  message: ContactMessage;
  onBack: () => void;
  onUpdated: (message: ContactMessage) => void;
  onDeleted: () => void;
}

function ContactLinks({ message }: { message: ContactMessage }) {
  const linkClass = buttonClasses("secondary", "sm");
  const greeting = `Hi ${message.name}, thanks for writing to The Little Cozy Moonshine about "${message.subject}".`;
  return (
    <div className="flex flex-wrap gap-2">
      <a href={`mailto:${message.email}?subject=${encodeURIComponent(`Re: ${message.subject}`)}`} className={linkClass}>
        <Mail className="size-4" aria-hidden />
        Reply by email
      </a>
      <a href={whatsappLink(message.phone, greeting)} target="_blank" rel="noopener noreferrer" className={linkClass}>
        <MessageCircle className="size-4" aria-hidden />
        WhatsApp
      </a>
      <a href={`tel:${message.phone}`} className={linkClass}>
        <Phone className="size-4" aria-hidden />
        Call
      </a>
    </div>
  );
}

export function MessageDetail({ message, onBack, onUpdated, onDeleted }: MessageDetailProps) {
  const { showToast } = useToast();
  const savedNote = message.replyNote ?? "";
  const [replyNote, setReplyNote] = useState(savedNote);
  const [saving, setSaving] = useState(false);
  const [confirmingDelete, setConfirmingDelete] = useState(false);
  const replied = message.status === "replied";

  const save = async () => {
    setSaving(true);
    try {
      const updated = await adminApi.messages.update(message.id, { status: "replied", replyNote: replyNote.trim() });
      showToast(replied ? "Reply note saved." : "Marked as replied.", "success");
      onUpdated(updated);
    } catch (error) {
      showToast(errorMessage(error), "error");
    } finally {
      setSaving(false);
    }
  };

  return (
    <Card padding="none" as="article" aria-labelledby={`message-${message.id}-subject`}>
      <div className="space-y-3 border-b border-border p-5">
        <Button variant="ghost" size="sm" className="-ml-2 lg:hidden" leadingIcon={<ArrowLeft className="size-4" aria-hidden />} onClick={onBack}>
          Back to inbox
        </Button>
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div className="min-w-0 space-y-1">
            <h2 id={`message-${message.id}-subject`} className="font-display text-h3 text-foreground">
              {message.subject}
            </h2>
            <p className="text-body-sm text-foreground-muted">
              From <span className="font-medium text-foreground">{message.name}</span> · {formatDateTime(message.createdAt)}
            </p>
          </div>
          <MessageStatusBadge status={message.status} />
        </div>
        <p className="break-all text-body-sm text-foreground-muted">
          {message.email} · {message.phone}
        </p>
        <ContactLinks message={message} />
      </div>

      <div className="space-y-5 p-5">
        <p className="whitespace-pre-wrap text-body text-foreground">{message.message}</p>

        {message.imageUrl ? (
          <figure className="space-y-2">
            <a href={message.imageUrl} target="_blank" rel="noopener noreferrer" className="block w-full max-w-xs rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-coral">
              <Img src={message.imageUrl} alt={`Reference image from ${message.name}`} className="aspect-square w-full rounded-lg border border-border" sizes="320px" />
            </a>
            <figcaption className="text-caption text-foreground-muted">Reference image. Opens full size in a new tab.</figcaption>
          </figure>
        ) : null}

        <div className="space-y-3 border-t border-border pt-5">
          <Textarea
            label="Reply note"
            hint={message.repliedAt ? `Replied ${formatDateTime(message.repliedAt)}` : "What you told the customer, for your team."}
            value={replyNote}
            counterMax={REPLY_NOTE_MAX}
            maxLength={REPLY_NOTE_MAX}
            onChange={(event) => setReplyNote(event.target.value)}
          />
          <div className="flex flex-wrap items-center justify-between gap-2">
            <Button variant="danger-ghost" size="sm" leadingIcon={<Trash2 className="size-4" aria-hidden />} onClick={() => setConfirmingDelete(true)}>
              Delete
            </Button>
            <Button
              variant={replied ? "secondary" : "primary"}
              loading={saving}
              disabled={replied && replyNote.trim() === savedNote.trim()}
              onClick={() => void save()}
            >
              {replied ? "Save note" : "Mark as replied"}
            </Button>
          </div>
        </div>
      </div>

      <ConfirmDialog
        open={confirmingDelete}
        onClose={() => setConfirmingDelete(false)}
        onConfirm={async () => {
          await adminApi.messages.remove(message.id);
          setConfirmingDelete(false);
          showToast("Message deleted.", "success");
          onDeleted();
        }}
        tone="danger"
        icon={Trash2}
        title="Delete this message?"
        description={`The message from ${message.name} is removed for good. This can't be undone.`}
        consequences={message.imageUrl ? ["The reference image link is removed with it."] : undefined}
        confirmLabel="Delete message"
        cancelLabel="Keep message"
      />
    </Card>
  );
}

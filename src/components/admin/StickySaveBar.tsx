"use client";

import { Button } from "@/components/ui/button";

interface StickySaveBarProps {
  dirty: boolean;
  saving: boolean;
  onCancel: () => void;
  saveLabel?: string;
}

export function StickySaveBar({ dirty, saving, onCancel, saveLabel = "Save changes" }: StickySaveBarProps) {
  return (
    <div className="sticky bottom-0 z-10 -mx-4 flex items-center justify-end gap-3 border-t border-border bg-surface/90 px-4 py-3 backdrop-blur-sm sm:mx-0 sm:rounded-lg sm:border">
      {dirty ? <span className="mr-auto text-caption text-foreground-muted">Unsaved changes</span> : null}
      <Button variant="ghost" onClick={onCancel} disabled={saving}>
        Cancel
      </Button>
      <Button type="submit" loading={saving} disabled={!dirty}>
        {saveLabel}
      </Button>
    </div>
  );
}

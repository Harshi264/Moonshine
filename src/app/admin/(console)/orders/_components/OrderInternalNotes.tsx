"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/context/ToastContext";
import { errorMessage } from "@/lib/api/errors";
import { adminApi } from "@/lib/api/admin";
import type { AdminOrder } from "@/types/api";
import { DetailSection } from "./DetailSection";

const NOTES_MAX = 2000;

interface OrderInternalNotesProps {
  order: AdminOrder;
  onSaved: () => void;
}

export function OrderInternalNotes({ order, onSaved }: OrderInternalNotesProps) {
  const { showToast } = useToast();
  const saved = order.internalNotes ?? "";
  const [notes, setNotes] = useState(saved);
  const [saving, setSaving] = useState(false);

  const save = async () => {
    setSaving(true);
    try {
      await adminApi.orders.update(order.id, { internalNotes: notes.trim() });
      showToast("Internal notes saved.", "success");
      onSaved();
    } catch (error) {
      showToast(errorMessage(error), "error");
    } finally {
      setSaving(false);
    }
  };

  return (
    <DetailSection title="Internal notes">
      <Textarea
        label="Only your team sees these"
        placeholder="Scent prep, packing, courier tracking…"
        value={notes}
        counterMax={NOTES_MAX}
        maxLength={NOTES_MAX}
        onChange={(event) => setNotes(event.target.value)}
      />
      <div className="flex justify-end">
        <Button variant="secondary" loading={saving} disabled={notes.trim() === saved.trim()} onClick={() => void save()}>
          Save notes
        </Button>
      </div>
    </DetailSection>
  );
}

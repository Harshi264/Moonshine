"use client";

import { useState, type FormEvent } from "react";
import { Ban } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ConfirmDialog } from "@/components/ui/confirm-dialog";
import { Select } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { Toggle } from "@/components/ui/toggle";
import { useToast } from "@/context/ToastContext";
import { errorMessage } from "@/lib/api/errors";
import { adminApi } from "@/lib/api/admin";
import type { AdminOrderDetail, OrderStatus } from "@/types/api";
import { DetailSection } from "./DetailSection";

const NOTE_MAX = 200;

interface OrderStatusFormProps {
  order: AdminOrderDetail;
  onUpdated: () => void;
}

export function OrderStatusForm({ order, onUpdated }: OrderStatusFormProps) {
  const { showToast } = useToast();
  const [nextStatus, setNextStatus] = useState<OrderStatus | undefined>(order.allowedNextStatuses[0]);
  const [note, setNote] = useState("");
  const [notify, setNotify] = useState(true);
  const [saving, setSaving] = useState(false);
  const [confirmingCancel, setConfirmingCancel] = useState(false);

  if (!nextStatus) {
    return (
      <DetailSection title="Status">
        <p className="text-body text-foreground-muted">This order is {order.status.toLowerCase()}, so its status can no longer change.</p>
      </DetailSection>
    );
  }

  const sendUpdate = async () => {
    await adminApi.orders.update(order.id, { status: nextStatus, statusNote: note.trim() || undefined, notifyCustomer: notify });
    showToast(notify ? `Order moved to ${nextStatus}. The customer will get an email.` : `Order moved to ${nextStatus}.`, "success");
    onUpdated();
  };

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (nextStatus === "Cancelled") {
      setConfirmingCancel(true);
      return;
    }
    setSaving(true);
    try {
      await sendUpdate();
    } catch (error) {
      showToast(errorMessage(error), "error");
    } finally {
      setSaving(false);
    }
  };

  return (
    <DetailSection title="Update status">
      <form onSubmit={(event) => void submit(event)} className="space-y-4">
        <Select label="Move to" value={nextStatus} onChange={(event) => setNextStatus(event.target.value as OrderStatus)}>
          {order.allowedNextStatuses.map((status) => (
            <option key={status} value={status}>
              {status}
            </option>
          ))}
        </Select>
        <Textarea
          label="Note for the customer (optional)"
          hint="Shown on the order timeline and in the email."
          value={note}
          counterMax={NOTE_MAX}
          maxLength={NOTE_MAX}
          rows={2}
          className="min-h-16"
          onChange={(event) => setNote(event.target.value)}
        />
        <Toggle label="Notify customer by email" checked={notify} onChange={(event) => setNotify(event.target.checked)} />
        <div className="flex justify-end">
          <Button type="submit" variant={nextStatus === "Cancelled" ? "danger" : "primary"} loading={saving}>
            {nextStatus === "Cancelled" ? "Cancel order" : `Move to ${nextStatus}`}
          </Button>
        </div>
      </form>
      <ConfirmDialog
        open={confirmingCancel}
        onClose={() => setConfirmingCancel(false)}
        onConfirm={async () => {
          await sendUpdate();
          setConfirmingCancel(false);
        }}
        tone="danger"
        icon={Ban}
        title={`Cancel order ${order.id}?`}
        description="A cancelled order can't be reopened."
        consequences={[
          ...(order.stockReleased ? [] : ["Reserved stock goes back to inventory."]),
          notify ? "The customer gets a cancellation email." : "The customer is not emailed.",
          ...(order.paymentStatus === "PAID" ? ["This order is paid. Refund the customer separately."] : []),
        ]}
        confirmLabel="Cancel order"
        cancelLabel="Keep order"
      />
    </DetailSection>
  );
}

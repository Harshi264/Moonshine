"use client";

import { useId, useState, type FormEvent } from "react";
import { Banner } from "@/components/ui/banner";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Modal } from "@/components/ui/modal";
import { Textarea } from "@/components/ui/textarea";
import { accountApi } from "@/lib/api/account";
import { errorMessage, fieldErrors } from "@/lib/api/errors";
import type { Address, AddressInput } from "@/types/api";
import { isPincode, lengthError, maxLengthError, withoutKeys } from "@/lib/validation";

interface AddressDraft {
  label: string;
  line: string;
  city: string;
  state: string;
  pincode: string;
  isDefault: boolean;
}

type AddressErrors = Partial<Record<keyof AddressDraft, string>>;

interface AddressFormModalProps {
  address: Address | null;
  isFirstAddress: boolean;
  onClose: () => void;
  onSaved: (address: Address) => void;
}

function toDraft(address: Address | null, isFirstAddress: boolean): AddressDraft {
  return {
    label: address?.label ?? "",
    line: address?.line ?? "",
    city: address?.city ?? "",
    state: address?.state ?? "",
    pincode: address?.pincode ?? "",
    isDefault: address?.isDefault ?? isFirstAddress,
  };
}

function validate(draft: AddressDraft): AddressErrors {
  const errors: AddressErrors = {
    label: maxLengthError(draft.label, 40),
    line: lengthError(draft.line, "the street address", 5, 300),
    city: lengthError(draft.city, "the city", 2, 100),
    state: lengthError(draft.state, "the state", 2, 100),
    pincode: !draft.pincode.trim() ? "Enter the PIN code." : !isPincode(draft.pincode) ? "PIN code must be 6 digits." : undefined,
  };
  return Object.fromEntries(Object.entries(errors).filter(([, message]) => message)) as AddressErrors;
}

function toInput(draft: AddressDraft): AddressInput {
  return {
    label: draft.label.trim() || undefined,
    line: draft.line.trim(),
    city: draft.city.trim(),
    state: draft.state.trim(),
    pincode: draft.pincode.trim(),
    isDefault: draft.isDefault,
  };
}

export function AddressFormModal({ address, isFirstAddress, onClose, onSaved }: AddressFormModalProps) {
  const formId = useId();
  const [draft, setDraft] = useState(() => toDraft(address, isFirstAddress));
  const [attempted, setAttempted] = useState(false);
  const [saving, setSaving] = useState(false);
  const [serverErrors, setServerErrors] = useState<Record<string, string>>({});
  const [failure, setFailure] = useState<string | null>(null);

  const clientErrors = validate(draft);
  const errorFor = (field: keyof AddressDraft) => (attempted ? clientErrors[field] : undefined) ?? serverErrors[field];

  const update = <K extends keyof AddressDraft>(field: K, value: AddressDraft[K]) => {
    setDraft((current) => ({ ...current, [field]: value }));
    setServerErrors((current) => withoutKeys(current, [field]));
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setAttempted(true);
    setFailure(null);
    if (Object.keys(clientErrors).length) return;
    setSaving(true);
    try {
      const input = toInput(draft);
      onSaved(address ? await accountApi.updateAddress(address.id, input) : await accountApi.addAddress(input));
    } catch (error) {
      setServerErrors(fieldErrors(error));
      setFailure(errorMessage(error));
      setSaving(false);
    }
  };

  return (
    <Modal
      open
      onClose={onClose}
      busy={saving}
      title={address ? "Edit address" : "Add an address"}
      description="Saved addresses fill in automatically at checkout."
      footer={
        <>
          <Button variant="secondary" onClick={onClose} disabled={saving}>
            Cancel
          </Button>
          <Button type="submit" form={formId} loading={saving}>
            {address ? "Save changes" : "Save address"}
          </Button>
        </>
      }
    >
      <form id={formId} noValidate onSubmit={handleSubmit} className="space-y-4">
        {failure ? <Banner tone="danger" title={failure} /> : null}
        <Input
          label="Label (optional)"
          placeholder="Home, Work, Mom's place"
          value={draft.label}
          onChange={(event) => update("label", event.target.value)}
          error={errorFor("label")}
          data-autofocus
        />
        <Textarea
          label="Street address"
          autoComplete="street-address"
          rows={2}
          className="min-h-20"
          placeholder="Flat or house number, building, street, landmark"
          value={draft.line}
          onChange={(event) => update("line", event.target.value)}
          error={errorFor("line")}
        />
        <div className="grid gap-4 sm:grid-cols-3">
          <Input label="City" autoComplete="address-level2" value={draft.city} onChange={(event) => update("city", event.target.value)} error={errorFor("city")} />
          <Input label="State" autoComplete="address-level1" value={draft.state} onChange={(event) => update("state", event.target.value)} error={errorFor("state")} />
          <Input
            label="PIN code"
            inputMode="numeric"
            autoComplete="postal-code"
            maxLength={6}
            value={draft.pincode}
            onChange={(event) => update("pincode", event.target.value.replace(/\D/g, ""))}
            error={errorFor("pincode")}
          />
        </div>
        <Checkbox
          label="Use as my default delivery address"
          checked={draft.isDefault}
          onChange={(event) => update("isDefault", event.target.checked)}
          disabled={address?.isDefault}
          hint={address?.isDefault ? "Choose another address as default to change this." : undefined}
        />
      </form>
    </Modal>
  );
}

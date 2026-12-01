"use client";

import { useState, type FormEvent } from "react";
import { Banner } from "@/components/ui/banner";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/context/ToastContext";
import { adminApi } from "@/lib/api/admin";
import { errorMessage, fieldErrors } from "@/lib/api/errors";
import type { StoreSettings } from "@/types/api";
import { FormSection } from "@/components/admin/FormSection";
import { hasErrors, withoutPrefix, type FormErrors } from "@/lib/form-rules";
import { StickySaveBar } from "@/components/admin/StickySaveBar";
import { useBeforeUnload } from "@/hooks/useBeforeUnload";
import { initialSettingsValues, isSettingsDirty, toSettingsPatch, validateSettings, type SettingsFormValues, type SettingsKey } from "./settingsForm";

interface StoreSettingsFormProps {
  settings: StoreSettings;
  readOnly: boolean;
  onSaved: (settings: StoreSettings) => void;
}

export function StoreSettingsForm({ settings, readOnly, onSaved }: StoreSettingsFormProps) {
  const { showToast } = useToast();
  const [initial] = useState(() => initialSettingsValues(settings));
  const [values, setValues] = useState<SettingsFormValues>(initial);
  const [submitted, setSubmitted] = useState(false);
  const [apiErrors, setApiErrors] = useState<FormErrors>({});
  const [saveError, setSaveError] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);

  const dirty = isSettingsDirty(values, initial);
  const clientErrors = submitted ? validateSettings(values, initial) : {};
  const errors: FormErrors = { ...apiErrors, ...clientErrors };
  useBeforeUnload(dirty && !saving);

  const field = (key: SettingsKey) => ({
    value: values[key],
    error: errors[key],
    disabled: readOnly,
    onChange: (event: { target: { value: string } }) => {
      setValues((current) => ({ ...current, [key]: event.target.value }));
      setApiErrors((current) => withoutPrefix(current, key));
    },
  });

  const reset = () => {
    setValues(initial);
    setSubmitted(false);
    setApiErrors({});
    setSaveError(null);
  };

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitted(true);
    setSaveError(null);
    if (hasErrors(validateSettings(values, initial))) return;
    setSaving(true);
    try {
      const saved = await adminApi.settings.update(toSettingsPatch(values, initial));
      showToast("Store settings saved.", "success");
      onSaved(saved);
    } catch (error) {
      setApiErrors(fieldErrors(error));
      setSaveError(errorMessage(error, "We couldn't save the settings."));
      setSaving(false);
    }
  };

  return (
    <form onSubmit={(event) => void submit(event)} noValidate className="max-w-3xl space-y-5">
      {readOnly ? <Banner tone="info" title="Only the owner can change store settings" description="You can see them here. Ask the owner if something needs to change." /> : null}
      {saveError ? (
        <Banner tone="danger" title="Couldn't save the settings" description={saveError} onDismiss={() => setSaveError(null)} />
      ) : hasErrors(clientErrors) ? (
        <Banner tone="danger" title="Fix the highlighted fields before saving." />
      ) : null}

      <FormSection id="business" title="Business" description="Shown in the shop header, footer and emails.">
        <div className="grid gap-5 sm:grid-cols-2">
          <Input label="Business name" maxLength={120} {...field("businessName")} />
          <Input label="Tagline" maxLength={200} {...field("tagline")} />
        </div>
        <Textarea label="Address" rows={3} counterMax={readOnly ? undefined : 300} {...field("address")} />
      </FormSection>

      <FormSection id="contact" title="Contact" description="How customers reach you. Order alerts go to this email.">
        <div className="grid gap-5 sm:grid-cols-2">
          <Input label="Email" type="email" autoComplete="email" {...field("email")} />
          <Input label="Phone" type="tel" autoComplete="tel" maxLength={20} {...field("phone")} />
          <Input label="WhatsApp" type="tel" maxLength={20} hint="Include the country code, like +91 98765 43210." {...field("whatsapp")} />
          <Input label="Instagram URL" type="url" placeholder="https://instagram.com/yourstudio" {...field("instagram")} />
        </div>
      </FormSection>

      <FormSection id="shipping" title="Shipping" description="Amounts are in rupees.">
        <div className="grid gap-5 sm:grid-cols-2">
          <Input
            label="Free shipping from"
            type="number"
            inputMode="decimal"
            min={0}
            step="0.01"
            leadingIcon={<span className="text-body-sm">₹</span>}
            hint="Orders at or above this amount ship free."
            {...field("freeShippingThreshold")}
          />
          <Input
            label="Standard shipping fee"
            type="number"
            inputMode="decimal"
            min={0}
            step="0.01"
            leadingIcon={<span className="text-body-sm">₹</span>}
            hint="Charged on smaller orders."
            {...field("defaultShippingFee")}
          />
        </div>
      </FormSection>

      {readOnly ? null : <StickySaveBar dirty={dirty} saving={saving} onCancel={reset} />}
    </form>
  );
}

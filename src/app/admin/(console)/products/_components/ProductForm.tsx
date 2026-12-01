"use client";

import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { Undo2 } from "lucide-react";
import { Banner } from "@/components/ui/banner";
import { ConfirmDialog } from "@/components/ui/confirm-dialog";
import { ImageUploader } from "@/components/ui/image-uploader";
import { useToast } from "@/context/ToastContext";
import { useQuery } from "@/hooks/useQuery";
import { adminApi } from "@/lib/api/admin";
import { errorMessage, fieldErrors } from "@/lib/api/errors";
import type { AdminProduct } from "@/types/api";
import { ChipInput } from "@/components/admin/ChipInput";
import { CustomizationFieldsEditor } from "./CustomizationFieldsEditor";
import { FormSection } from "@/components/admin/FormSection";
import { hasErrors, withoutPrefix, type FormErrors } from "@/lib/form-rules";
import { ProductBasicsSection } from "./ProductBasicsSection";
import { ProductDetailsSection } from "./ProductDetailsSection";
import { ProductPricingSection } from "./ProductPricingSection";
import { ProductStockSection } from "./ProductStockSection";
import { ProductVisibilitySection } from "./ProductVisibilitySection";
import {
  initialProductValues,
  MAX_COLOURS,
  MAX_IMAGES,
  MAX_TAGS,
  toProductInput,
  validateProduct,
  type ProductFormValues,
  type UpdateField,
} from "./productForm";
import { StickySaveBar } from "@/components/admin/StickySaveBar";
import { useBeforeUnload } from "@/hooks/useBeforeUnload";

const PRODUCTS_HREF = "/admin/products";

export function ProductForm({ product }: { product?: AdminProduct }) {
  const router = useRouter();
  const { showToast } = useToast();
  const categories = useQuery("admin-categories", () => adminApi.categories.list());
  const [initial] = useState<ProductFormValues>(() => initialProductValues(product));
  const [values, setValues] = useState<ProductFormValues>(initial);
  const [submitted, setSubmitted] = useState(false);
  const [apiErrors, setApiErrors] = useState<FormErrors>({});
  const [saveError, setSaveError] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);
  const [confirmingDiscard, setConfirmingDiscard] = useState(false);

  const dirty = JSON.stringify(values) !== JSON.stringify(initial);
  const clientErrors = submitted ? validateProduct(values) : {};
  const errors: FormErrors = { ...apiErrors, ...clientErrors };
  useBeforeUnload(dirty && !saving);

  const update: UpdateField = (key, value) => {
    setValues((current) => ({ ...current, [key]: value }));
    setApiErrors((current) => withoutPrefix(current, key));
  };

  const leave = () => router.push(PRODUCTS_HREF);

  const cancel = () => {
    if (dirty) setConfirmingDiscard(true);
    else leave();
  };

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitted(true);
    setSaveError(null);
    if (hasErrors(validateProduct(values))) {
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }
    setSaving(true);
    try {
      const input = toProductInput(values);
      const saved = product ? await adminApi.products.update(product.id, input) : await adminApi.products.create(input);
      showToast(product ? `Saved changes to ${saved.name}.` : `${saved.name} is now in your catalogue.`, "success");
      leave();
    } catch (error) {
      setApiErrors(fieldErrors(error));
      setSaveError(errorMessage(error, "We couldn't save the product. Please try again."));
      setSaving(false);
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  return (
    <form onSubmit={(event) => void submit(event)} noValidate className="space-y-5">
      {saveError ? (
        <Banner tone="danger" title="Couldn't save the product" description={saveError} onDismiss={() => setSaveError(null)} />
      ) : hasErrors(clientErrors) ? (
        <Banner tone="danger" title="Fix the highlighted fields before saving." />
      ) : null}

      <div className="grid gap-5 lg:grid-cols-[minmax(0,1fr)_320px] lg:items-start">
        <div className="min-w-0 space-y-5">
          <ProductBasicsSection
            values={values}
            errors={errors}
            onChange={update}
            categories={categories.data}
            categoriesError={categories.error}
            isEditing={Boolean(product)}
          />
          <ProductPricingSection values={values} errors={errors} onChange={update} product={product} />
          <ProductStockSection values={values} errors={errors} onChange={update} />
          <FormSection id="images" title="Images" description={`Up to ${MAX_IMAGES}. The first image is the cover in the shop.`}>
            <ImageUploader
              value={values.images}
              onChange={(images) => update("images", images)}
              upload={adminApi.uploadImage}
              maxFiles={MAX_IMAGES}
              hint="JPEG, PNG, WebP or GIF under 5 MB. Remove an image to change the cover."
            />
          </FormSection>
          <ProductDetailsSection values={values} errors={errors} onChange={update} />
          <CustomizationFieldsEditor fields={values.customizationFields} errors={errors} onChange={(fields) => update("customizationFields", fields)} />
        </div>

        <div className="space-y-5">
          <ProductVisibilitySection values={values} onChange={update} currentStatus={product?.status} />
          <FormSection id="labels" title="Tags and colours" description="Tags help search. Colours are offered as choices.">
            <ChipInput label="Tags" value={values.tags} onChange={(tags) => update("tags", tags)} max={MAX_TAGS} placeholder="Gift idea" />
            <ChipInput
              label="Colour options"
              value={values.colorOptions}
              onChange={(colours) => update("colorOptions", colours)}
              max={MAX_COLOURS}
              placeholder="Ivory"
            />
          </FormSection>
        </div>
      </div>

      <StickySaveBar dirty={dirty} saving={saving} onCancel={cancel} saveLabel={product ? "Save changes" : "Create product"} />

      <ConfirmDialog
        open={confirmingDiscard}
        onClose={() => setConfirmingDiscard(false)}
        onConfirm={async () => leave()}
        tone="danger"
        icon={Undo2}
        title="Discard your changes?"
        description="The edits you made on this page will be lost."
        confirmLabel="Discard changes"
        cancelLabel="Keep editing"
      />
    </form>
  );
}

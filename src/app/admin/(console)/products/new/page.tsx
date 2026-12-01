import { PageHeader } from "@/components/admin/PageHeader";
import { BackLink } from "../_components/BackLink";
import { ProductEditorAccess } from "../_components/ProductEditorAccess";
import { ProductForm } from "../_components/ProductForm";

export default function NewProductPage() {
  return (
    <>
      <BackLink href="/admin/products" label="Products" />
      <PageHeader title="New product" description="Add a candle or resin piece to the shop." />
      <ProductEditorAccess>
        <ProductForm />
      </ProductEditorAccess>
    </>
  );
}

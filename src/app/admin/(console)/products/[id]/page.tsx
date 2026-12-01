import { BackLink } from "../_components/BackLink";
import { EditProduct } from "../_components/EditProduct";
import { ProductEditorAccess } from "../_components/ProductEditorAccess";

export default async function EditProductPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  return (
    <>
      <BackLink href="/admin/products" label="Products" />
      <ProductEditorAccess>
        <EditProduct id={decodeURIComponent(id)} />
      </ProductEditorAccess>
    </>
  );
}

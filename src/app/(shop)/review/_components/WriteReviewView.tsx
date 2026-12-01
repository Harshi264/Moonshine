"use client";

import { useState, type FormEvent } from "react";
import { BadgeCheck, Send } from "lucide-react";
import { Container, PageHeading } from "@/components/shop/Container";
import { Banner } from "@/components/ui/banner";
import { Button } from "@/components/ui/button";
import { SectionCard } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { LinkButton } from "@/components/ui/link-button";
import { Skeleton } from "@/components/ui/skeleton";
import { useCustomerAuth } from "@/context/CustomerAuthContext";
import { useQuery } from "@/hooks/useQuery";
import { shopApi } from "@/lib/api/shop";
import { isPhoneOrEmail } from "@/lib/validation";
import { ProductPicker, type ProductChoice } from "./ProductPicker";
import { ReviewFields } from "./ReviewFields";
import { ReviewSuccess } from "./ReviewSuccess";
import { useReviewForm } from "./useReviewForm";

interface WriteReviewViewProps {
  initialProductId: string;
  initialOrderId: string;
}

interface VerificationErrors {
  productId?: string;
  orderId?: string;
  contact?: string;
}

function verificationErrors(product: ProductChoice | null, orderId: string, contact: string, signedIn: boolean): VerificationErrors {
  const orderLength = orderId.trim().length;
  const needsContact = orderLength > 0 && !signedIn;
  return {
    productId: product ? undefined : "Choose the product you are reviewing.",
    orderId: orderLength > 0 && (orderLength < 3 || orderLength > 40) ? "Order IDs look like ORD-2026-00042." : undefined,
    contact:
      needsContact && !contact.trim()
        ? "Enter the phone or email used on this order."
        : contact.trim() && !isPhoneOrEmail(contact)
          ? "Enter a valid 10-digit mobile number or email address."
          : undefined,
  };
}

export function WriteReviewView({ initialProductId, initialOrderId }: WriteReviewViewProps) {
  const { customer, status } = useCustomerAuth();
  const [chosenProduct, setChosenProduct] = useState<ProductChoice | null | undefined>(undefined);
  const [orderId, setOrderId] = useState(initialOrderId);
  const [contact, setContact] = useState("");
  const form = useReviewForm({ customerName: customer?.name ?? "", customerEmail: customer?.email ?? "" });

  const linkedProduct = useQuery(initialProductId && chosenProduct === undefined ? `review-product:${initialProductId}` : null, () =>
    shopApi.product(initialProductId),
  );
  const product = chosenProduct === undefined ? (linkedProduct.data?.product ?? null) : chosenProduct;
  const signedIn = status === "signedIn";

  const ownErrors = verificationErrors(product, orderId, contact, signedIn);
  const shownErrors: VerificationErrors = {
    productId: (form.attempted ? ownErrors.productId : undefined) ?? form.serverErrors.productId,
    orderId: (form.attempted ? ownErrors.orderId : undefined) ?? form.serverErrors.orderId,
    contact: (form.attempted ? ownErrors.contact : undefined) ?? form.serverErrors.contact,
  };
  const ownErrorsPresent = Object.values(ownErrors).some(Boolean);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    void form.submit(product && !ownErrorsPresent ? { productId: product.id, orderId, contact } : null);
  };

  const startOver = () => {
    form.reset();
    setChosenProduct(null);
    setOrderId("");
    setContact("");
  };

  if (form.successMessage) {
    return (
      <Container className="max-w-2xl py-12 sm:py-16">
        <ReviewSuccess
          message={form.successMessage}
          actions={
            <>
              <LinkButton href="/catalogue">Explore more products</LinkButton>
              <Button variant="secondary" onClick={startOver}>
                Review another product
              </Button>
            </>
          }
        />
      </Container>
    );
  }

  return (
    <Container className="max-w-3xl space-y-8 py-10 sm:py-14">
      <PageHeading
        eyebrow="Reviews"
        title="Share your experience"
        description="Your words help our small studio grow. Add your order ID to get a verified buyer badge."
      />

      <form noValidate onSubmit={handleSubmit} className="space-y-6">
        <SectionCard title="What are you reviewing?">
          {initialProductId && chosenProduct === undefined && linkedProduct.loading ? (
            <Skeleton className="h-20 w-full" />
          ) : (
            <div className="space-y-3">
              {linkedProduct.error && chosenProduct === undefined ? (
                <Banner tone="warning" title="We couldn't find the linked product" description="Search for it below instead." />
              ) : null}
              <ProductPicker
                selected={product}
                onSelect={(next) => {
                  setChosenProduct(next);
                  form.clearServerError("productId");
                }}
                error={shownErrors.productId}
              />
            </div>
          )}
        </SectionCard>

        <SectionCard
          title="Verified purchase (optional)"
          description={signedIn ? "Signed in? Orders on your account are verified automatically." : "Bought this from us? Add your order details to get a verified badge."}
        >
          <div className="grid gap-4 sm:grid-cols-2">
            <Input
              label="Order ID"
              placeholder="e.g. ORD-2026-00125"
              autoCapitalize="characters"
              autoComplete="off"
              leadingIcon={<BadgeCheck className="size-4" aria-hidden />}
              value={orderId}
              onChange={(event) => {
                setOrderId(event.target.value);
                form.clearServerError("orderId");
              }}
              error={shownErrors.orderId}
            />
            <Input
              label="Phone or email on the order"
              placeholder="Used when you ordered"
              autoComplete="email"
              value={contact}
              onChange={(event) => {
                setContact(event.target.value);
                form.clearServerError("contact");
              }}
              error={shownErrors.contact}
            />
          </div>
        </SectionCard>

        <SectionCard title="Your review">
          <ReviewFields draft={form.draft} errors={form.errors} onChange={form.update} disabled={form.submitting} />
        </SectionCard>

        {form.failure ? <Banner tone="danger" title="We couldn't submit your review" description={form.failure} /> : null}

        <Button type="submit" size="lg" loading={form.submitting} leadingIcon={<Send className="size-4" aria-hidden />} className="w-full sm:w-auto">
          Submit review
        </Button>
      </form>
    </Container>
  );
}

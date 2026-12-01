"use client";

import { useState, type FormEvent } from "react";
import { Lock, ShieldCheck } from "lucide-react";
import { Container, PageHeading } from "@/components/shop/Container";
import { Banner } from "@/components/ui/banner";
import { Button } from "@/components/ui/button";
import { SectionCard } from "@/components/ui/card";
import { useCart } from "@/context/CartContext";
import { useCustomerAuth } from "@/context/CustomerAuthContext";
import { useStoreSettings } from "@/context/StoreSettingsContext";
import { useQuery } from "@/hooks/useQuery";
import { accountApi } from "@/lib/api/account";
import { ApiError, errorMessage, fieldErrors } from "@/lib/api/errors";
import { shopApi } from "@/lib/api/shop";
import { formatPrice } from "@/lib/format";
import type { Address, CreateOrderResult, PaymentMethod } from "@/types/api";
import { addressValues, deliveryDefaults, pickDefaultAddress, toOrderInput, validateDelivery, type DeliveryField, type DeliveryValues } from "./delivery";
import { AddressFields, ContactFields, PreferenceFields } from "./DeliveryFields";
import { OrderSummary } from "./OrderSummary";
import { PaymentMethodPicker } from "./PaymentMethodPicker";
import { SavedAddressPicker } from "./SavedAddressPicker";
import { withoutKeys } from "@/lib/validation";

const FORM_ID = "checkout-form";

interface FormBanner {
  title: string;
  description?: string;
}

interface DetailsStepProps {
  initialCoupon: string;
  onPlaced: (result: CreateOrderResult) => void;
}

function matchingAddressId(addresses: Address[] | undefined, values: DeliveryValues): string | null {
  const match = addresses?.find(
    (address) =>
      address.line === values.deliveryAddress && address.city === values.city && address.state === values.state && address.pincode === values.pincode,
  );
  return match?.id ?? null;
}

export function DetailsStep({ initialCoupon, onPlaced }: DetailsStepProps) {
  const cart = useCart();
  const settings = useStoreSettings();
  const { customer, status } = useCustomerAuth();
  const [edits, setEdits] = useState<Partial<DeliveryValues>>({});
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>("RAZORPAY");
  const [couponCode, setCouponCode] = useState(initialCoupon);
  const [attempted, setAttempted] = useState(false);
  const [serverErrors, setServerErrors] = useState<Record<string, string>>({});
  const [banner, setBanner] = useState<FormBanner | null>(null);
  const [placing, setPlacing] = useState(false);

  const items = cart.toQuoteItems();
  const quote = useQuery(`checkout-quote:${JSON.stringify(items)}:${couponCode}`, () => shopApi.quote(items, couponCode));
  const addresses = useQuery(status === "signedIn" ? "account-addresses" : null, accountApi.addresses);

  const values: DeliveryValues = { ...deliveryDefaults(customer, pickDefaultAddress(addresses.data)), ...edits };
  const clientErrors = validateDelivery(values);
  const errors = Object.fromEntries(
    (Object.keys(values) as DeliveryField[]).map((field) => [field, (attempted ? clientErrors[field] : undefined) ?? serverErrors[field]]),
  ) as Partial<Record<DeliveryField, string>>;

  const quoteData = quote.data;
  const appliedCoupon = quoteData?.coupon?.code === couponCode ? couponCode : undefined;
  const blockedByIssues = Boolean(quoteData?.issues.length);

  const updateField = (field: DeliveryField, value: string) => {
    setEdits((current) => ({ ...current, [field]: value }));
    setServerErrors((current) => withoutKeys(current, [field]));
  };

  const selectAddress = (address: Address) => {
    setEdits((current) => ({ ...current, ...addressValues(address) }));
    setServerErrors((current) => withoutKeys(current, ["deliveryAddress", "city", "state", "pincode"]));
  };

  const handlePlaceError = (error: unknown) => {
    if (error instanceof ApiError && error.code === "OUT_OF_STOCK") {
      setBanner({ title: "Some items just sold out", description: error.message });
      quote.reload();
      return;
    }
    const fields = fieldErrors(error);
    if (Object.keys(fields).length) {
      setServerErrors(fields);
      setBanner({ title: "Please check the highlighted fields." });
      return;
    }
    setBanner({ title: "We couldn't place your order", description: errorMessage(error) });
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setAttempted(true);
    setBanner(null);
    if (Object.keys(clientErrors).length) {
      setBanner({ title: "Please check the highlighted fields." });
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }
    if (!quoteData || blockedByIssues) return;
    setPlacing(true);
    try {
      onPlaced(await shopApi.placeOrder(toOrderInput(values, items, appliedCoupon, paymentMethod)));
    } catch (error) {
      handlePlaceError(error);
      window.scrollTo({ top: 0, behavior: "smooth" });
    } finally {
      setPlacing(false);
    }
  };

  const submitLabel = paymentMethod === "RAZORPAY" && quoteData ? `Pay ${formatPrice(quoteData.total)}` : "Place order";
  const fieldProps = { values, errors, onChange: updateField, disabled: placing };

  return (
    <Container className="py-10 sm:py-14">
      <PageHeading
        eyebrow="Checkout"
        title="Delivery and payment"
        description={`Free shipping across India on orders above ${formatPrice(settings.freeShippingThreshold)}.`}
      />

      {banner ? <Banner tone="danger" title={banner.title} description={banner.description} onDismiss={() => setBanner(null)} className="mt-6" /> : null}

      <div className="mt-8 grid gap-8 lg:grid-cols-[minmax(0,1fr)_400px] lg:items-start">
        <form id={FORM_ID} noValidate onSubmit={handleSubmit} className="space-y-6">
          <SectionCard title="Contact details" description="So we can reach you about your order.">
            <ContactFields {...fieldProps} />
          </SectionCard>

          <SectionCard title="Delivery address">
            <div className="space-y-5">
              {status === "signedIn" ? (
                <SavedAddressPicker
                  addresses={addresses.data}
                  loading={addresses.loading}
                  error={addresses.error}
                  onRetry={addresses.reload}
                  selectedId={matchingAddressId(addresses.data, values)}
                  onSelect={selectAddress}
                />
              ) : null}
              <AddressFields {...fieldProps} />
            </div>
          </SectionCard>

          <SectionCard title="Payment method">
            <PaymentMethodPicker value={paymentMethod} onChange={setPaymentMethod} disabled={placing} />
          </SectionCard>

          <SectionCard title="Gift message and preferences">
            <PreferenceFields {...fieldProps} />
          </SectionCard>
        </form>

        <OrderSummary
          quote={quoteData}
          loading={quote.loading}
          error={quote.error}
          onRetry={quote.reload}
          couponCode={couponCode}
          onApplyCoupon={setCouponCode}
          onRemoveCoupon={() => setCouponCode("")}
          action={
            <div className="space-y-3">
              <Button
                type="submit"
                form={FORM_ID}
                size="lg"
                fullWidth
                loading={placing}
                disabled={!quoteData || quote.loading || blockedByIssues}
                leadingIcon={<Lock className="size-4" aria-hidden />}
              >
                {submitLabel}
              </Button>
              <p className="flex items-start gap-2 text-caption text-foreground-muted">
                <ShieldCheck className="mt-0.5 size-4 shrink-0 text-mint" aria-hidden />
                {paymentMethod === "RAZORPAY"
                  ? "Payments are encrypted and processed by Razorpay. A receipt is emailed to you."
                  : "No payment now. The studio confirms your order personally before you pay."}
              </p>
            </div>
          }
        />
      </div>
    </Container>
  );
}

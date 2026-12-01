import type { Discount, EmailStatus, MessageStatus, OrderStatus, PaymentStatus, ProductStatus, ReviewStatus } from "@/types/api";
import { Badge, type BadgeVariant } from "./badge";

const orderVariants: Record<OrderStatus, BadgeVariant> = {
  New: "brand",
  Contacted: "info",
  Confirmed: "info",
  Preparing: "warning",
  Ready: "warning",
  Shipped: "success",
  Delivered: "success",
  Cancelled: "muted",
};

const paymentVariants: Record<PaymentStatus, BadgeVariant> = { PENDING: "warning", PAID: "success", FAILED: "danger", REFUNDED: "muted" };
const paymentLabels: Record<PaymentStatus, string> = { PENDING: "Payment pending", PAID: "Paid", FAILED: "Payment failed", REFUNDED: "Refunded" };
const reviewVariants: Record<ReviewStatus, BadgeVariant> = { pending: "warning", approved: "success", rejected: "danger", hidden: "muted" };
const messageVariants: Record<MessageStatus, BadgeVariant> = { unread: "brand", read: "default", replied: "success" };
const productVariants: Record<ProductStatus, BadgeVariant> = { active: "success", out_of_stock: "danger", hidden: "muted" };
const productLabels: Record<ProductStatus, string> = { active: "Active", out_of_stock: "Out of stock", hidden: "Hidden" };
const emailVariants: Record<EmailStatus, BadgeVariant> = { QUEUED: "info", SENT: "success", SIMULATED: "muted", FAILED: "danger" };
const discountVariants: Record<Discount["state"], BadgeVariant> = {
  active: "success",
  scheduled: "info",
  expired: "muted",
  inactive: "muted",
  exhausted: "warning",
};

const capitalize = (value: string) => value.charAt(0).toUpperCase() + value.slice(1).toLowerCase();

export const OrderStatusBadge = ({ status }: { status: OrderStatus }) => (
  <Badge variant={orderVariants[status]} dot>
    {status}
  </Badge>
);

export const PaymentStatusBadge = ({ status }: { status: PaymentStatus }) => <Badge variant={paymentVariants[status]}>{paymentLabels[status]}</Badge>;

export const ReviewStatusBadge = ({ status }: { status: ReviewStatus }) => <Badge variant={reviewVariants[status]}>{capitalize(status)}</Badge>;

export const MessageStatusBadge = ({ status }: { status: MessageStatus }) => <Badge variant={messageVariants[status]}>{capitalize(status)}</Badge>;

export const ProductStatusBadge = ({ status }: { status: ProductStatus }) => <Badge variant={productVariants[status]}>{productLabels[status]}</Badge>;

export const EmailStatusBadge = ({ status }: { status: EmailStatus }) => <Badge variant={emailVariants[status]}>{capitalize(status)}</Badge>;

export const DiscountStateBadge = ({ state }: { state: Discount["state"] }) => <Badge variant={discountVariants[state]}>{capitalize(state)}</Badge>;

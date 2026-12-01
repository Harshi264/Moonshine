import type {
  CartItemInput,
  Category,
  ContactAccepted,
  ContactInput,
  CreateOrderInput,
  CreateOrderResult,
  CreateReviewInput,
  CreateReviewResult,
  Product,
  ProductDetail,
  ProductQuery,
  Quote,
  RatingSummary,
  Review,
  ReviewQuery,
  StoreSettings,
  TrackedOrder,
  UploadedImage,
  VerifyPaymentInput,
  VerifyPaymentResult,
} from "@/types/api";
import { request, requestPage } from "./client";

export const shopApi = {
  settings: () => request<StoreSettings>("/settings"),

  categories: () => request<Category[]>("/categories"),

  products: (query: ProductQuery = {}) => requestPage<Product>("/products", { query }),

  product: (idOrSlug: string) => request<ProductDetail>(`/products/${encodeURIComponent(idOrSlug)}`),

  quote: (items: CartItemInput[], couponCode?: string) =>
    request<Quote>("/checkout/quote", { method: "POST", body: { items, couponCode: couponCode || undefined } }),

  placeOrder: (input: CreateOrderInput) =>
    request<CreateOrderResult>("/orders", { method: "POST", body: input, auth: "optional-customer" }),

  verifyPayment: (input: VerifyPaymentInput) =>
    request<VerifyPaymentResult>("/payments/razorpay/verify", { method: "POST", body: input }),

  trackOrder: (orderId: string, contact: string) =>
    request<TrackedOrder>("/orders/track", { query: { orderId, contact } }),

  reviews: (query: ReviewQuery = {}) =>
    requestPage<Review, { ratingSummary: RatingSummary }>("/reviews", { query }),

  submitReview: (input: CreateReviewInput) =>
    request<CreateReviewResult>("/reviews", { method: "POST", body: input, auth: "optional-customer" }),

  sendContactMessage: (input: ContactInput) =>
    request<ContactAccepted>("/contact", { method: "POST", body: input }),

  uploadImage: (file: File) => {
    const form = new FormData();
    form.append("file", file);
    return request<UploadedImage>("/uploads/images", { method: "POST", form, auth: "optional-customer" });
  },
};

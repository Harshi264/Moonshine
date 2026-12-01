import type {
  AdminCustomer,
  AdminOrder,
  AdminOrderDetail,
  AdminOrderQuery,
  AdminProduct,
  AdminProductQuery,
  AdminReview,
  AdminReviewQuery,
  AdminUser,
  AdminUserInput,
  AdminUserUpdate,
  AnalyticsOverview,
  Category,
  CategoryInput,
  ContactMessage,
  Discount,
  DiscountInput,
  DiscountMutation,
  EmailLog,
  EmailStatus,
  MessageQuery,
  MessageUpdateInput,
  OrderStatus,
  OrderUpdateInput,
  PageQuery,
  ProductInput,
  ReviewModerationInput,
  ReviewStatus,
  StockInput,
  StoreSettings,
  StoreSettingsInput,
  UploadedImage,
} from "@/types/api";
import { request, requestPage } from "./client";

const auth = "admin" as const;
type Message = { message: string };

export const adminApi = {
  analytics: (range: { from?: string; to?: string } = {}) =>
    request<AnalyticsOverview>("/admin/analytics/overview", { query: range, auth }),

  products: {
    list: (query: AdminProductQuery = {}) => requestPage<AdminProduct>("/admin/products", { query, auth }),
    get: (id: string) => request<AdminProduct>(`/admin/products/${id}`, { auth }),
    create: (input: ProductInput) => request<AdminProduct>("/admin/products", { method: "POST", body: input, auth }),
    update: (id: string, input: Partial<ProductInput>) =>
      request<AdminProduct>(`/admin/products/${id}`, { method: "PATCH", body: input, auth }),
    setStock: (id: string, input: StockInput) =>
      request<AdminProduct>(`/admin/products/${id}/stock`, { method: "PATCH", body: input, auth }),
    remove: (id: string) => request<Message>(`/admin/products/${id}`, { method: "DELETE", auth }),
  },

  categories: {
    list: () => request<Category[]>("/admin/categories", { auth }),
    create: (input: CategoryInput) => request<Category>("/admin/categories", { method: "POST", body: input, auth }),
    update: (id: string, input: Partial<CategoryInput>) =>
      request<Category>(`/admin/categories/${id}`, { method: "PATCH", body: input, auth }),
    remove: (id: string) => request<Message>(`/admin/categories/${id}`, { method: "DELETE", auth }),
  },

  orders: {
    list: (query: AdminOrderQuery = {}) =>
      requestPage<AdminOrder, { statusCounts: Partial<Record<OrderStatus, number>> }>("/admin/orders", { query, auth }),
    get: (id: string) => request<AdminOrderDetail>(`/admin/orders/${encodeURIComponent(id)}`, { auth }),
    update: (id: string, input: OrderUpdateInput) =>
      request<AdminOrder>(`/admin/orders/${encodeURIComponent(id)}`, { method: "PATCH", body: input, auth }),
    remove: (id: string) => request<Message>(`/admin/orders/${encodeURIComponent(id)}`, { method: "DELETE", auth }),
  },

  discounts: {
    list: () => request<Discount[]>("/admin/discounts", { auth }),
    create: (input: DiscountInput) => request<DiscountMutation>("/admin/discounts", { method: "POST", body: input, auth }),
    update: (id: string, input: Partial<DiscountInput>) =>
      request<DiscountMutation>(`/admin/discounts/${id}`, { method: "PATCH", body: input, auth }),
    remove: (id: string) => request<Message>(`/admin/discounts/${id}`, { method: "DELETE", auth }),
  },

  reviews: {
    list: (query: AdminReviewQuery = {}) =>
      requestPage<AdminReview, { statusCounts: Partial<Record<ReviewStatus, number>> }>("/admin/reviews", { query, auth }),
    moderate: (id: string, input: ReviewModerationInput) =>
      request<AdminReview>(`/admin/reviews/${id}`, { method: "PATCH", body: input, auth }),
    remove: (id: string) => request<Message>(`/admin/reviews/${id}`, { method: "DELETE", auth }),
  },

  messages: {
    list: (query: MessageQuery = {}) =>
      requestPage<ContactMessage, { unreadCount: number }>("/admin/messages", { query, auth }),
    update: (id: string, input: MessageUpdateInput) =>
      request<ContactMessage>(`/admin/messages/${id}`, { method: "PATCH", body: input, auth }),
    remove: (id: string) => request<Message>(`/admin/messages/${id}`, { method: "DELETE", auth }),
  },

  customers: {
    list: (query: PageQuery & { search?: string } = {}) => requestPage<AdminCustomer>("/admin/customers", { query, auth }),
    remove: (id: string) => request<Message>(`/admin/customers/${id}`, { method: "DELETE", auth }),
  },

  emailLogs: (query: PageQuery & { status?: EmailStatus; relatedId?: string } = {}) =>
    requestPage<EmailLog>("/admin/email-logs", { query, auth }),

  settings: {
    get: () => request<StoreSettings>("/admin/settings", { auth }),
    update: (input: StoreSettingsInput) => request<StoreSettings>("/admin/settings", { method: "PATCH", body: input, auth }),
  },

  users: {
    list: () => request<AdminUser[]>("/admin/users", { auth }),
    create: (input: AdminUserInput) => request<AdminUser>("/admin/users", { method: "POST", body: input, auth }),
    update: (id: string, input: AdminUserUpdate) =>
      request<AdminUser>(`/admin/users/${id}`, { method: "PATCH", body: input, auth }),
    changeOwnPassword: (currentPassword: string, newPassword: string) =>
      request<Message>("/admin/users/me/password", { method: "POST", body: { currentPassword, newPassword }, auth }),
  },

  uploadImage: (file: File) => {
    const form = new FormData();
    form.append("file", file);
    return request<UploadedImage>("/uploads/images", { method: "POST", form, auth });
  },
};

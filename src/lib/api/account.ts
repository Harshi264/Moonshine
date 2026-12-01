import type { Address, AddressInput, Customer, Order, PageQuery } from "@/types/api";
import { request, requestPage } from "./client";

const auth = "customer" as const;

export const accountApi = {
  profile: () => request<Customer>("/me", { auth }),

  updateName: (name: string) => request<Customer>("/me", { method: "PATCH", body: { name }, auth }),

  addresses: () => request<Address[]>("/me/addresses", { auth }),

  addAddress: (input: AddressInput) => request<Address>("/me/addresses", { method: "POST", body: input, auth }),

  updateAddress: (id: string, input: Partial<AddressInput>) =>
    request<Address>(`/me/addresses/${id}`, { method: "PATCH", body: input, auth }),

  deleteAddress: (id: string) => request<{ message: string }>(`/me/addresses/${id}`, { method: "DELETE", auth }),

  orders: (query: PageQuery = {}) => requestPage<Order>("/me/orders", { query, auth }),

  order: (id: string) => request<Order>(`/me/orders/${encodeURIComponent(id)}`, { auth }),
};

import type { AdminRole } from "@/types/api";

export const ROLE_OPTIONS: { value: AdminRole; label: string; description: string }[] = [
  { value: "OWNER", label: "Owner", description: "Everything, including store settings and the team." },
  { value: "MANAGER", label: "Manager", description: "Products, categories, discounts and customers." },
  { value: "STAFF", label: "Staff", description: "Orders, messages, stock and reviews." },
];

export const roleDescription = (role: AdminRole): string => ROLE_OPTIONS.find((option) => option.value === role)?.description ?? "";

import { Boxes, FolderTree, Inbox, LayoutGrid, Mail, Package, Settings, ShoppingBag, Star, Tag, Users, type LucideIcon } from "lucide-react";
import type { AdminRole } from "@/types/api";

export interface AdminNavItem {
  label: string;
  href: string;
  icon: LucideIcon;
  roles: AdminRole[];
}

const ALL: AdminRole[] = ["OWNER", "MANAGER", "STAFF"];
const MANAGERS: AdminRole[] = ["OWNER", "MANAGER"];

export const ADMIN_NAV: AdminNavItem[] = [
  { label: "Dashboard", href: "/admin", icon: LayoutGrid, roles: ALL },
  { label: "Orders", href: "/admin/orders", icon: ShoppingBag, roles: ALL },
  { label: "Messages", href: "/admin/messages", icon: Inbox, roles: ALL },
  { label: "Products", href: "/admin/products", icon: Package, roles: ALL },
  { label: "Inventory", href: "/admin/inventory", icon: Boxes, roles: ALL },
  { label: "Categories", href: "/admin/categories", icon: FolderTree, roles: MANAGERS },
  { label: "Discounts", href: "/admin/discounts", icon: Tag, roles: MANAGERS },
  { label: "Reviews", href: "/admin/reviews", icon: Star, roles: ALL },
  { label: "Customers", href: "/admin/customers", icon: Users, roles: MANAGERS },
  { label: "Email log", href: "/admin/emails", icon: Mail, roles: ALL },
  { label: "Settings", href: "/admin/settings", icon: Settings, roles: MANAGERS },
];

import type { Metadata } from "next";
import { CustomersView } from "./_components/CustomersView";

export const metadata: Metadata = { title: "Customers" };

export default function CustomersPage() {
  return <CustomersView />;
}

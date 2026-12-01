import type { Metadata } from "next";
import { AccountView } from "./_components/AccountView";

export const metadata: Metadata = { title: "Your account" };

export default function AccountPage() {
  return <AccountView />;
}

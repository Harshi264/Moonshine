import type { Metadata } from "next";
import { AccountView } from "./_components/AccountView";

export const metadata: Metadata = {
  title: "My account",
};

export default function AccountPage() {
  return <AccountView />;
}

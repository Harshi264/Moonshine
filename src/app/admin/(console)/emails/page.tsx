import type { Metadata } from "next";
import { EmailLogView } from "./_components/EmailLogView";

export const metadata: Metadata = { title: "Email log" };

export default function EmailLogPage() {
  return <EmailLogView />;
}

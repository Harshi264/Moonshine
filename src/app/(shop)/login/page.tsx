import type { Metadata } from "next";
import { LoginView } from "./_components/LoginView";

export const metadata: Metadata = {
  title: "Sign in",
};

interface LoginPageProps {
  searchParams: Promise<{ next?: string | string[] }>;
}

function safeRedirect(next: string | string[] | undefined): string {
  if (typeof next !== "string" || !next.startsWith("/") || next.startsWith("//")) return "/account";
  return next;
}

export default async function LoginPage({ searchParams }: LoginPageProps) {
  const { next } = await searchParams;
  return <LoginView redirectTo={safeRedirect(next)} />;
}

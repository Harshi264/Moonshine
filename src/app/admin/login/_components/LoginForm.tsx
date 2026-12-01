"use client";

import { useState, type FormEvent } from "react";
import { Eye, EyeOff, Lock, Mail } from "lucide-react";
import { Banner } from "@/components/ui/banner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useAdminAuth } from "@/context/AdminAuthContext";
import { ApiError, errorMessage, fieldErrors } from "@/lib/api/errors";

interface SignInProblem {
  title: string;
  description?: string;
}

function describeError(error: unknown): SignInProblem {
  if (error instanceof ApiError && error.status === 401) {
    return { title: "Wrong email or password", description: "Check both and try again. Several wrong tries lock the account for a while." };
  }
  if (error instanceof ApiError && error.status === 429) {
    return { title: "Too many attempts", description: "This account is locked for 15 minutes. Try again after that." };
  }
  return { title: "We couldn't sign you in", description: errorMessage(error) };
}

export function LoginForm() {
  const { signIn } = useAdminAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [problem, setProblem] = useState<SignInProblem | null>(null);
  const [fields, setFields] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState(false);

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setProblem(null);
    setFields({});
    setSubmitting(true);
    try {
      await signIn(email.trim(), password);
    } catch (error) {
      setProblem(describeError(error));
      setFields(fieldErrors(error));
      setSubmitting(false);
    }
  };

  return (
    <form onSubmit={(event) => void submit(event)} className="space-y-4">
      {problem ? <Banner tone="danger" title={problem.title} description={problem.description} /> : null}
      <Input
        label="Email"
        type="email"
        autoComplete="username"
        required
        value={email}
        error={fields.email}
        leadingIcon={<Mail className="size-4" aria-hidden />}
        onChange={(event) => setEmail(event.target.value)}
      />
      <Input
        label="Password"
        type={showPassword ? "text" : "password"}
        autoComplete="current-password"
        required
        value={password}
        error={fields.password}
        leadingIcon={<Lock className="size-4" aria-hidden />}
        trailingIcon={
          <button
            type="button"
            onClick={() => setShowPassword((shown) => !shown)}
            aria-label={showPassword ? "Hide password" : "Show password"}
            aria-pressed={showPassword}
            className="flex rounded-sm text-foreground-muted hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-coral"
          >
            {showPassword ? <EyeOff className="size-4" aria-hidden /> : <Eye className="size-4" aria-hidden />}
          </button>
        }
        onChange={(event) => setPassword(event.target.value)}
      />
      <Button type="submit" size="lg" fullWidth loading={submitting}>
        Sign in
      </Button>
    </form>
  );
}

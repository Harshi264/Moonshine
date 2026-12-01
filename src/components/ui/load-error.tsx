"use client";

import { RotateCcw } from "lucide-react";
import { Banner } from "@/components/ui/banner";
import { Button } from "@/components/ui/button";

interface LoadErrorProps {
  title: string;
  message: string;
  onRetry: () => void;
}

export function LoadError({ title, message, onRetry }: LoadErrorProps) {
  return (
    <Banner tone="danger" title={title} description={message}>
      <Button variant="secondary" size="sm" onClick={onRetry} leadingIcon={<RotateCcw className="size-4" aria-hidden />}>
        Try again
      </Button>
    </Banner>
  );
}

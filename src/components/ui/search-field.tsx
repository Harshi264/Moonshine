"use client";

import { useEffect, useRef, useState } from "react";
import { Search } from "lucide-react";
import { Input } from "@/components/ui/input";

const DEBOUNCE_MS = 300;

interface SearchFieldProps {
  label: string;
  placeholder?: string;
  showLabel?: boolean;
  onSearch: (value: string) => void;
}

export function SearchField({ label, placeholder, showLabel = false, onSearch }: SearchFieldProps) {
  const [text, setText] = useState("");
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(
    () => () => {
      if (timer.current) clearTimeout(timer.current);
    },
    [],
  );

  const change = (value: string) => {
    setText(value);
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(() => onSearch(value.trim()), DEBOUNCE_MS);
  };

  return (
    <Input
      type="search"
      label={showLabel ? label : undefined}
      aria-label={showLabel ? undefined : label}
      maxLength={100}
      placeholder={placeholder}
      value={text}
      onChange={(event) => change(event.target.value)}
      leadingIcon={<Search className="size-4" aria-hidden />}
    />
  );
}

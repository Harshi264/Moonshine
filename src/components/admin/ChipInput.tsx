"use client";

import { useState, type KeyboardEvent } from "react";
import { Chip } from "@/components/ui/chip";
import { Input } from "@/components/ui/input";

interface ChipInputProps {
  label: string;
  value: string[];
  onChange: (value: string[]) => void;
  max: number;
  maxLength?: number;
  placeholder?: string;
  hint?: string;
  error?: string | null;
}

export function ChipInput({ label, value, onChange, max, maxLength = 40, placeholder, hint, error }: ChipInputProps) {
  const [draft, setDraft] = useState("");
  const full = value.length >= max;

  const add = (raw: string) => {
    const entry = raw.trim().slice(0, maxLength);
    setDraft("");
    if (!entry || full) return;
    if (value.some((existing) => existing.toLowerCase() === entry.toLowerCase())) return;
    onChange([...value, entry]);
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
    if (event.key === "Enter" || event.key === ",") {
      event.preventDefault();
      add(draft);
    } else if (event.key === "Backspace" && draft === "" && value.length > 0) {
      onChange(value.slice(0, -1));
    }
  };

  return (
    <div className="space-y-2">
      <Input
        label={label}
        value={draft}
        onChange={(event) => setDraft(event.target.value)}
        onKeyDown={handleKeyDown}
        onBlur={() => add(draft)}
        placeholder={full ? `Limit of ${max} reached` : placeholder}
        disabled={full}
        maxLength={maxLength}
        hint={error ? undefined : (hint ?? `Press Enter or comma to add. Up to ${max}.`)}
        error={error}
      />
      {value.length ? (
        <ul aria-label={`${label} added`} className="flex flex-wrap gap-2">
          {value.map((item) => (
            <li key={item}>
              <Chip size="sm" onRemove={() => onChange(value.filter((existing) => existing !== item))}>
                {item}
              </Chip>
            </li>
          ))}
        </ul>
      ) : null}
    </div>
  );
}

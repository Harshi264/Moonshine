"use client";

import { Input } from "@/components/ui/input";

export const isStockValue = (value: string): boolean => /^\d+$/.test(value.trim()) && Number(value) <= 1_000_000;

interface StockInputProps {
  label: string;
  value: string;
  onChange: (value: string) => void;
  onSubmit: () => void;
  disabled: boolean;
}

export function StockInput({ label, value, onChange, onSubmit, disabled }: StockInputProps) {
  return (
    <div className="w-28">
      <Input
        type="number"
        inputMode="numeric"
        min={0}
        step={1}
        aria-label={label}
        value={value}
        disabled={disabled}
        onChange={(event) => onChange(event.target.value)}
        onKeyDown={(event) => {
          if (event.key === "Enter") onSubmit();
        }}
        error={isStockValue(value) ? null : "Whole number"}
      />
    </div>
  );
}

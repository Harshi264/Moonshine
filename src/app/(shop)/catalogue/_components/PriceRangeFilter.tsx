"use client";

import { useState, type FormEvent } from "react";
import { IndianRupee } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

interface PriceRange {
  minPrice: number | null;
  maxPrice: number | null;
}

interface PriceRangeFilterProps extends PriceRange {
  onApply: (range: PriceRange) => void;
}

const toDraft = (amount: number | null): string => (amount === null ? "" : String(amount));
const toAmount = (draft: string): number | null => {
  const amount = Number(draft);
  return draft.trim() === "" || !Number.isFinite(amount) ? null : Math.max(0, amount);
};

export function PriceRangeFilter({ minPrice, maxPrice, onApply }: PriceRangeFilterProps) {
  const [minDraft, setMinDraft] = useState(toDraft(minPrice));
  const [maxDraft, setMaxDraft] = useState(toDraft(maxPrice));
  const [synced, setSynced] = useState<PriceRange>({ minPrice, maxPrice });
  const [error, setError] = useState<string | null>(null);

  if (synced.minPrice !== minPrice || synced.maxPrice !== maxPrice) {
    setSynced({ minPrice, maxPrice });
    setMinDraft(toDraft(minPrice));
    setMaxDraft(toDraft(maxPrice));
    setError(null);
  }

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const nextMin = toAmount(minDraft);
    const nextMax = toAmount(maxDraft);
    if (nextMin !== null && nextMax !== null && nextMin > nextMax) {
      setError("Minimum price must be lower than the maximum.");
      return;
    }
    setError(null);
    onApply({ minPrice: nextMin, maxPrice: nextMax });
  };

  const rupeeIcon = <IndianRupee className="size-3.5" aria-hidden />;

  return (
    <form onSubmit={submit} aria-label="Price range" className="space-y-1.5">
      <div className="flex items-end gap-2">
        <div className="w-28">
          <Input
            type="number"
            label="Min price"
            inputMode="numeric"
            min={0}
            placeholder="0"
            value={minDraft}
            onChange={(event) => setMinDraft(event.target.value)}
            leadingIcon={rupeeIcon}
          />
        </div>
        <div className="w-28">
          <Input
            type="number"
            label="Max price"
            inputMode="numeric"
            min={0}
            placeholder="Any"
            value={maxDraft}
            onChange={(event) => setMaxDraft(event.target.value)}
            leadingIcon={rupeeIcon}
          />
        </div>
        <Button type="submit" variant="secondary">
          Apply
        </Button>
      </div>
      {error ? (
        <p role="alert" className="text-xs font-medium text-danger">
          {error}
        </p>
      ) : null}
    </form>
  );
}

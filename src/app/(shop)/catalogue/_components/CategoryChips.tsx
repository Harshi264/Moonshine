"use client";

import { LayoutGrid, Sparkles, Tag } from "lucide-react";
import { Chip } from "@/components/ui/chip";
import { Skeleton } from "@/components/ui/skeleton";
import type { Category } from "@/types/api";
import { LoadError } from "@/components/ui/load-error";
import { SPECIAL_CATEGORIES } from "./catalogue-filters";

interface CategoryChipsProps {
  categories: Category[] | undefined;
  error: string | null;
  onRetry: () => void;
  selected: string;
  onSelect: (slug: string) => void;
}

const SPECIAL_ICONS = { "new-arrivals": Sparkles, sale: Tag } as const;

export function CategoryChips({ categories, error, onRetry, selected, onSelect }: CategoryChipsProps) {
  return (
    <div className="space-y-3">
      <div role="group" aria-label="Filter by category" className="-mx-4 flex gap-2 overflow-x-auto px-4 pb-1 sm:mx-0 sm:flex-wrap sm:px-0">
        <Chip selected={selected === ""} onToggle={() => onSelect("")} leadingIcon={<LayoutGrid className="size-3.5" aria-hidden />} className="shrink-0">
          All products
        </Chip>
        {SPECIAL_CATEGORIES.map(({ slug, label }) => {
          const Icon = SPECIAL_ICONS[slug];
          return (
            <Chip key={slug} selected={selected === slug} onToggle={() => onSelect(slug)} leadingIcon={<Icon className="size-3.5" aria-hidden />} className="shrink-0">
              {label}
            </Chip>
          );
        })}
        {categories
          ? categories
              .filter((category) => category.isActive)
              .map((category) => (
                <Chip key={category.id} selected={selected === category.slug} onToggle={() => onSelect(category.slug)} className="shrink-0">
                  {category.name}
                </Chip>
              ))
          : !error
            ? Array.from({ length: 4 }, (_, index) => <Skeleton key={index} className="h-9 w-28 shrink-0 rounded-full" />)
            : null}
      </div>
      {error && !categories ? <LoadError title="We couldn't load categories" message={error} onRetry={onRetry} /> : null}
    </div>
  );
}

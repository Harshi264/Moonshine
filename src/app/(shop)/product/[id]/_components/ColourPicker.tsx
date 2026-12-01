"use client";

import { useId } from "react";
import { Chip } from "@/components/ui/chip";

interface ColourPickerProps {
  options: string[];
  selected: string;
  onSelect: (colour: string) => void;
}

export function ColourPicker({ options, selected, onSelect }: ColourPickerProps) {
  const labelId = useId();
  return (
    <div className="space-y-2">
      <p id={labelId} className="text-[13px] font-medium text-foreground">
        Colour: <span className="font-normal text-foreground-muted">{selected}</span>
      </p>
      <div role="group" aria-labelledby={labelId} className="flex flex-wrap gap-2">
        {options.map((colour) => (
          <Chip key={colour} selected={colour === selected} onToggle={() => onSelect(colour)}>
            {colour}
          </Chip>
        ))}
      </div>
    </div>
  );
}

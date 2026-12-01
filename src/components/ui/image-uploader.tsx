"use client";

import { useId, useState } from "react";
import { ImagePlus, Loader2, X } from "lucide-react";
import { errorMessage } from "@/lib/api/errors";
import type { UploadedImage } from "@/types/api";
import { cn } from "@/lib/cn";
import { Img } from "./image";

const ACCEPTED = ["image/jpeg", "image/png", "image/webp", "image/gif"];
const MAX_BYTES = 5 * 1024 * 1024;

interface ImageUploaderProps {
  value: string[];
  onChange: (urls: string[]) => void;
  upload: (file: File) => Promise<UploadedImage>;
  maxFiles?: number;
  label?: string;
  hint?: string;
  onError?: (message: string) => void;
}

export function ImageUploader({ value, onChange, upload, maxFiles = 8, label, hint, onError }: ImageUploaderProps) {
  const inputId = useId();
  const [uploading, setUploading] = useState(0);
  const [error, setError] = useState<string | null>(null);
  const remaining = maxFiles - value.length - uploading;

  const handleFiles = async (files: FileList | null) => {
    if (!files) return;
    setError(null);
    const picked = Array.from(files).slice(0, Math.max(0, remaining));
    const invalid = picked.find((f) => !ACCEPTED.includes(f.type) || f.size > MAX_BYTES);
    if (invalid) {
      const message = `${invalid.name} must be a JPEG, PNG, WebP or GIF under 5 MB.`;
      setError(message);
      onError?.(message);
      return;
    }
    setUploading((n) => n + picked.length);
    const urls: string[] = [];
    for (const file of picked) {
      try {
        urls.push((await upload(file)).url);
      } catch (err) {
        const message = errorMessage(err, `Couldn't upload ${file.name}.`);
        setError(message);
        onError?.(message);
      } finally {
        setUploading((n) => n - 1);
      }
    }
    if (urls.length) onChange([...value, ...urls]);
  };

  return (
    <div className="space-y-2">
      {label ? <p className="text-[13px] font-medium text-foreground">{label}</p> : null}
      <div className="grid grid-cols-3 gap-3 sm:grid-cols-4">
        {value.map((url, index) => (
          <div key={url} className="group relative">
            <Img src={url} alt={`Image ${index + 1}`} className="aspect-square rounded-md border border-border" sizes="160px" />
            {index === 0 && maxFiles > 1 ? (
              <span className="absolute left-1.5 top-1.5 rounded-full bg-surface/90 px-2 py-0.5 text-[11px] font-medium text-foreground">Cover</span>
            ) : null}
            <button
              type="button"
              onClick={() => onChange(value.filter((u) => u !== url))}
              aria-label={`Remove image ${index + 1}`}
              className="absolute right-1.5 top-1.5 rounded-full bg-surface/90 p-1 text-foreground opacity-0 shadow-card-soft transition-opacity focus-visible:opacity-100 group-hover:opacity-100"
            >
              <X className="size-3.5" aria-hidden />
            </button>
          </div>
        ))}
        {remaining > 0 || uploading > 0 ? (
          <label
            htmlFor={inputId}
            className={cn(
              "flex aspect-square cursor-pointer flex-col items-center justify-center gap-1.5 rounded-md border border-dashed border-border-strong bg-surface-subtle text-caption text-foreground-muted transition-colors hover:border-coral hover:text-coral",
              remaining <= 0 && "pointer-events-none opacity-60",
            )}
          >
            {uploading > 0 ? <Loader2 className="size-5 animate-spin" aria-hidden /> : <ImagePlus className="size-5" aria-hidden />}
            {uploading > 0 ? "Uploading…" : "Add image"}
            <input
              id={inputId}
              type="file"
              accept={ACCEPTED.join(",")}
              multiple={maxFiles > 1}
              className="sr-only"
              onChange={(e) => {
                void handleFiles(e.target.files);
                e.target.value = "";
              }}
            />
          </label>
        ) : null}
      </div>
      {error ? <p className="text-xs font-medium text-danger">{error}</p> : hint ? <p className="text-xs text-foreground-muted">{hint}</p> : null}
    </div>
  );
}

"use client";

import { useState } from "react";
import Image from "next/image";
import { ImageOff } from "lucide-react";
import { cn } from "@/lib/cn";

interface ImgProps {
  src: string | null | undefined;
  alt: string;
  className?: string;
  sizes?: string;
  priority?: boolean;
}

export function Img({ src, alt, className, sizes = "(max-width: 768px) 100vw, 33vw", priority }: ImgProps) {
  const [failedSrc, setFailedSrc] = useState<string | null>(null);
  const showImage = Boolean(src) && failedSrc !== src;

  return (
    <div className={cn("relative overflow-hidden bg-surface-subtle", className)}>
      {showImage ? (
        <Image src={src as string} alt={alt} fill sizes={sizes} priority={priority} unoptimized className="object-cover" onError={() => setFailedSrc(src ?? null)} />
      ) : (
        <div role="img" aria-label={alt} className="flex size-full items-center justify-center text-foreground-subtle">
          <ImageOff className="size-6" aria-hidden />
        </div>
      )}
    </div>
  );
}

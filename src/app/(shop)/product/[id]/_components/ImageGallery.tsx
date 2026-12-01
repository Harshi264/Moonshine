"use client";

import { useState } from "react";
import { ZoomIn } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Img } from "@/components/ui/image";
import { Modal } from "@/components/ui/modal";
import { cn } from "@/lib/cn";

interface ImageGalleryProps {
  images: string[];
  name: string;
  discountPercent: number | null;
}

const FOCUS_RING = "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-coral focus-visible:ring-offset-2 focus-visible:ring-offset-background";

export function ImageGallery({ images, name, discountPercent }: ImageGalleryProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [zoomOpen, setZoomOpen] = useState(false);
  const activeImage = images[activeIndex] ?? images[0] ?? null;

  return (
    <div className="space-y-3 lg:sticky lg:top-24">
      <div className="relative">
        <button
          type="button"
          onClick={() => setZoomOpen(true)}
          disabled={!activeImage}
          aria-label={`Enlarge image of ${name}`}
          className={cn("group relative block w-full overflow-hidden rounded-lg border border-border bg-surface shadow-card-soft disabled:cursor-default", FOCUS_RING)}
        >
          <Img src={activeImage} alt={name} className="aspect-square" sizes="(max-width: 1024px) 100vw, 50vw" priority />
          {activeImage ? (
            <span aria-hidden className="absolute bottom-3 right-3 flex size-9 items-center justify-center rounded-full bg-surface/90 text-foreground shadow-card-soft transition-colors group-hover:text-coral">
              <ZoomIn className="size-4" />
            </span>
          ) : null}
        </button>
        {discountPercent ? (
          <Badge variant="brand" shape="pill" size="md" className="absolute left-3 top-3 bg-coral text-white">
            {discountPercent}% off
          </Badge>
        ) : null}
      </div>

      {images.length > 1 ? (
        <div role="group" aria-label="Product images" className="flex gap-2 overflow-x-auto pb-1">
          {images.map((src, index) => (
            <button
              key={`${index}-${src}`}
              type="button"
              onClick={() => setActiveIndex(index)}
              aria-label={`Show image ${index + 1} of ${images.length}`}
              aria-current={index === activeIndex}
              className={cn(
                "shrink-0 overflow-hidden rounded-md border-2 transition-opacity",
                index === activeIndex ? "border-coral" : "border-transparent opacity-70 hover:opacity-100",
                FOCUS_RING,
              )}
            >
              <Img src={src} alt="" className="size-16 sm:size-20" sizes="80px" />
            </button>
          ))}
        </div>
      ) : null}

      <Modal open={zoomOpen} onClose={() => setZoomOpen(false)} title={name} size="xl">
        <Img src={activeImage} alt={name} className="aspect-square w-full rounded-md" sizes="90vw" />
      </Modal>
    </div>
  );
}

"use client";

import { useEffect } from "react";

export function SpotlightProvider() {
  useEffect(() => {
    if (!window.matchMedia("(hover: hover)").matches) return;
    let frame = 0;
    let latest: PointerEvent | null = null;

    const paint = () => {
      frame = 0;
      if (!latest || !(latest.target instanceof Element)) return;
      let element = latest.target.closest<HTMLElement>(".spotlight");
      while (element) {
        const rect = element.getBoundingClientRect();
        element.style.setProperty("--mx", `${latest.clientX - rect.left}px`);
        element.style.setProperty("--my", `${latest.clientY - rect.top}px`);
        element = element.parentElement?.closest<HTMLElement>(".spotlight") ?? null;
      }
    };

    const onMove = (event: PointerEvent) => {
      if (event.pointerType === "touch") return;
      latest = event;
      if (!frame) frame = requestAnimationFrame(paint);
    };

    document.addEventListener("pointermove", onMove, { passive: true });
    return () => {
      document.removeEventListener("pointermove", onMove);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  return null;
}

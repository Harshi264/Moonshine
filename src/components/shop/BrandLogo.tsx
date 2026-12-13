import Image from "next/image";
import { cn } from "@/lib/cn";
import logo from "@/assets/logo.png";

/** The watercolour Moonshine logo as a rounded tile. Size it with `className` (e.g. "size-12"). */
export function BrandLogo({ className, priority = false }: { className?: string; priority?: boolean }) {
  return (
    <Image
      src={logo}
      alt="Moonshine logo"
      priority={priority}
      sizes="96px"
      className={cn("shrink-0 rounded-xl border border-border bg-[#fbf8f1] object-cover shadow-sm", className)}
    />
  );
}

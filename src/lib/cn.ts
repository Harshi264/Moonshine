export function cn(...inputs: unknown[]): string {
  const out: string[] = [];
  const walk = (value: unknown): void => {
    if (!value) return;
    if (typeof value === "string" || typeof value === "number") {
      out.push(String(value));
    } else if (Array.isArray(value)) {
      value.forEach(walk);
    } else if (typeof value === "object") {
      for (const [key, enabled] of Object.entries(value as Record<string, unknown>)) {
        if (enabled) out.push(key);
      }
    }
  };
  inputs.forEach(walk);
  return out.join(" ");
}

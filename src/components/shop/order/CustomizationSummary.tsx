export function CustomizationSummary({ values }: { values: Record<string, string> }) {
  const entries = Object.entries(values).filter(([, value]) => value.trim());
  if (!entries.length) return null;
  return (
    <dl className="mt-1 space-y-0.5 rounded-md bg-surface-subtle px-2.5 py-1.5 text-caption text-foreground-muted">
      {entries.map(([label, value]) => (
        <div key={label} className="flex gap-1">
          <dt className="font-semibold text-foreground">{label}:</dt>
          <dd className="min-w-0 break-words">{value}</dd>
        </div>
      ))}
    </dl>
  );
}

import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { formatDate, formatDateTime } from "@/lib/format";
import type { AdminProfile, AdminRole } from "@/types/api";

const ROLE_LABELS: Record<AdminRole, string> = { OWNER: "Owner", MANAGER: "Manager", STAFF: "Staff" };

const ROLE_SUMMARIES: Record<AdminRole, string> = {
  OWNER: "Full access, including deleting orders and customers and managing the team.",
  MANAGER: "Runs the shop day to day: orders, products, discounts, customers and settings.",
  STAFF: "Handles orders, messages, reviews and stock.",
};

function ProfileRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex flex-wrap justify-between gap-x-4 gap-y-0.5 py-2.5">
      <dt className="text-body-sm text-foreground-muted">{label}</dt>
      <dd className="break-all text-body text-foreground">{value}</dd>
    </div>
  );
}

export function ProfileCard({ admin }: { admin: AdminProfile }) {
  return (
    <Card padding="lg" className="space-y-5">
      <div className="flex items-center gap-4">
        <span aria-hidden className="flex size-16 shrink-0 items-center justify-center rounded-xl bg-brand-gradient font-display text-h2 text-white shadow-glow-coral">
          {admin.name.slice(0, 1).toUpperCase()}
        </span>
        <div className="min-w-0 space-y-1">
          <h2 className="truncate font-display text-h3 text-foreground">{admin.name}</h2>
          <Badge variant="brand" shape="pill">
            {ROLE_LABELS[admin.role]}
          </Badge>
        </div>
      </div>
      <p className="text-body-sm text-foreground-muted">{ROLE_SUMMARIES[admin.role]}</p>
      <dl className="divide-y divide-border border-t border-border">
        <ProfileRow label="Email" value={admin.email} />
        <ProfileRow label="Last sign-in" value={admin.lastLoginAt ? formatDateTime(admin.lastLoginAt) : "This is your first sign-in"} />
        <ProfileRow label="Member since" value={formatDate(admin.createdAt)} />
      </dl>
    </Card>
  );
}

"use client";

import { useState } from "react";
import { Mail } from "lucide-react";
import { PageHeader } from "@/components/admin/PageHeader";
import { Banner } from "@/components/ui/banner";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { EmptyState } from "@/components/ui/empty-state";
import { Pagination } from "@/components/ui/pagination";
import { SegmentedControl, type SegmentedOption } from "@/components/ui/segmented";
import { Skeleton } from "@/components/ui/skeleton";
import { useQuery } from "@/hooks/useQuery";
import { adminApi } from "@/lib/api/admin";
import { cn } from "@/lib/cn";
import type { EmailStatus } from "@/types/api";
import { EmailLogTable } from "./EmailLogTable";

const PAGE_SIZE = 25;

type StatusFilter = EmailStatus | "all";

const STATUS_OPTIONS: SegmentedOption<StatusFilter>[] = [
  { value: "all", label: "All" },
  { value: "QUEUED", label: "Queued" },
  { value: "SENT", label: "Sent" },
  { value: "SIMULATED", label: "Simulated" },
  { value: "FAILED", label: "Failed" },
];

function TableSkeleton() {
  return (
    <div className="space-y-2" aria-busy="true" aria-label="Loading email log">
      {Array.from({ length: 6 }, (_, index) => (
        <Skeleton key={index} className="h-12 w-full" />
      ))}
    </div>
  );
}

export function EmailLogView() {
  const [status, setStatus] = useState<StatusFilter>("all");
  const [page, setPage] = useState(1);

  const query = { page, limit: PAGE_SIZE, status: status === "all" ? undefined : status };
  const logs = useQuery(`admin-email-logs:${JSON.stringify(query)}`, () => adminApi.emailLogs(query));
  const items = logs.data?.items ?? [];

  const changeStatus = (next: StatusFilter) => {
    setStatus(next);
    setPage(1);
  };

  return (
    <>
      <PageHeader title="Email log" description="Every email the store has sent or tried to send, newest first." />
      <div className="space-y-4">
        <Banner
          tone="info"
          title="Simulated means the email wasn't actually sent"
          description="SMTP isn't configured yet, so the store records each email here instead of delivering it. Once SMTP is set up on the server, new emails show as Sent."
        />
        <div className="overflow-x-auto" role="group" aria-label="Filter by status">
          <SegmentedControl value={status} onChange={changeStatus} options={STATUS_OPTIONS} />
        </div>
        {logs.error ? (
          <Banner tone="danger" title="We couldn't load the email log" description={logs.error}>
            <Button variant="secondary" size="sm" onClick={logs.reload}>
              Try again
            </Button>
          </Banner>
        ) : null}
        {!logs.data && logs.loading ? <TableSkeleton /> : null}
        {logs.data && items.length === 0 ? (
          <Card>
            <EmptyState
              icon={<Mail className="size-5" />}
              title={status === "all" ? "No emails yet" : "No emails with this status"}
              description={status === "all" ? "Order updates and sign-in codes are listed here once they go out." : "Pick another status to see more."}
            />
          </Card>
        ) : null}
        {items.length > 0 ? (
          <div className={cn("transition-opacity", logs.loading && "opacity-60")} aria-busy={logs.loading}>
            <EmailLogTable logs={items} />
          </div>
        ) : null}
        {logs.data ? <Pagination meta={logs.data.meta} onPageChange={setPage} /> : null}
      </div>
    </>
  );
}

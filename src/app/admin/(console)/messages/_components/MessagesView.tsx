"use client";

import { CONTACT_SUBJECTS } from "@/lib/contact-subjects";
import { useState } from "react";
import { Inbox, MailOpen } from "lucide-react";
import { PageHeader } from "@/components/admin/PageHeader";
import { Banner } from "@/components/ui/banner";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { EmptyState } from "@/components/ui/empty-state";
import { Pagination } from "@/components/ui/pagination";
import { Select } from "@/components/ui/select";
import { Skeleton } from "@/components/ui/skeleton";
import { Tabs, type TabItem } from "@/components/ui/tabs";
import { useToast } from "@/context/ToastContext";
import { useQuery } from "@/hooks/useQuery";
import { errorMessage } from "@/lib/api/errors";
import { adminApi } from "@/lib/api/admin";
import { cn } from "@/lib/cn";
import type { ContactMessage, MessageQuery, MessageStatus } from "@/types/api";
import { SearchField } from "@/components/ui/search-field";
import { MessageDetail } from "./MessageDetail";
import { MessageList } from "./MessageList";

const PAGE_SIZE = 20;

type StatusTab = MessageStatus | "all";

function ListSkeleton() {
  return (
    <div className="space-y-3 p-4" aria-busy="true" aria-label="Loading messages">
      {Array.from({ length: 5 }, (_, index) => (
        <Skeleton key={index} className="h-16 w-full" />
      ))}
    </div>
  );
}

export function MessagesView() {
  const { showToast } = useToast();
  const [status, setStatus] = useState<StatusTab>("all");
  const [subject, setSubject] = useState("");
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [selected, setSelected] = useState<ContactMessage | null>(null);

  const query: MessageQuery = {
    page,
    limit: PAGE_SIZE,
    status: status === "all" ? undefined : status,
    subject: subject || undefined,
    search: search || undefined,
  };
  const inbox = useQuery(`admin-messages:${JSON.stringify(query)}`, () => adminApi.messages.list(query));
  const messages = inbox.data?.items ?? [];
  const unreadCount = inbox.data?.meta.unreadCount;
  const hasFilters = Boolean(subject || search || status !== "all");

  const tabs: TabItem<StatusTab>[] = [
    { value: "all", label: "All" },
    { value: "unread", label: "Unread", count: unreadCount },
    { value: "read", label: "Read" },
    { value: "replied", label: "Replied" },
  ];

  const resetPage = <T,>(setter: (value: T) => void) => (value: T) => {
    setter(value);
    setPage(1);
  };

  const open = (message: ContactMessage) => {
    setSelected(message);
    if (message.status !== "unread") return;
    adminApi.messages.update(message.id, { status: "read" }).then(
      (updated) => {
        setSelected((current) => (current?.id === updated.id ? updated : current));
        inbox.reload();
      },
      (error: unknown) => showToast(errorMessage(error), "error"),
    );
  };

  const updated = (message: ContactMessage) => {
    setSelected(message);
    inbox.reload();
  };

  const deleted = () => {
    setSelected(null);
    inbox.reload();
  };

  return (
    <>
      <PageHeader title="Messages" description="Questions and custom order requests from the contact form." />
      <div className="space-y-4">
        <Tabs value={status} onChange={resetPage(setStatus)} items={tabs} />
        <Card padding="sm" className="grid gap-3 sm:grid-cols-[minmax(0,2fr)_minmax(0,1fr)]">
          <SearchField showLabel label="Search" placeholder="Name, email, phone or message" onSearch={resetPage(setSearch)} />
          <Select label="Subject" value={subject} onChange={(event) => resetPage(setSubject)(event.target.value)}>
            <option value="">All subjects</option>
            {CONTACT_SUBJECTS.map(({ label: value }) => (
              <option key={value} value={value}>
                {value}
              </option>
            ))}
          </Select>
        </Card>
        {inbox.error ? (
          <Banner tone="danger" title="We couldn't load messages" description={inbox.error}>
            <Button variant="secondary" size="sm" onClick={inbox.reload}>
              Try again
            </Button>
          </Banner>
        ) : null}

        <div className="grid items-start gap-4 lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]">
          <Card padding="none" className={cn("overflow-hidden", selected && "hidden lg:block")}>
            {!inbox.data && inbox.loading ? <ListSkeleton /> : null}
            {inbox.data && messages.length === 0 ? (
              <EmptyState
                icon={<Inbox className="size-5" />}
                title={hasFilters ? "No messages match" : "Your inbox is empty"}
                description={hasFilters ? "Try another status or subject, or clear the search." : "Messages from the contact form show up here."}
              />
            ) : null}
            {messages.length > 0 ? (
              <div className={cn("transition-opacity", inbox.loading && "opacity-60")} aria-busy={inbox.loading}>
                <MessageList messages={messages} selectedId={selected?.id ?? null} onSelect={open} />
              </div>
            ) : null}
            {inbox.data && inbox.data.meta.totalPages > 1 ? (
              <div className="border-t border-border px-4 pb-3">
                <Pagination meta={inbox.data.meta} onPageChange={setPage} />
              </div>
            ) : null}
          </Card>

          {selected ? (
            <MessageDetail key={selected.id} message={selected} onBack={() => setSelected(null)} onUpdated={updated} onDeleted={deleted} />
          ) : (
            <Card className="hidden lg:block">
              <EmptyState icon={<MailOpen className="size-5" />} title="Pick a message" description="Choose a message on the left to read it and reply." />
            </Card>
          )}
        </div>
      </div>
    </>
  );
}

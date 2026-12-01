"use client";

import { useState } from "react";
import { Users } from "lucide-react";
import { PageHeader } from "@/components/admin/PageHeader";
import { Banner } from "@/components/ui/banner";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { EmptyState } from "@/components/ui/empty-state";
import { Pagination } from "@/components/ui/pagination";
import { Skeleton } from "@/components/ui/skeleton";
import { useAdminAuth } from "@/context/AdminAuthContext";
import { useQuery } from "@/hooks/useQuery";
import { adminApi } from "@/lib/api/admin";
import { cn } from "@/lib/cn";
import { plural } from "@/lib/format";
import type { AdminCustomer } from "@/types/api";
import { SearchField } from "@/components/ui/search-field";
import { CustomersTable } from "./CustomersTable";
import { DeleteCustomerDialog } from "./DeleteCustomerDialog";

const PAGE_SIZE = 20;

function TableSkeleton() {
  return (
    <div className="space-y-2" aria-busy="true" aria-label="Loading customers">
      {Array.from({ length: 6 }, (_, index) => (
        <Skeleton key={index} className="h-12 w-full" />
      ))}
    </div>
  );
}

export function CustomersView() {
  const { can } = useAdminAuth();
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [deleting, setDeleting] = useState<AdminCustomer | null>(null);

  const query = { page, limit: PAGE_SIZE, search: search || undefined };
  const customers = useQuery(`admin-customers:${JSON.stringify(query)}`, () => adminApi.customers.list(query));
  const items = customers.data?.items ?? [];

  const changeSearch = (value: string) => {
    setSearch(value);
    setPage(1);
  };

  return (
    <>
      <PageHeader
        title="Customers"
        description={customers.data ? `${plural(customers.data.meta.total, "customer")} with an account.` : "People who signed in to order or track orders."}
      />
      <div className="space-y-4">
        <Card padding="sm" className="sm:max-w-md">
          <SearchField showLabel label="Search" placeholder="Name, email or phone" onSearch={changeSearch} />
        </Card>
        {customers.error ? (
          <Banner tone="danger" title="We couldn't load customers" description={customers.error}>
            <Button variant="secondary" size="sm" onClick={customers.reload}>
              Try again
            </Button>
          </Banner>
        ) : null}
        {!customers.data && customers.loading ? <TableSkeleton /> : null}
        {customers.data && items.length === 0 ? (
          <Card>
            <EmptyState
              icon={<Users className="size-5" />}
              title={search ? "No customers match" : "No customers yet"}
              description={search ? "Try a shorter name, or search by phone or email." : "Customers appear here once they sign in on the storefront."}
            />
          </Card>
        ) : null}
        {items.length > 0 ? (
          <div className={cn("transition-opacity", customers.loading && "opacity-60")} aria-busy={customers.loading}>
            <CustomersTable customers={items} canDelete={can("OWNER")} onDelete={setDeleting} />
          </div>
        ) : null}
        {customers.data ? <Pagination meta={customers.data.meta} onPageChange={setPage} /> : null}
      </div>
      {deleting ? (
        <DeleteCustomerDialog
          customer={deleting}
          onClose={() => setDeleting(null)}
          onDeleted={() => {
            setDeleting(null);
            customers.reload();
          }}
        />
      ) : null}
    </>
  );
}

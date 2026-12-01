"use client";

import Link from "next/link";
import { Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Table, TBody, TD, TH, THead, TR } from "@/components/ui/table";
import { formatDate, formatPrice } from "@/lib/format";
import type { AdminCustomer } from "@/types/api";

interface CustomersTableProps {
  customers: AdminCustomer[];
  canDelete: boolean;
  onDelete: (customer: AdminCustomer) => void;
}

function LastOrder({ customer }: { customer: AdminCustomer }) {
  if (!customer.lastOrderId) return <span className="text-foreground-subtle">None yet</span>;
  return (
    <div>
      <Link
        href={`/admin/orders?order=${encodeURIComponent(customer.lastOrderId)}`}
        className="rounded-sm font-mono text-body-sm font-semibold text-foreground underline-offset-2 hover:text-coral hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-coral"
      >
        {customer.lastOrderId}
      </Link>
      {customer.lastOrderAt ? <p className="text-caption text-foreground-muted">{formatDate(customer.lastOrderAt)}</p> : null}
    </div>
  );
}

export function CustomersTable({ customers, canDelete, onDelete }: CustomersTableProps) {
  return (
    <Table className="min-w-[880px]">
      <THead>
        <tr>
          <TH scope="col">Name</TH>
          <TH scope="col">Email</TH>
          <TH scope="col">Phone</TH>
          <TH scope="col" className="text-right">
            Orders
          </TH>
          <TH scope="col" className="text-right">
            Total spent
          </TH>
          <TH scope="col">Last order</TH>
          <TH scope="col">Joined</TH>
          {canDelete ? (
            <TH scope="col">
              <span className="sr-only">Actions</span>
            </TH>
          ) : null}
        </tr>
      </THead>
      <TBody>
        {customers.map((customer) => (
          <TR key={customer.id}>
            <TD className="font-medium">{customer.name}</TD>
            <TD className="break-all text-foreground-muted">{customer.email ?? "—"}</TD>
            <TD className="whitespace-nowrap text-foreground-muted">{customer.phone ?? "—"}</TD>
            <TD className="text-right tabular-nums">{customer.orderCount}</TD>
            <TD className="text-right font-semibold tabular-nums">{formatPrice(customer.totalSpent)}</TD>
            <TD>
              <LastOrder customer={customer} />
            </TD>
            <TD className="whitespace-nowrap text-foreground-muted">{formatDate(customer.createdAt)}</TD>
            {canDelete ? (
              <TD className="text-right">
                <Button
                  variant="danger-ghost"
                  size="sm"
                  aria-label={`Delete ${customer.name}`}
                  leadingIcon={<Trash2 className="size-4" aria-hidden />}
                  onClick={() => onDelete(customer)}
                >
                  Delete
                </Button>
              </TD>
            ) : null}
          </TR>
        ))}
      </TBody>
    </Table>
  );
}

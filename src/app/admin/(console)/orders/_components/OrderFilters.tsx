"use client";

import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import type { PaymentMethod, PaymentStatus } from "@/types/api";
import { PAYMENT_METHOD_LABELS, PAYMENT_STATUS_LABELS } from "./orderOptions";
import { SearchField } from "@/components/ui/search-field";

export interface OrderFilterValues {
  paymentStatus: PaymentStatus | "";
  paymentMethod: PaymentMethod | "";
  from: string;
  to: string;
}

export const EMPTY_ORDER_FILTERS: OrderFilterValues = { paymentStatus: "", paymentMethod: "", from: "", to: "" };

interface OrderFiltersProps {
  values: OrderFilterValues;
  onChange: (values: OrderFilterValues) => void;
  onSearch: (search: string) => void;
}

export function OrderFilters({ values, onChange, onSearch }: OrderFiltersProps) {
  const update = (patch: Partial<OrderFilterValues>) => onChange({ ...values, ...patch });
  const rangeError = values.from && values.to && values.to < values.from ? "End date is before the start date" : null;

  return (
    <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-[minmax(0,2fr)_repeat(4,minmax(0,1fr))]">
      <div className="sm:col-span-2 lg:col-span-1">
        <SearchField showLabel label="Search" placeholder="Order id, name, phone, email or Instagram" onSearch={onSearch} />
      </div>
      <Select
        label="Payment status"
        value={values.paymentStatus}
        onChange={(event) => update({ paymentStatus: event.target.value as OrderFilterValues["paymentStatus"] })}
      >
        <option value="">Any status</option>
        {Object.entries(PAYMENT_STATUS_LABELS).map(([value, label]) => (
          <option key={value} value={value}>
            {label}
          </option>
        ))}
      </Select>
      <Select
        label="Payment method"
        value={values.paymentMethod}
        onChange={(event) => update({ paymentMethod: event.target.value as OrderFilterValues["paymentMethod"] })}
      >
        <option value="">Any method</option>
        {Object.entries(PAYMENT_METHOD_LABELS).map(([value, label]) => (
          <option key={value} value={value}>
            {label}
          </option>
        ))}
      </Select>
      <Input type="date" label="From" value={values.from} max={values.to || undefined} onChange={(event) => update({ from: event.target.value })} />
      <Input type="date" label="To" value={values.to} min={values.from || undefined} error={rangeError} onChange={(event) => update({ to: event.target.value })} />
    </div>
  );
}

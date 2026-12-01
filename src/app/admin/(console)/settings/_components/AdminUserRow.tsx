"use client";

import { useState } from "react";
import { UserCheck, UserX } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Select } from "@/components/ui/select";
import { TD, TR } from "@/components/ui/table";
import { useToast } from "@/context/ToastContext";
import { adminApi } from "@/lib/api/admin";
import { errorMessage } from "@/lib/api/errors";
import { formatDateTime } from "@/lib/format";
import type { AdminRole, AdminUser } from "@/types/api";
import { ROLE_OPTIONS } from "./roles";

interface AdminUserRowProps {
  user: AdminUser;
  isSelf: boolean;
  onUpdated: (user: AdminUser) => void;
  onToggleActive: (user: AdminUser) => void;
}

export function AdminUserRow({ user, isSelf, onUpdated, onToggleActive }: AdminUserRowProps) {
  const { showToast } = useToast();
  const [savingRole, setSavingRole] = useState(false);

  const changeRole = async (role: AdminRole) => {
    setSavingRole(true);
    try {
      const updated = await adminApi.users.update(user.id, { role });
      showToast(`${updated.name} is now ${ROLE_OPTIONS.find((option) => option.value === role)?.label ?? role}.`, "success");
      onUpdated(updated);
    } catch (error) {
      showToast(errorMessage(error, `Couldn't change ${user.name}'s role.`), "error");
    } finally {
      setSavingRole(false);
    }
  };

  return (
    <TR>
      <TD>
        <div className="flex items-center gap-2">
          <p className="font-semibold text-foreground">{user.name}</p>
          {isSelf ? <Badge variant="brand">You</Badge> : null}
        </div>
        <p className="text-caption font-normal text-foreground-muted">{user.email}</p>
      </TD>
      <TD>
        <div className="w-36">
          <Select
            aria-label={`Role for ${user.name}`}
            value={user.role}
            disabled={isSelf || !user.isActive || savingRole}
            onChange={(event) => void changeRole(event.target.value as AdminRole)}
          >
            {ROLE_OPTIONS.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </Select>
        </div>
      </TD>
      <TD>{user.isActive ? <Badge variant="success">Active</Badge> : <Badge variant="muted">Deactivated</Badge>}</TD>
      <TD className="whitespace-nowrap text-body-sm text-foreground-muted">{user.lastLoginAt ? formatDateTime(user.lastLoginAt) : "Never"}</TD>
      <TD className="text-right">
        {isSelf ? (
          <span className="text-caption text-foreground-muted">Manage in Account</span>
        ) : user.isActive ? (
          <Button variant="danger-ghost" size="sm" onClick={() => onToggleActive(user)} leadingIcon={<UserX className="size-4" aria-hidden />}>
            Deactivate
          </Button>
        ) : (
          <Button variant="ghost" size="sm" onClick={() => onToggleActive(user)} leadingIcon={<UserCheck className="size-4" aria-hidden />}>
            Reactivate
          </Button>
        )}
      </TD>
    </TR>
  );
}

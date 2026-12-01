"use client";

import { useState } from "react";
import { UserCheck, UserPlus, UserX } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ConfirmDialog } from "@/components/ui/confirm-dialog";
import { Table, TBody, TH, THead } from "@/components/ui/table";
import { useAdminAuth } from "@/context/AdminAuthContext";
import { useToast } from "@/context/ToastContext";
import { useQuery } from "@/hooks/useQuery";
import { adminApi } from "@/lib/api/admin";
import type { AdminUser } from "@/types/api";
import { LoadError } from "@/components/ui/load-error";
import { TableSkeleton } from "@/components/admin/TableSkeleton";
import { AdminUserRow } from "./AdminUserRow";
import { InviteAdminModal } from "./InviteAdminModal";

const replaceUser = (users: AdminUser[] | undefined, updated: AdminUser): AdminUser[] | undefined =>
  users?.map((user) => (user.id === updated.id ? updated : user));

function ActiveToggleDialog({ user, onClose, onDone }: { user: AdminUser; onClose: () => void; onDone: (user: AdminUser) => void }) {
  const { showToast } = useToast();
  const deactivating = user.isActive;

  const confirm = async () => {
    const updated = await adminApi.users.update(user.id, { isActive: !deactivating });
    showToast(deactivating ? `${updated.name} can no longer sign in.` : `${updated.name} can sign in again.`, "success");
    onDone(updated);
  };

  return (
    <ConfirmDialog
      open
      onClose={onClose}
      onConfirm={confirm}
      tone="caution"
      icon={deactivating ? UserX : UserCheck}
      title={deactivating ? `Deactivate ${user.name}?` : `Reactivate ${user.name}?`}
      description={
        deactivating
          ? "They're signed out everywhere and can't sign in until you reactivate them."
          : "They can sign in again with their existing password and role."
      }
      consequences={deactivating ? ["Their past order notes and changes stay as they are.", "The store always keeps at least one active owner."] : undefined}
      confirmLabel={deactivating ? "Deactivate" : "Reactivate"}
    />
  );
}

export function AdminUsersSection() {
  const { admin } = useAdminAuth();
  const { showToast } = useToast();
  const users = useQuery("admin-users", () => adminApi.users.list());
  const [inviting, setInviting] = useState(false);
  const [toggling, setToggling] = useState<AdminUser | null>(null);

  const applyUpdate = (updated: AdminUser) => users.setData((current) => replaceUser(current, updated));

  const renderTable = () => {
    if (users.error && !users.data) return <LoadError title="Couldn't load the team" message={users.error} onRetry={users.reload} />;
    if (!users.data) return <TableSkeleton rows={3} label="Loading the team" />;
    return (
      <Table className="min-w-[720px]">
        <THead>
          <tr>
            <TH>Admin</TH>
            <TH>Role</TH>
            <TH>Status</TH>
            <TH>Last sign-in</TH>
            <TH className="text-right">
              <span className="sr-only">Actions</span>
            </TH>
          </tr>
        </THead>
        <TBody>
          {users.data.map((user) => (
            <AdminUserRow key={user.id} user={user} isSelf={user.id === admin?.id} onUpdated={applyUpdate} onToggleActive={setToggling} />
          ))}
        </TBody>
      </Table>
    );
  };

  return (
    <section aria-labelledby="team-title" className="space-y-4">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div className="space-y-1">
          <h2 id="team-title" className="font-display text-h2 text-foreground">
            Team
          </h2>
          <p className="text-body text-foreground-muted">People who can sign in to this console. Only owners see this.</p>
        </div>
        <Button variant="secondary" onClick={() => setInviting(true)} leadingIcon={<UserPlus className="size-4" aria-hidden />}>
          Invite admin
        </Button>
      </div>
      {renderTable()}
      {inviting ? (
        <InviteAdminModal
          onClose={() => setInviting(false)}
          onInvited={(user) => {
            setInviting(false);
            users.setData((current) => [...(current ?? []), user]);
            showToast(`${user.name} was added. Share the temporary password with them privately.`, "success");
          }}
        />
      ) : null}
      {toggling ? (
        <ActiveToggleDialog
          user={toggling}
          onClose={() => setToggling(null)}
          onDone={(updated) => {
            setToggling(null);
            applyUpdate(updated);
          }}
        />
      ) : null}
    </section>
  );
}

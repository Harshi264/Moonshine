import { EmailStatusBadge } from "@/components/ui/status-badge";
import { Table, TBody, TD, TH, THead, TR } from "@/components/ui/table";
import { formatDateTime, titleCase } from "@/lib/format";
import type { EmailLog } from "@/types/api";

export function EmailLogTable({ logs }: { logs: EmailLog[] }) {
  return (
    <Table className="min-w-[960px]">
      <THead>
        <tr>
          <TH scope="col">Time</TH>
          <TH scope="col">Template</TH>
          <TH scope="col">Recipient</TH>
          <TH scope="col">Subject</TH>
          <TH scope="col">Status</TH>
          <TH scope="col" className="text-right">
            Attempts
          </TH>
          <TH scope="col">Error</TH>
        </tr>
      </THead>
      <TBody>
        {logs.map((log) => (
          <TR key={log.id}>
            <TD className="whitespace-nowrap">
              <time dateTime={log.createdAt}>{formatDateTime(log.createdAt)}</time>
              {log.sentAt ? <p className="text-caption text-foreground-muted">Sent {formatDateTime(log.sentAt)}</p> : null}
            </TD>
            <TD className="whitespace-nowrap font-medium">{titleCase(log.template)}</TD>
            <TD className="break-all text-foreground-muted">{log.to}</TD>
            <TD className="max-w-xs">{log.subject}</TD>
            <TD>
              <EmailStatusBadge status={log.status} />
            </TD>
            <TD className="text-right tabular-nums">{log.attempts}</TD>
            <TD className="max-w-xs text-body-sm">{log.error ? <span className="text-danger">{log.error}</span> : <span className="text-foreground-subtle">—</span>}</TD>
          </TR>
        ))}
      </TBody>
    </Table>
  );
}

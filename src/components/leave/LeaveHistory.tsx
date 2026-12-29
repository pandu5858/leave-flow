import { toast } from "sonner";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  canCancel,
  cancelLeave,
  formatDate,
  requests,
  typeLabel,
} from "@/lib/leaveStore";
import type { LeaveStatus } from "@/lib/types";

const statusVariant = {
  pending: "secondary",
  approved: "default",
  rejected: "destructive",
  cancelled: "outline",
} as const;

const statusText: Record<LeaveStatus, string> = {
  pending: "Pending",
  approved: "Approved",
  rejected: "Rejected",
  cancelled: "Cancelled",
};

export function StatusBadge({ status }: { status: LeaveStatus }) {
  return <Badge variant={statusVariant[status]}>{statusText[status]}</Badge>;
}

export function LeaveHistory({ userId }: { userId: string }) {
  const all = requests.use();
  const mine = all
    .filter((r) => r.userId === userId)
    .sort(
      (a, b) =>
        b.submittedOn.localeCompare(a.submittedOn) || b.id.localeCompare(a.id),
    );

  if (mine.length === 0) {
    return (
      <div className="rounded-lg border border-dashed p-8 text-center">
        <p className="font-medium">No leave requests yet</p>
        <p className="mt-1 text-sm text-muted-foreground">
          Requests you submit will appear here.{" "}
          <a
            href="#apply"
            className="font-medium text-primary underline-offset-4 hover:underline"
          >
            Apply for leave
          </a>
        </p>
      </div>
    );
  }

  return (
    <div className="overflow-x-auto rounded-lg border bg-card">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Type</TableHead>
            <TableHead>Dates</TableHead>
            <TableHead>Days</TableHead>
            <TableHead>Status</TableHead>
            <TableHead className="text-right">Action</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {mine.map((r) => (
            <TableRow key={r.id}>
              <TableCell>{typeLabel(r.typeId)}</TableCell>
              <TableCell>
                {formatDate(r.startDate)} – {formatDate(r.endDate)}
              </TableCell>
              <TableCell>{r.days}</TableCell>
              <TableCell>
                <StatusBadge status={r.status} />
                {r.decisionNote ? (
                  <p className="mt-1 text-xs text-muted-foreground">
                    {r.decisionNote}
                  </p>
                ) : null}
              </TableCell>
              <TableCell className="text-right">
                {canCancel(r) ? (
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => {
                      cancelLeave(r.id);
                      toast.success("Leave request cancelled.");
                    }}
                  >
                    Cancel
                  </Button>
                ) : null}
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}

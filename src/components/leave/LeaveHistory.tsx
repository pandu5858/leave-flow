import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { EmptyState } from "@/components/states/EmptyState";
import {
  canCancel,
  cancelLeave,
  formatDate,
  requests,
  typeLabel,
} from "@/lib/leaveStore";
import type { LeaveRequest, LeaveStatus, LeaveUser } from "@/lib/types";

const STATUS_LABEL: Record<LeaveStatus, string> = {
  pending: "Pending",
  approved: "Approved",
  rejected: "Rejected",
  cancelled: "Cancelled",
};

const STATUS_CLASS: Record<LeaveStatus, string> = {
  pending: "bg-[#eceff8] text-[#31439b] border-[#31439b]/30",
  approved: "bg-[#028c83]/10 text-[#028c83] border-[#028c83]/30",
  rejected: "bg-[#ef3733]/10 text-[#ef3733] border-[#ef3733]/30",
  cancelled: "bg-muted text-muted-foreground",
};

export function StatusBadge({ status }: { status: LeaveStatus }) {
  return (
    <Badge variant="outline" className={STATUS_CLASS[status]}>
      {STATUS_LABEL[status]}
    </Badge>
  );
}

export function LeaveHistory({ user }: { user: LeaveUser }) {
  const all = requests.use();
  const mine = all
    .filter((r) => r.userId === user.id)
    .sort((a, b) => b.submittedOn.localeCompare(a.submittedOn));

  if (mine.length === 0) {
    return (
      <EmptyState
        title="No leave requests yet"
        description="Requests you submit will appear here with their status."
        action={
          <Button asChild variant="outline">
            <a href="#apply-leave">Apply for leave</a>
          </Button>
        }
      />
    );
  }

  return (
    <div className="overflow-x-auto rounded-lg border">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Type</TableHead>
            <TableHead>Dates</TableHead>
            <TableHead>Days</TableHead>
            <TableHead>Status</TableHead>
            <TableHead>Note</TableHead>
            <TableHead className="text-right">Action</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {mine.map((r: LeaveRequest) => (
            <TableRow key={r.id}>
              <TableCell className="font-medium">{typeLabel(r.typeId)}</TableCell>
              <TableCell className="whitespace-nowrap">
                {formatDate(r.startDate)}
                {r.endDate !== r.startDate ? ` – ${formatDate(r.endDate)}` : ""}
              </TableCell>
              <TableCell>{r.days}</TableCell>
              <TableCell>
                <StatusBadge status={r.status} />
              </TableCell>
              <TableCell className="max-w-xs text-muted-foreground">
                {r.decisionNote ?? r.reason}
              </TableCell>
              <TableCell className="text-right">
                {canCancel(r) ? (
                  <Button size="sm" variant="outline" onClick={() => cancelLeave(r.id)}>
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

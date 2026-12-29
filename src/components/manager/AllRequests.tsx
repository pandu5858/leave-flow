import { useState } from "react";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { EmptyState } from "@/components/states/EmptyState";
import { StatusBadge } from "@/components/leave/LeaveHistory";
import {
  formatDate,
  nameOf,
  requests,
  typeLabel,
  users,
} from "@/lib/leaveStore";
import type { LeaveStatus } from "@/lib/types";

type StatusFilter = LeaveStatus | "all";

const STATUSES: StatusFilter[] = ["all", "pending", "approved", "rejected", "cancelled"];

export function AllRequests() {
  const all = requests.use();
  const people = users.use();
  const [status, setStatus] = useState<StatusFilter>("all");
  const [search, setSearch] = useState("");

  const query = search.trim().toLowerCase();
  const rows = all
    .filter((r) => status === "all" || r.status === status)
    .filter((r) => nameOf(people, r.userId).toLowerCase().includes(query))
    .sort((a, b) => b.submittedOn.localeCompare(a.submittedOn));

  return (
    <div className="space-y-4">
      <div className="flex flex-col gap-3 sm:flex-row">
        <Select value={status} onValueChange={(value) => setStatus(value as StatusFilter)}>
          <SelectTrigger className="sm:w-48" aria-label="Filter by status">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {STATUSES.map((value) => (
              <SelectItem key={value} value={value} className="capitalize">
                {value === "all" ? "All statuses" : value}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        <Input
          className="sm:max-w-xs"
          placeholder="Search by employee name"
          aria-label="Search by employee name"
          value={search}
          onChange={(event) => setSearch(event.target.value)}
        />
      </div>

      {rows.length === 0 ? (
        <EmptyState
          title="No requests match"
          description="Try a different status or employee name."
        />
      ) : (
        <div className="overflow-x-auto rounded-lg border">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Employee</TableHead>
                <TableHead>Type</TableHead>
                <TableHead>Dates</TableHead>
                <TableHead>Days</TableHead>
                <TableHead>Status</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {rows.map((r) => (
                <TableRow key={r.id}>
                  <TableCell className="font-medium">{nameOf(people, r.userId)}</TableCell>
                  <TableCell>{typeLabel(r.typeId)}</TableCell>
                  <TableCell className="whitespace-nowrap">
                    {formatDate(r.startDate)}
                    {r.endDate !== r.startDate ? ` – ${formatDate(r.endDate)}` : ""}
                  </TableCell>
                  <TableCell>{r.days}</TableCell>
                  <TableCell>
                    <StatusBadge status={r.status} />
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      )}
    </div>
  );
}

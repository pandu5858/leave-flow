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
import { Search } from "@/lib/icons";
import {
  daysBetween,
  formatDate,
  nameOf,
  requests,
  typeLabel,
  users,
} from "@/lib/leaveStore";
import { StatusBadge } from "@/components/leave/LeaveHistory";
import type { LeaveStatus } from "@/lib/types";

const statuses: LeaveStatus[] = ["pending", "approved", "rejected", "cancelled"];

export function AllRequests() {
  const all = requests.use();
  const people = users.use();
  const [status, setStatus] = useState<LeaveStatus | "all">("all");
  const [search, setSearch] = useState("");

  const query = search.trim().toLowerCase();
  const rows = all
    .filter(
      (r) =>
        (status === "all" || r.status === status) &&
        nameOf(people, r.userId).toLowerCase().includes(query),
    )
    .sort((a, b) => b.submittedOn.localeCompare(a.submittedOn));

  return (
    <div className="space-y-4">
      <div className="flex flex-col gap-3 sm:flex-row">
        <div className="relative flex-1">
          <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            className="pl-9"
            placeholder="Search by employee name"
            aria-label="Search by employee name"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
          />
        </div>
        <Select
          value={status}
          onValueChange={(value) => setStatus(value as LeaveStatus | "all")}
        >
          <SelectTrigger className="sm:w-48" aria-label="Filter by status">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All statuses</SelectItem>
            {statuses.map((item) => (
              <SelectItem key={item} value={item}>
                {item.charAt(0).toUpperCase() + item.slice(1)}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      {rows.length === 0 ? (
        <div className="rounded-lg border border-dashed p-8 text-center">
          <p className="font-medium">No requests match these filters</p>
          <p className="mt-1 text-sm text-muted-foreground">
            Try another status or employee name.
          </p>
        </div>
      ) : (
        <div className="overflow-x-auto rounded-lg border bg-card">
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
                  <TableCell className="font-medium">
                    {nameOf(people, r.userId)}
                  </TableCell>
                  <TableCell>{typeLabel(r.typeId)}</TableCell>
                  <TableCell>
                    {formatDate(r.startDate)} – {formatDate(r.endDate)}
                  </TableCell>
                  <TableCell>{daysBetween(r.startDate, r.endDate)}</TableCell>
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

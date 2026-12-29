import sampleData from "@/data/sampleData.json";
import { createStore } from "@/lib/store";
import type {
  LeaveRequest,
  LeaveStatus,
  LeaveType,
  LeaveTypeId,
  LeaveUser,
} from "@/lib/types";

export const leaveTypes = sampleData.leaveTypes as LeaveType[];

export const users = createStore<LeaveUser[]>(
  "users",
  () => sampleData.users as LeaveUser[],
);

export const requests = createStore<LeaveRequest[]>(
  "requests",
  () => sampleData.requests as LeaveRequest[],
);

/** The id of the sample user acting in the app, or null when nobody is chosen. */
export const currentUserId = createStore<string | null>(
  "currentUserId",
  () => null,
);

export function roleLabel(role: LeaveUser["role"]): string {
  return role === "manager" ? "Manager" : "Employee";
}

/** The user acting in the app, or null. Redraws when the choice changes. */
export function useCurrentUser(): LeaveUser | null {
  const id = currentUserId.use();
  const all = users.use();
  return all.find((user) => user.id === id) ?? null;
}

const DAY_MS = 86_400_000;

export function toIsoDate(date: Date): string {
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${date.getFullYear()}-${month}-${day}`;
}

export function todayIso(): string {
  return toIsoDate(new Date());
}

/** Calendar days from start to end, both included. */
export function daysBetween(startIso: string, endIso: string): number {
  const start = new Date(`${startIso}T00:00:00`).getTime();
  const end = new Date(`${endIso}T00:00:00`).getTime();
  return Math.round((end - start) / DAY_MS) + 1;
}

export function formatDate(iso: string): string {
  return new Date(`${iso}T00:00:00`).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

export function typeLabel(id: LeaveTypeId): string {
  return leaveTypes.find((type) => type.id === id)?.label ?? id;
}

export function nameOf(all: LeaveUser[], id: string): string {
  return all.find((user) => user.id === id)?.name ?? "Unknown";
}

const HOLDING: LeaveStatus[] = ["pending", "approved"];

/** Days left of one leave type: the allowance minus pending and approved requests. */
export function remainingDays(
  userId: string,
  typeId: LeaveTypeId,
  all: LeaveRequest[],
): number {
  const allowance =
    leaveTypes.find((type) => type.id === typeId)?.defaultAllowance ?? 0;
  const used = all
    .filter(
      (r) =>
        r.userId === userId &&
        r.typeId === typeId &&
        HOLDING.includes(r.status),
    )
    .reduce((sum, r) => sum + r.days, 0);
  return allowance - used;
}

/** A pending request, or an approved one that has not started yet. */
export function canCancel(request: LeaveRequest): boolean {
  return (
    request.status === "pending" ||
    (request.status === "approved" && request.startDate > todayIso())
  );
}

export function submitLeave(
  input: Pick<
    LeaveRequest,
    "userId" | "typeId" | "startDate" | "endDate" | "reason"
  >,
): void {
  const request: LeaveRequest = {
    ...input,
    id: `req-${Date.now()}`,
    days: daysBetween(input.startDate, input.endDate),
    status: "pending",
    submittedOn: todayIso(),
    decisionNote: null,
  };
  requests.set((all) => [request, ...all]);
}

export function cancelLeave(id: string): void {
  requests.set((all) =>
    all.map((r): LeaveRequest =>
      r.id === id && canCancel(r) ? { ...r, status: "cancelled" } : r,
    ),
  );
}

export function decideLeave(
  id: string,
  status: "approved" | "rejected",
  decisionNote: string | null,
): void {
  requests.set((all) =>
    all.map((r): LeaveRequest =>
      r.id === id && r.status === "pending"
        ? { ...r, status, decisionNote }
        : r,
    ),
  );
}

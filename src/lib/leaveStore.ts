import sampleData from "@/data/sampleData.json";
import { createStore } from "@/lib/store";
import type { LeaveRequest, LeaveType, LeaveUser } from "@/lib/types";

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

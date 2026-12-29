export type LeaveTypeId = "annual" | "sick" | "personal" | "unpaid";

export type LeaveStatus = "pending" | "approved" | "rejected" | "cancelled";

export type UserRole = "employee" | "manager";

export interface LeaveType {
  id: LeaveTypeId;
  label: string;
  defaultAllowance: number;
}

export interface LeaveUser {
  id: string;
  name: string;
  role: UserRole;
  title: string;
  department: string;
  managerId: string | null;
}

export interface LeaveRequest {
  id: string;
  userId: string;
  typeId: LeaveTypeId;
  startDate: string;
  endDate: string;
  days: number;
  reason: string;
  status: LeaveStatus;
  submittedOn: string;
  decisionNote: string | null;
}

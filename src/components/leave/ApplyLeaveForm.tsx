import { useState, type FormEvent } from "react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import {
  daysBetween,
  leaveTypes,
  remainingDays,
  requests,
  submitLeave,
  typeLabel,
} from "@/lib/leaveStore";
import type { LeaveTypeId, LeaveUser } from "@/lib/types";

type Errors = Partial<Record<"startDate" | "endDate" | "reason" | "form", string>>;

export function ApplyLeaveForm({ user }: { user: LeaveUser }) {
  const all = requests.use();
  const [typeId, setTypeId] = useState<LeaveTypeId>("annual");
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [reason, setReason] = useState("");
  const [errors, setErrors] = useState<Errors>({});
  const [success, setSuccess] = useState<string | null>(null);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const next: Errors = {};

    if (!startDate) next.startDate = "Choose a start date.";
    if (!endDate) next.endDate = "Choose an end date.";
    if (!reason.trim()) next.reason = "Enter a reason for your leave.";

    if (startDate && endDate && endDate < startDate) {
      next.endDate = "The end date must be on or after the start date.";
    } else if (startDate && endDate) {
      const days = daysBetween(startDate, endDate);
      const left = remainingDays(user.id, typeId, all);
      if (days > left) {
        next.form = `Insufficient balance: this request is ${days} day(s), but you have ${left} day(s) of ${typeLabel(typeId)} leave left.`;
      }
    }

    setErrors(next);
    setSuccess(null);
    if (Object.keys(next).length > 0) return;

    submitLeave({
      userId: user.id,
      typeId,
      startDate,
      endDate,
      reason: reason.trim(),
    });
    setStartDate("");
    setEndDate("");
    setReason("");
    setSuccess("Your request was submitted and is waiting for approval.");
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Apply for leave</CardTitle>
        <CardDescription>
          Pick a type and dates. The days are held from your balance until a
          manager decides.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} noValidate className="grid gap-4 sm:grid-cols-2">
          <div className="grid gap-2">
            <Label htmlFor="leave-type">Leave type</Label>
            <Select
              value={typeId}
              onValueChange={(value) => setTypeId(value as LeaveTypeId)}
            >
              <SelectTrigger id="leave-type">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {leaveTypes.map((type) => (
                  <SelectItem key={type.id} value={type.id}>
                    {type.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="hidden sm:block" aria-hidden="true" />

          <div className="grid gap-2">
            <Label htmlFor="start-date">Start date</Label>
            <Input
              id="start-date"
              type="date"
              value={startDate}
              aria-invalid={Boolean(errors.startDate)}
              onChange={(event) => setStartDate(event.target.value)}
            />
            {errors.startDate ? (
              <p className="text-sm text-destructive">{errors.startDate}</p>
            ) : null}
          </div>

          <div className="grid gap-2">
            <Label htmlFor="end-date">End date</Label>
            <Input
              id="end-date"
              type="date"
              value={endDate}
              aria-invalid={Boolean(errors.endDate)}
              onChange={(event) => setEndDate(event.target.value)}
            />
            {errors.endDate ? (
              <p className="text-sm text-destructive">{errors.endDate}</p>
            ) : null}
          </div>

          <div className="grid gap-2 sm:col-span-2">
            <Label htmlFor="reason">Reason</Label>
            <Textarea
              id="reason"
              rows={3}
              value={reason}
              aria-invalid={Boolean(errors.reason)}
              onChange={(event) => setReason(event.target.value)}
              placeholder="Briefly describe why you need this leave"
            />
            {errors.reason ? (
              <p className="text-sm text-destructive">{errors.reason}</p>
            ) : null}
          </div>

          {errors.form ? (
            <p className="text-sm text-destructive sm:col-span-2">{errors.form}</p>
          ) : null}
          {success ? (
            <p className="text-sm text-[#028c83] sm:col-span-2">{success}</p>
          ) : null}

          <div className="sm:col-span-2">
            <Button type="submit">Submit request</Button>
          </div>
        </form>
      </CardContent>
    </Card>
  );
}

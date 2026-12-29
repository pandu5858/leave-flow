import { useState, type FormEvent } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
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
import type { LeaveTypeId } from "@/lib/types";

type Fields = {
  typeId: LeaveTypeId;
  startDate: string;
  endDate: string;
  reason: string;
};

type FormErrors = Partial<Record<keyof Fields | "balance", string>>;

const emptyForm: Fields = {
  typeId: "annual",
  startDate: "",
  endDate: "",
  reason: "",
};

export function ApplyLeaveForm({ userId }: { userId: string }) {
  const all = requests.use();
  const [form, setForm] = useState<Fields>(emptyForm);
  const [errors, setErrors] = useState<FormErrors>({});

  const updateText = (
    field: "startDate" | "endDate" | "reason",
    value: string,
  ) => setForm((current) => ({ ...current, [field]: value }));

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const next: FormErrors = {};

    if (!form.startDate) next.startDate = "Choose a start date.";
    if (!form.endDate) next.endDate = "Choose an end date.";
    if (form.startDate && form.endDate && form.endDate < form.startDate) {
      next.endDate = "The end date cannot be before the start date.";
    }
    if (!form.reason.trim()) next.reason = "Enter a reason for your leave.";

    if (!next.startDate && !next.endDate) {
      const days = daysBetween(form.startDate, form.endDate);
      const remaining = remainingDays(userId, form.typeId, all);
      if (days > remaining) {
        next.balance = `Insufficient balance. You have ${remaining} ${
          remaining === 1 ? "day" : "days"
        } of ${typeLabel(form.typeId)} leave left, but this request needs ${days}.`;
      }
    }

    setErrors(next);
    if (Object.keys(next).length > 0) return;

    submitLeave({
      userId,
      typeId: form.typeId,
      startDate: form.startDate,
      endDate: form.endDate,
      reason: form.reason.trim(),
    });
    setForm(emptyForm);
    setErrors({});
    toast.success("Leave request submitted and waiting for approval.");
  };

  return (
    <Card>
      <CardContent className="p-6">
        <form onSubmit={handleSubmit} noValidate className="space-y-5">
          <div className="grid gap-4 md:grid-cols-3">
            <div className="space-y-2">
              <Label>Leave type</Label>
              <Select
                value={form.typeId}
                onValueChange={(value) =>
                  setForm((current) => ({
                    ...current,
                    typeId: value as LeaveTypeId,
                  }))
                }
              >
                <SelectTrigger aria-label="Leave type">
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
            <div className="space-y-2">
              <Label htmlFor="start-date">Start date</Label>
              <Input
                id="start-date"
                type="date"
                value={form.startDate}
                aria-invalid={Boolean(errors.startDate)}
                onChange={(event) => updateText("startDate", event.target.value)}
              />
              {errors.startDate ? (
                <p className="text-sm text-destructive">{errors.startDate}</p>
              ) : null}
            </div>
            <div className="space-y-2">
              <Label htmlFor="end-date">End date</Label>
              <Input
                id="end-date"
                type="date"
                value={form.endDate}
                aria-invalid={Boolean(errors.endDate)}
                onChange={(event) => updateText("endDate", event.target.value)}
              />
              {errors.endDate ? (
                <p className="text-sm text-destructive">{errors.endDate}</p>
              ) : null}
            </div>
          </div>
          <div className="space-y-2">
            <Label htmlFor="leave-reason">Reason</Label>
            <Textarea
              id="leave-reason"
              rows={3}
              value={form.reason}
              aria-invalid={Boolean(errors.reason)}
              placeholder="Briefly describe the reason for your leave"
              onChange={(event) => updateText("reason", event.target.value)}
            />
            {errors.reason ? (
              <p className="text-sm text-destructive">{errors.reason}</p>
            ) : null}
          </div>
          {errors.balance ? (
            <p role="alert" className="text-sm text-destructive">
              {errors.balance}
            </p>
          ) : null}
          <div>
            <Button type="submit">Submit request</Button>
          </div>
        </form>
      </CardContent>
    </Card>
  );
}

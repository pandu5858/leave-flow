import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Textarea } from "@/components/ui/textarea";
import { EmptyState } from "@/components/states/EmptyState";
import {
  decideLeave,
  formatDate,
  nameOf,
  requests,
  typeLabel,
  users,
} from "@/lib/leaveStore";

export function PendingRequests() {
  const all = requests.use();
  const people = users.use();
  const [rejectingId, setRejectingId] = useState<string | null>(null);
  const [note, setNote] = useState("");

  const pending = all
    .filter((r) => r.status === "pending")
    .sort((a, b) => a.startDate.localeCompare(b.startDate));

  function closeReject() {
    setRejectingId(null);
    setNote("");
  }

  function confirmReject() {
    if (rejectingId) decideLeave(rejectingId, "rejected", note.trim() || null);
    closeReject();
  }

  if (pending.length === 0) {
    return (
      <EmptyState
        title="No pending requests"
        description="New leave requests from your team will appear here for a decision."
      />
    );
  }

  return (
    <>
      <div className="grid gap-4 lg:grid-cols-2">
        {pending.map((r) => (
          <Card key={r.id}>
            <CardHeader className="pb-2">
              <CardTitle className="text-base">
                {nameOf(people, r.userId)}
              </CardTitle>
              <p className="text-sm text-muted-foreground">
                {typeLabel(r.typeId)} · {formatDate(r.startDate)}
                {r.endDate !== r.startDate ? ` – ${formatDate(r.endDate)}` : ""} ·{" "}
                {r.days} day(s)
              </p>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-sm">{r.reason}</p>
              <div className="flex flex-wrap gap-2">
                <Button size="sm" onClick={() => decideLeave(r.id, "approved", null)}>
                  Approve
                </Button>
                <Button
                  size="sm"
                  variant="outline"
                  onClick={() => setRejectingId(r.id)}
                >
                  Reject
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <Dialog
        open={rejectingId !== null}
        onOpenChange={(open) => {
          if (!open) closeReject();
        }}
      >
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Reject leave request</DialogTitle>
            <DialogDescription>
              Add a reason for the employee. It is optional.
            </DialogDescription>
          </DialogHeader>
          <div className="grid gap-2">
            <Label htmlFor="reject-reason">Reason (optional)</Label>
            <Textarea
              id="reject-reason"
              rows={3}
              value={note}
              onChange={(event) => setNote(event.target.value)}
            />
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={closeReject}>
              Cancel
            </Button>
            <Button variant="destructive" onClick={confirmReject}>
              Reject request
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
}

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { ChevronLeft, ChevronRight } from "@/lib/icons";
import {
  nameOf,
  requests,
  toIsoDate,
  users,
} from "@/lib/leaveStore";
import { cn } from "@/lib/utils";

const WEEKDAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

export function TeamCalendar() {
  const all = requests.use();
  const people = users.use();
  const [month, setMonth] = useState(() => {
    const now = new Date();
    return new Date(now.getFullYear(), now.getMonth(), 1);
  });

  const year = month.getFullYear();
  const monthIndex = month.getMonth();
  const daysInMonth = new Date(year, monthIndex + 1, 0).getDate();
  const leadingBlanks = month.getDay();
  const monthLabel = month.toLocaleDateString("en-GB", {
    month: "long",
    year: "numeric",
  });

  const visible = all.filter(
    (r) => r.status === "approved" || r.status === "pending",
  );
  const firstIso = toIsoDate(new Date(year, monthIndex, 1));
  const lastIso = toIsoDate(new Date(year, monthIndex, daysInMonth));
  const monthHasLeave = visible.some(
    (r) => r.startDate <= lastIso && r.endDate >= firstIso,
  );

  const entriesOn = (day: number) => {
    const iso = toIsoDate(new Date(year, monthIndex, day));
    return visible.filter((r) => r.startDate <= iso && iso <= r.endDate);
  };

  const cells: (number | null)[] = [
    ...Array.from({ length: leadingBlanks }, () => null),
    ...Array.from({ length: daysInMonth }, (_, i) => i + 1),
  ];

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between gap-2">
        <Button
          variant="outline"
          size="icon"
          aria-label="Previous month"
          onClick={() => setMonth(new Date(year, monthIndex - 1, 1))}
        >
          <ChevronLeft className="size-4" />
        </Button>
        <p className="font-semibold">{monthLabel}</p>
        <Button
          variant="outline"
          size="icon"
          aria-label="Next month"
          onClick={() => setMonth(new Date(year, monthIndex + 1, 1))}
        >
          <ChevronRight className="size-4" />
        </Button>
      </div>

      <div className="overflow-x-auto rounded-lg border bg-card">
        <div className="grid min-w-[640px] grid-cols-7 gap-px bg-border">
          {WEEKDAYS.map((day) => (
            <div
              key={day}
              className="bg-muted/40 p-2 text-center text-xs font-medium text-muted-foreground"
            >
              {day}
            </div>
          ))}
          {cells.map((day, index) =>
            day === null ? (
              <div key={`blank-${index}`} className="min-h-24 bg-muted/20" />
            ) : (
              <div key={day} className="min-h-24 bg-card p-2">
                <p className="text-xs font-medium">{day}</p>
                <ul className="mt-1 space-y-1">
                  {entriesOn(day).map((r) => (
                    <li
                      key={r.id}
                      className={cn(
                        "truncate rounded px-1 text-[11px]",
                        r.status === "approved"
                          ? "bg-[#eceff8] text-primary"
                          : "italic text-muted-foreground",
                      )}
                    >
                      {nameOf(people, r.userId)}
                      {r.status === "pending" ? " (pending)" : ""}
                    </li>
                  ))}
                </ul>
              </div>
            ),
          )}
        </div>
      </div>

      {monthHasLeave ? null : (
        <p className="text-sm text-muted-foreground">
          No leave is scheduled for {monthLabel}.
        </p>
      )}
    </div>
  );
}

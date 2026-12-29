import { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  formatDate,
  nameOf,
  requests,
  toIsoDate,
  users,
} from "@/lib/leaveStore";

const WEEKDAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

function startOfCurrentMonth(): Date {
  const now = new Date();
  return new Date(now.getFullYear(), now.getMonth(), 1);
}

export function TeamCalendar() {
  const all = requests.use();
  const people = users.use();
  const [month, setMonth] = useState(startOfCurrentMonth);

  const year = month.getFullYear();
  const monthIndex = month.getMonth();
  const daysInMonth = new Date(year, monthIndex + 1, 0).getDate();
  const leadingBlanks = (new Date(year, monthIndex, 1).getDay() + 6) % 7;
  const isoFor = (day: number) => toIsoDate(new Date(year, monthIndex, day));

  const active = all.filter((r) => r.status === "pending" || r.status === "approved");
  const monthHasLeave = active.some(
    (r) => r.startDate <= isoFor(daysInMonth) && r.endDate >= isoFor(1),
  );

  const cells: (number | null)[] = [
    ...Array.from({ length: leadingBlanks }, () => null),
    ...Array.from({ length: daysInMonth }, (_, i) => i + 1),
  ];

  const monthLabel = month.toLocaleDateString("en-GB", {
    month: "long",
    year: "numeric",
  });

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
        <h3 className="text-lg font-semibold">{monthLabel}</h3>
        <Button
          variant="outline"
          size="icon"
          aria-label="Next month"
          onClick={() => setMonth(new Date(year, monthIndex + 1, 1))}
        >
          <ChevronRight className="size-4" />
        </Button>
      </div>

      <div className="overflow-x-auto rounded-lg border">
        <div className="grid min-w-[640px] grid-cols-7 bg-muted/40 text-center text-xs font-medium text-muted-foreground">
          {WEEKDAYS.map((day) => (
            <div key={day} className="border-b px-2 py-2">
              {day}
            </div>
          ))}
        </div>
        <div className="grid min-w-[640px] grid-cols-7">
          {cells.map((day, index) => {
            if (day === null) {
              return <div key={`blank-${index}`} className="min-h-24 border-b border-r bg-muted/20" />;
            }
            const iso = isoFor(day);
            const entries = active.filter((r) => r.startDate <= iso && r.endDate >= iso);
            return (
              <div key={iso} className="min-h-24 space-y-1 border-b border-r p-1.5">
                <span className="text-xs font-medium text-muted-foreground">{day}</span>
                {entries.map((r) => (
                  <div
                    key={r.id}
                    title={`${nameOf(people, r.userId)} · ${r.status} · ${formatDate(r.startDate)} – ${formatDate(r.endDate)}`}
                    className={
                      r.status === "approved"
                        ? "truncate rounded bg-[#31439b] px-1.5 py-0.5 text-[11px] text-white"
                        : "truncate rounded border border-dashed border-[#31439b] bg-[#eceff8] px-1.5 py-0.5 text-[11px] text-[#31439b]"
                    }
                  >
                    {nameOf(people, r.userId)}
                  </div>
                ))}
              </div>
            );
          })}
        </div>
      </div>

      {monthHasLeave ? null : (
        <Card>
          <CardContent className="py-6 text-center text-sm text-muted-foreground">
            No leave is scheduled for {monthLabel}.
          </CardContent>
        </Card>
      )}

      <div className="flex flex-wrap gap-4 text-xs text-muted-foreground">
        <span className="flex items-center gap-2">
          <span className="size-3 rounded bg-[#31439b]" /> Approved
        </span>
        <span className="flex items-center gap-2">
          <span className="size-3 rounded border border-dashed border-[#31439b] bg-[#eceff8]" />
          Pending
        </span>
      </div>
    </div>
  );
}

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { leaveTypes, remainingDays, requests } from "@/lib/leaveStore";
import type { LeaveUser } from "@/lib/types";

export function BalanceCards({ user }: { user: LeaveUser }) {
  const all = requests.use();

  return (
    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
      {leaveTypes.map((type) => {
        const left = remainingDays(user.id, type.id, all);
        return (
          <Card key={type.id}>
            <CardHeader className="pb-2">
              <CardDescription>{type.label} leave</CardDescription>
              <CardTitle className="text-3xl">{left}</CardTitle>
            </CardHeader>
            <CardContent className="text-sm text-muted-foreground">
              of {type.defaultAllowance} days remaining
            </CardContent>
          </Card>
        );
      })}
    </div>
  );
}

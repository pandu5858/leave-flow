import { Card, CardContent } from "@/components/ui/card";
import { leaveTypes, remainingDays, requests } from "@/lib/leaveStore";

export function BalanceCards({ userId }: { userId: string }) {
  const all = requests.use();

  return (
    <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
      {leaveTypes.map((type) => (
        <Card key={type.id}>
          <CardContent className="space-y-1 p-6">
            <p className="text-sm text-muted-foreground">{type.label} leave</p>
            <p className="text-3xl font-semibold">
              {remainingDays(userId, type.id, all)}
              <span className="ml-1 text-sm font-normal text-muted-foreground">
                days left
              </span>
            </p>
            <p className="text-xs text-muted-foreground">
              Allowance {type.defaultAllowance} days
            </p>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}

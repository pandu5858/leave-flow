import { Badge } from "@/components/ui/badge";

export function DemoBadge() {
  return (
    <Badge
      variant="outline"
      className="gap-1.5 border-[hsl(var(--primary))] text-[hsl(var(--primary))]"
    >
      <span className="size-1.5 rounded-full bg-[hsl(var(--primary))]" />
      Demo Mode
    </Badge>
  );
}

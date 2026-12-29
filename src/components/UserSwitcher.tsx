import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { LogOut } from "@/lib/icons";
import {
  currentUserId,
  roleLabel,
  useCurrentUser,
  users,
} from "@/lib/leaveStore";

export function UserSwitcher() {
  const user = useCurrentUser();
  const all = users.use();

  return (
    <div className="space-y-3 p-2">
      {user ? (
        <div className="space-y-0.5">
          <p className="truncate text-sm font-semibold">{user.name}</p>
          <p className="truncate text-xs text-muted-foreground">
            {roleLabel(user.role)} · {user.title}
          </p>
        </div>
      ) : (
        <p className="text-sm text-muted-foreground">Not signed in</p>
      )}
      <Select
        value={user?.id ?? ""}
        onValueChange={(id) => currentUserId.set(id)}
      >
        <SelectTrigger aria-label="Switch user">
          <SelectValue placeholder="Choose a user" />
        </SelectTrigger>
        <SelectContent>
          {all.map((item) => (
            <SelectItem key={item.id} value={item.id}>
              {item.name} · {roleLabel(item.role)}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
      {user ? (
        <Button
          variant="outline"
          size="sm"
          className="w-full"
          onClick={() => currentUserId.set(null)}
        >
          <LogOut className="size-4" />
          Sign out
        </Button>
      ) : null}
    </div>
  );
}

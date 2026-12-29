import { PageContainer } from "@/components/layout/PageContainer";
import { PageHeader } from "@/components/layout/PageHeader";
import { Section } from "@/components/layout/Section";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  currentUserId,
  leaveTypes,
  roleLabel,
  useCurrentUser,
  users,
} from "@/lib/leaveStore";

const Index = () => {
  const user = useCurrentUser();
  const all = users.use();

  if (!user) {
    return (
      <PageContainer>
        <PageHeader
          title="Sign in to LeaveFlow"
          description="Choose an account to continue. Your choice is remembered on this device."
        />
        <Section title="Accounts">
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {all.map((account) => (
              <Card key={account.id}>
                <CardHeader>
                  <CardTitle className="text-base">{account.name}</CardTitle>
                  <CardDescription>
                    {account.title} · {account.department}
                  </CardDescription>
                </CardHeader>
                <CardContent className="flex items-center justify-between gap-2">
                  <Badge variant={account.role === "manager" ? "default" : "secondary"}>
                    {roleLabel(account.role)}
                  </Badge>
                  <Button size="sm" onClick={() => currentUserId.set(account.id)}>
                    Sign in
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </Section>
      </PageContainer>
    );
  }

  return (
    <PageContainer>
      <PageHeader
        title={`Welcome, ${user.name}`}
        description={`${roleLabel(user.role)} · ${user.title}, ${user.department}`}
      />
      <Section title="Leave types" description="The yearly allowance for each type of leave.">
        <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
          {leaveTypes.map((type) => (
            <Card key={type.id}>
              <CardContent className="space-y-1 p-6">
                <p className="text-sm text-muted-foreground">{type.label} leave</p>
                <p className="text-3xl font-semibold">
                  {type.defaultAllowance}
                  <span className="ml-1 text-sm font-normal text-muted-foreground">
                    days
                  </span>
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </Section>
    </PageContainer>
  );
};

export default Index;

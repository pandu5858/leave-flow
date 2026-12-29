import { Navigate } from "react-router-dom";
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
  roleLabel,
  useCurrentUser,
  users,
} from "@/lib/leaveStore";

const Index = () => {
  const user = useCurrentUser();
  const all = users.use();

  if (user) {
    return (
      <Navigate to={user.role === "manager" ? "/manager" : "/leave"} replace />
    );
  }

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
                <Badge
                  variant={account.role === "manager" ? "default" : "secondary"}
                >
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
};

export default Index;

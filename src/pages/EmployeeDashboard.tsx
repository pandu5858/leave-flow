import { Navigate } from "react-router-dom";
import { PageContainer } from "@/components/layout/PageContainer";
import { PageHeader } from "@/components/layout/PageHeader";
import { Section } from "@/components/layout/Section";
import { ApplyLeaveForm } from "@/components/leave/ApplyLeaveForm";
import { BalanceCards } from "@/components/leave/BalanceCards";
import { LeaveHistory } from "@/components/leave/LeaveHistory";
import { useCurrentUser } from "@/lib/leaveStore";

const EmployeeDashboard = () => {
  const user = useCurrentUser();

  if (!user) return <Navigate to="/" replace />;

  return (
    <PageContainer>
      <PageHeader
        title="My leave"
        description={`Balances, requests and history for ${user.name}.`}
      />
      <Section
        title="Leave balance"
        description="Days left in each leave type."
      >
        <BalanceCards userId={user.id} />
      </Section>
      <Section
        title="Apply for leave"
        description="Requests are sent to your manager for approval."
      >
        <div id="apply">
          <ApplyLeaveForm userId={user.id} />
        </div>
      </Section>
      <Section title="Leave history" description="All your requests, newest first.">
        <LeaveHistory userId={user.id} />
      </Section>
    </PageContainer>
  );
};

export default EmployeeDashboard;

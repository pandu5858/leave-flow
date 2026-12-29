import { Navigate } from "react-router-dom";
import { PageContainer } from "@/components/layout/PageContainer";
import { PageHeader } from "@/components/layout/PageHeader";
import { Section } from "@/components/layout/Section";
import { BalanceCards } from "@/components/leave/BalanceCards";
import { ApplyLeaveForm } from "@/components/leave/ApplyLeaveForm";
import { LeaveHistory } from "@/components/leave/LeaveHistory";
import { useCurrentUser } from "@/lib/leaveStore";

const EmployeeDashboard = () => {
  const user = useCurrentUser();

  if (!user) return <Navigate to="/" replace />;

  return (
    <PageContainer>
      <PageHeader
        title={`Hello, ${user.name.split(" ")[0]}`}
        description="Check your leave balance, apply for time off and track your requests."
      />
      <Section title="Leave balance">
        <BalanceCards user={user} />
      </Section>
      <section id="apply-leave" className="scroll-mt-6">
        <Section title="Apply">
          <ApplyLeaveForm user={user} />
        </Section>
      </section>
      <Section title="Leave history">
        <LeaveHistory user={user} />
      </Section>
    </PageContainer>
  );
};

export default EmployeeDashboard;

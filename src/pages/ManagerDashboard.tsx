import { Navigate } from "react-router-dom";
import { PageContainer } from "@/components/layout/PageContainer";
import { PageHeader } from "@/components/layout/PageHeader";
import { Section } from "@/components/layout/Section";
import { PendingRequests } from "@/components/manager/PendingRequests";
import { AllRequests } from "@/components/manager/AllRequests";
import { useCurrentUser } from "@/lib/leaveStore";

const ManagerDashboard = () => {
  const user = useCurrentUser();

  if (!user) return <Navigate to="/" replace />;
  if (user.role !== "manager") return <Navigate to="/leave" replace />;

  return (
    <PageContainer>
      <PageHeader
        title="Leave approvals"
        description="Review pending requests from your team and see every request in one place."
      />
      <Section title="Pending requests">
        <PendingRequests />
      </Section>
      <Section title="All requests">
        <AllRequests />
      </Section>
    </PageContainer>
  );
};

export default ManagerDashboard;

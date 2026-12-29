import { Navigate } from "react-router-dom";
import { PageContainer } from "@/components/layout/PageContainer";
import { PageHeader } from "@/components/layout/PageHeader";
import { Section } from "@/components/layout/Section";
import { AllRequests } from "@/components/manager/AllRequests";
import { PendingRequests } from "@/components/manager/PendingRequests";
import { useCurrentUser } from "@/lib/leaveStore";

const ManagerDashboard = () => {
  const user = useCurrentUser();

  if (!user || user.role !== "manager") return <Navigate to="/" replace />;

  return (
    <PageContainer>
      <PageHeader
        title="Leave approvals"
        description="Approve or reject requests from everyone in the company."
      />
      <Section
        title="Pending requests"
        description="Requests waiting for a decision."
      >
        <PendingRequests />
      </Section>
      <Section
        title="All requests"
        description="Every request, filtered by status or employee."
      >
        <AllRequests />
      </Section>
    </PageContainer>
  );
};

export default ManagerDashboard;

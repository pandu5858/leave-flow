import { Navigate } from "react-router-dom";
import { PageContainer } from "@/components/layout/PageContainer";
import { PageHeader } from "@/components/layout/PageHeader";
import { Section } from "@/components/layout/Section";
import { TeamCalendar } from "@/components/calendar/TeamCalendar";
import { useCurrentUser } from "@/lib/leaveStore";

const TeamCalendarPage = () => {
  const user = useCurrentUser();

  if (!user) return <Navigate to="/" replace />;

  return (
    <PageContainer>
      <PageHeader
        title="Team leave calendar"
        description="Approved and pending leave for everyone in the company."
      />
      <Section title="Calendar">
        <TeamCalendar />
      </Section>
    </PageContainer>
  );
};

export default TeamCalendarPage;

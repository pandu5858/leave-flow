import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { AppShell, type NavItem } from "@/components/layout/AppShell";
import { DemoBadge } from "@/components/DemoBadge";
import { UserSwitcher } from "@/components/UserSwitcher";
import { Calendar, FileText, Home, Inbox } from "@/lib/icons";
import { useCurrentUser } from "@/lib/leaveStore";
import type { LeaveUser } from "@/lib/types";
import Index from "./pages/Index";
import EmployeeDashboard from "./pages/EmployeeDashboard";
import ManagerDashboard from "./pages/ManagerDashboard";
import TeamCalendarPage from "./pages/TeamCalendar";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const navFor = (user: LeaveUser | null): NavItem[] => {
  if (!user) return [{ label: "Home", href: "/", icon: Home }];
  return user.role === "manager"
    ? [
        { label: "Approvals", href: "/manager", icon: Inbox },
        { label: "Team calendar", href: "/calendar", icon: Calendar },
      ]
    : [
        { label: "My leave", href: "/leave", icon: FileText },
        { label: "Team calendar", href: "/calendar", icon: Calendar },
      ];
};

const LeaveFlowLogo = () => (
  <svg
    viewBox="0 0 24 24"
    className="size-6 text-[hsl(var(--primary))]"
    aria-hidden="true"
  >
    <rect width="24" height="24" rx="6" fill="currentColor" />
    <rect
      x="5"
      y="6.5"
      width="14"
      height="12.5"
      rx="2"
      fill="none"
      stroke="#ffffff"
      strokeWidth="1.6"
    />
    <path
      d="M5 10.5h14M9 4.5v3M15 4.5v3"
      stroke="#ffffff"
      strokeWidth="1.6"
      strokeLinecap="round"
    />
    <path
      d="M9.5 15l2 2 3.5-3.5"
      fill="none"
      stroke="#ffffff"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const App = () => {
  const user = useCurrentUser();

  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <AppShell
            layout="sidebar"
            appName="LeaveFlow"
            logo={<LeaveFlowLogo />}
            nav={navFor(user)}
            footer={<UserSwitcher />}
            topBar={<DemoBadge />}
          >
            <Routes>
              <Route path="/" element={<Index />} />
              <Route path="/leave" element={<EmployeeDashboard />} />
              <Route path="/manager" element={<ManagerDashboard />} />
              <Route path="/calendar" element={<TeamCalendarPage />} />
              {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
              <Route path="*" element={<NotFound />} />
            </Routes>
          </AppShell>
        </BrowserRouter>
      </TooltipProvider>
    </QueryClientProvider>
  );
};

export default App;

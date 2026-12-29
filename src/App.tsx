import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { AppShell, type NavItem } from "@/components/layout/AppShell";
import { DemoBadge } from "@/components/DemoBadge";
import { UserSwitcher } from "@/components/UserSwitcher";
import { Home } from "@/lib/icons";
import Index from "./pages/Index";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const nav: NavItem[] = [{ label: "Home", href: "/", icon: Home }];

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

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <AppShell
          layout="sidebar"
          appName="LeaveFlow"
          logo={<LeaveFlowLogo />}
          nav={nav}
          footer={<UserSwitcher />}
          topBar={<DemoBadge />}
        >
          <Routes>
            <Route path="/" element={<Index />} />
            {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
            <Route path="*" element={<NotFound />} />
          </Routes>
        </AppShell>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;

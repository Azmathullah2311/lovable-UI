import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { AuthProvider } from "@/contexts/AuthContext";
import { ProtectedRoute } from "@/components/Auth/ProtectedRoute";
import Auth from "./pages/Auth";
import Index from "./pages/Index";
import AppEconomics from "./pages/AppEconomics";
import AppEfficiency from "./pages/AppEfficiency";
import ROI from "./pages/ROI";
import Advisors from "./pages/Advisors";
import RightsizingAdvisor from "./pages/RightsizingAdvisor";
import CodeOptimizationAdvisor from "./pages/CodeOptimizationAdvisor";
import CostOptimizationAdvisor from "./pages/CostOptimizationAdvisor";
import PerformanceAdvisor from "./pages/PerformanceAdvisor";
import SpendExplorer from "./pages/SpendExplorer";
import UtilizationExplorer from "./pages/UtilizationExplorer";
import CommitmentCoverage from "./pages/CommitmentCoverage";
import StorageDataMovement from "./pages/StorageDataMovement";
import Forecast from "./pages/Forecast";
import WhatIfSimulator from "./pages/WhatIfSimulator";
import SavingsPipeline from "./pages/SavingsPipeline";
import BenefitRealization from "./pages/BenefitRealization";
import AutoTagging from "./pages/AutoTagging";
import NotFound from "./pages/NotFound";
import { MainLayout } from "@/components/Layout/MainLayout";
import CostManagement from "./pages/CostManagement";
import GraphFinOps from "./pages/GraphFinOps";

const queryClient = new QueryClient();

// Coming Soon placeholder component
const ComingSoon = ({ title }: { title: string }) => (
  <MainLayout>
    <div className="flex items-center justify-center min-h-[60vh]">
      <div className="text-center">
        <h1 className="text-4xl font-bold mb-4">{title}</h1>
        <p className="text-muted-foreground mb-8">Coming soon! This feature is under development.</p>
        <a href="/" className="text-primary hover:underline">← Back to Dashboard</a>
      </div>
    </div>
  </MainLayout>
);

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <AuthProvider>
        <BrowserRouter>
          <Routes>
            <Route path="/auth" element={<Auth />} />
            <Route path="/" element={<ProtectedRoute><Index /></ProtectedRoute>} />
            <Route path="/app-economics" element={<ProtectedRoute><AppEconomics /></ProtectedRoute>} />
            <Route path="/app-efficiency" element={<ProtectedRoute><AppEfficiency /></ProtectedRoute>} />
            <Route path="/roi" element={<ProtectedRoute><ROI /></ProtectedRoute>} />
            <Route path="/cost-management" element={<ProtectedRoute><CostManagement /></ProtectedRoute>} />
            <Route path="/graph-finops" element={<ProtectedRoute><GraphFinOps /></ProtectedRoute>} />
            <Route path="/rightsizing" element={<ProtectedRoute><RightsizingAdvisor /></ProtectedRoute>} />
            <Route path="/code-optimization" element={<ProtectedRoute><CodeOptimizationAdvisor /></ProtectedRoute>} />
            <Route path="/cost-optimization" element={<ProtectedRoute><CostOptimizationAdvisor /></ProtectedRoute>} />
            <Route path="/performance" element={<ProtectedRoute><PerformanceAdvisor /></ProtectedRoute>} />
            
            {/* Placeholder routes for other sections */}
            <Route path="/spend" element={<ProtectedRoute><SpendExplorer /></ProtectedRoute>} />
            <Route path="/utilization" element={<ProtectedRoute><UtilizationExplorer /></ProtectedRoute>} />
            <Route path="/commitments" element={<ProtectedRoute><CommitmentCoverage /></ProtectedRoute>} />
            <Route path="/storage" element={<ProtectedRoute><StorageDataMovement /></ProtectedRoute>} />
            <Route path="/forecast" element={<ProtectedRoute><Forecast /></ProtectedRoute>} />
            <Route path="/auto-tagging" element={<ProtectedRoute><AutoTagging /></ProtectedRoute>} />
            <Route path="/egress" element={<ProtectedRoute><ComingSoon title="Egress/Cross-AZ" /></ProtectedRoute>} />
            <Route path="/observability" element={<ProtectedRoute><ComingSoon title="Observability Cost" /></ProtectedRoute>} />
            <Route path="/ha-dr" element={<ProtectedRoute><ComingSoon title="HA/DR Premium" /></ProtectedRoute>} />
            <Route path="/query-plans" element={<ProtectedRoute><ComingSoon title="Query Plans" /></ProtectedRoute>} />
            <Route path="/tag-debt" element={<ProtectedRoute><ComingSoon title="Tag Debt" /></ProtectedRoute>} />
            <Route path="/auto-shutdown" element={<ProtectedRoute><ComingSoon title="Auto-shutdown" /></ProtectedRoute>} />
            <Route path="/one-click-rightsizing" element={<ProtectedRoute><ComingSoon title="One-click Rightsizing" /></ProtectedRoute>} />
            <Route path="/policy-simulation" element={<ProtectedRoute><ComingSoon title="Policy Simulation" /></ProtectedRoute>} />
            <Route path="/agent-prs" element={<ProtectedRoute><ComingSoon title="Agent PRs" /></ProtectedRoute>} />
            <Route path="/what-if" element={<ProtectedRoute><WhatIfSimulator /></ProtectedRoute>} />
            <Route path="/savings-pipeline" element={<ProtectedRoute><SavingsPipeline /></ProtectedRoute>} />
            <Route path="/benefit-realization" element={<ProtectedRoute><BenefitRealization /></ProtectedRoute>} />
            <Route path="/settings" element={<ProtectedRoute><ComingSoon title="Settings" /></ProtectedRoute>} />
            
            <Route path="*" element={<ProtectedRoute><NotFound /></ProtectedRoute>} />
          </Routes>
        </BrowserRouter>
      </AuthProvider>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;

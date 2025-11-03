import { useState } from "react";
import { KPICard } from "./KPICard";
import { HeroSection } from "./HeroSection";
import { AssistantPanel } from "./AssistantPanel";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { OptimizationAgents } from "@/components/Optimization/OptimizationAgents";
import { AnalysisAgents } from "@/components/Analysis/AnalysisAgents";
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart";
import { AreaChart, Area, BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid, ResponsiveContainer } from "recharts";
import { TrendingUp, TrendingDown, DollarSign, Target, Eye, Calculator, AlertTriangle, Shield, Brain, MessageCircle } from "lucide-react";

// KPI Data for Cost Management Dashboard
const kpiData = {
  totalSpend: "$2.4M",
  costPerCustomer: "$18.50",
  resourceUtilization: 67,
  forecastAccuracy: 89,
  totalSavings: "$320K",
  anomaliesDetected: 12,
  discountCoverage: 58,
  complianceScore: 94
};

const costVisibilityData = [
  { name: "Project A", value: 35, color: "#3498DB" },
  { name: "Project B", value: 28, color: "#E74C3C" },
  { name: "Project C", value: 22, color: "#F39C12" },
  { name: "Other Projects", value: 15, color: "#95A5A6" }
];

const unitEconomicsData = [
  { name: "Cost per Customer", value: 65, color: "#27AE60" },
  { name: "Target Efficiency", value: 35, color: "#E74C3C" }
];

const resourceUtilizationData = [
  { name: "Utilized", value: 67, color: "#2ECC71" },
  { name: "Underutilized", value: 23, color: "#F39C12" },
  { name: "Idle", value: 10, color: "#E74C3C" }
];

const forecastAccuracyData = [
  { name: "Accurate", value: 89, color: "#3498DB" },
  { name: "Variance", value: 11, color: "#E67E22" }
];

const savingsData = [
  { name: "Rightsizing", value: 45, color: "#9B59B6" },
  { name: "Reserved Instances", value: 30, color: "#2ECC71" },
  { name: "Spot Instances", value: 25, color: "#F39C12" }
];

const discountCoverageData = [
  { name: "Covered", value: 58, color: "#3498DB" },
  { name: "On-Demand", value: 42, color: "#E74C3C" }
];

// Chart data
const costTrendData = [
  { month: "Jan", actual: 2100, forecast: 2000, target: 1900 },
  { month: "Feb", actual: 2150, forecast: 2100, target: 1900 },
  { month: "Mar", actual: 2300, forecast: 2200, target: 1900 },
  { month: "Apr", actual: 2400, forecast: 2350, target: 1900 },
  { month: "May", actual: 2400, forecast: 2400, target: 1900 },
  { month: "Jun", actual: 2400, forecast: 2450, target: 1900 }
];

const utilizationTrendData = [
  { week: "W1", utilization: 62, target: 75 },
  { week: "W2", utilization: 65, target: 75 },
  { week: "W3", utilization: 68, target: 75 },
  { week: "W4", utilization: 67, target: 75 }
];

const savingsTrendData = [
  { period: "Q1", savings: 280, target: 300 },
  { period: "Q2", savings: 320, target: 350 },
  { period: "Q3", savings: 310, target: 380 },
  { period: "Q4", savings: 0, target: 400 }
];

const chartConfig = {
  actual: {
    label: "Actual Spend",
    color: "hsl(262, 83%, 58%)",
  },
  forecast: {
    label: "Forecast",
    color: "hsl(217, 91%, 60%)",
  },
  target: {
    label: "Target",
    color: "hsl(142, 71%, 45%)",
  },
  utilization: {
    label: "Utilization",
    color: "hsl(291, 64%, 42%)",
  },
  savings: {
    label: "Savings",
    color: "hsl(142, 71%, 45%)",
  }
};

export const CostManagementDashboard = () => {
  const [selectedOptimization, setSelectedOptimization] = useState<{
    type: string;
    count: number;
    savings: string;
  } | null>(null);
  const [showAnalysisAgents, setShowAnalysisAgents] = useState(false);
  const [showAssistant, setShowAssistant] = useState(false);

  return (
    <div className="space-y-6">
      {/* Hero Section */}
      <HeroSection userName="Cost Manager" />

      {/* AI Analysis Control Panel */}
      <Card className="bg-gradient-to-r from-blue-50 to-cyan-50 border-blue-200">
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="flex items-center gap-2">
                <Brain className="h-5 w-5 text-blue-600" />
                Cost Intelligence Engine
              </CardTitle>
              <p className="text-sm text-muted-foreground mt-1">
                Advanced cost analysis and optimization recommendations powered by AI
              </p>
            </div>
            <div className="flex items-center gap-2">
              <Button 
                onClick={() => setShowAnalysisAgents(true)}
                className="bg-blue-600 hover:bg-blue-700"
              >
                <Brain className="h-4 w-4 mr-2" />
                Start Analysis
              </Button>
              <Button 
                variant="outline"
                onClick={() => setShowAssistant(true)}
                className="gap-2"
              >
                <MessageCircle className="h-4 w-4" />
                Open Assistant
              </Button>
            </div>
          </div>
        </CardHeader>
      </Card>

      <div className="flex h-screen relative">
        {/* Main Dashboard Content */}
        <div className={`flex-1 space-y-6 transition-all duration-500 ease-in-out ${showAssistant ? 'mr-[480px]' : 'mr-0'}`}>
          {/* Cost Management Charts Row 1 */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Cost Trend Chart */}
            <Card className="h-[320px] bg-gradient-to-br from-blue-50 via-white to-cyan-50 border-blue-200 shadow-lg hover:shadow-xl transition-all duration-300 animate-fade-in">
              <CardHeader className="pb-3">
                <CardTitle className="flex items-center gap-2 text-base text-blue-700">
                  <DollarSign className="h-5 w-5 text-blue-600" />
                  Cost Visibility & Allocation
                </CardTitle>
                <div className="text-sm text-blue-600/70">
                  Forecast Accuracy: 89% | Variance: ±$50K
                </div>
              </CardHeader>
              <CardContent className="pt-0">
                <ChartContainer config={chartConfig} className="h-[220px] w-full">
                  <AreaChart data={costTrendData}>
                    <defs>
                      <linearGradient id="actualGradient" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="hsl(262, 83%, 58%)" stopOpacity={0.8}/>
                        <stop offset="95%" stopColor="hsl(262, 83%, 58%)" stopOpacity={0.1}/>
                      </linearGradient>
                      <linearGradient id="forecastGradient" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="hsl(217, 91%, 60%)" stopOpacity={0.8}/>
                        <stop offset="95%" stopColor="hsl(217, 91%, 60%)" stopOpacity={0.1}/>
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="hsl(217, 91%, 60%)" strokeOpacity={0.2} />
                    <XAxis 
                      dataKey="month" 
                      tick={{ fontSize: 12, fill: "hsl(217, 91%, 40%)" }}
                      tickLine={{ stroke: "hsl(217, 91%, 60%)" }}
                    />
                    <YAxis 
                      tick={{ fontSize: 12, fill: "hsl(217, 91%, 40%)" }}
                      tickLine={{ stroke: "hsl(217, 91%, 60%)" }}
                    />
                    <ChartTooltip 
                      content={<ChartTooltipContent className="bg-white/95 backdrop-blur-sm border-blue-200" />} 
                    />
                    <Area
                      type="monotone"
                      dataKey="actual"
                      stroke="hsl(262, 83%, 58%)"
                      strokeWidth={3}
                      fill="url(#actualGradient)"
                    />
                    <Area
                      type="monotone"
                      dataKey="forecast"
                      stroke="hsl(217, 91%, 60%)"
                      strokeWidth={2}
                      strokeDasharray="8 4"
                      fill="url(#forecastGradient)"
                    />
                    <Line
                      type="monotone"
                      dataKey="target"
                      stroke="hsl(142, 71%, 45%)"
                      strokeWidth={2}
                      strokeDasharray="4 4"
                    />
                  </AreaChart>
                </ChartContainer>
              </CardContent>
            </Card>

            {/* Resource Utilization Progress */}
            <Card className="h-[320px] bg-gradient-to-br from-green-50 via-white to-emerald-50 border-green-200 shadow-lg hover:shadow-xl transition-all duration-300 animate-fade-in">
              <CardHeader className="pb-3">
                <CardTitle className="flex items-center gap-2 text-base text-green-700">
                  <Target className="h-5 w-5 text-green-600" />
                  Resource Utilization
                </CardTitle>
                <div className="text-sm text-green-600/70">
                  Current: 67% | Target: 75% | Waste: 33%
                </div>
              </CardHeader>
              <CardContent className="pt-0">
                <ChartContainer config={chartConfig} className="h-[220px] w-full">
                  <LineChart data={utilizationTrendData}>
                    <defs>
                      <linearGradient id="utilizationGlow" x1="0" y1="0" x2="1" y2="0">
                        <stop offset="0%" stopColor="hsl(291, 64%, 42%)" />
                        <stop offset="50%" stopColor="hsl(291, 84%, 62%)" />
                        <stop offset="100%" stopColor="hsl(291, 64%, 42%)" />
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="hsl(142, 71%, 45%)" strokeOpacity={0.2} />
                    <XAxis 
                      dataKey="week" 
                      tick={{ fontSize: 12, fill: "hsl(142, 71%, 35%)" }}
                      tickLine={{ stroke: "hsl(142, 71%, 45%)" }}
                    />
                    <YAxis 
                      domain={[50, 80]} 
                      tick={{ fontSize: 12, fill: "hsl(142, 71%, 35%)" }}
                      tickLine={{ stroke: "hsl(142, 71%, 45%)" }}
                    />
                    <ChartTooltip 
                      content={<ChartTooltipContent className="bg-white/95 backdrop-blur-sm border-green-200" />} 
                    />
                    <Line
                      type="monotone"
                      dataKey="utilization"
                      stroke="url(#utilizationGlow)"
                      strokeWidth={4}
                      dot={{ r: 6, fill: "hsl(291, 64%, 42%)", strokeWidth: 2, stroke: "white" }}
                      activeDot={{ r: 8, stroke: "hsl(291, 64%, 42%)", strokeWidth: 3, fill: "white" }}
                    />
                    <Line
                      type="monotone"
                      dataKey="target"
                      stroke="hsl(142, 71%, 45%)"
                      strokeDasharray="8 4"
                      strokeWidth={3}
                      dot={false}
                    />
                  </LineChart>
                </ChartContainer>
              </CardContent>
            </Card>

            {/* Cost Optimization Savings */}
            <Card className="h-[320px] bg-gradient-to-br from-purple-50 via-white to-violet-50 border-purple-200 shadow-lg hover:shadow-xl transition-all duration-300 animate-fade-in">
              <CardHeader className="pb-3">
                <CardTitle className="flex items-center gap-2 text-base text-purple-700">
                  <TrendingUp className="h-5 w-5 text-purple-600" />
                  Cost Optimization Savings
                </CardTitle>
                <div className="text-sm text-purple-600/70">
                  YTD Savings: $320K | Target: $400K
                </div>
              </CardHeader>
              <CardContent className="pt-0">
                <ChartContainer config={chartConfig} className="h-[220px] w-full">
                  <BarChart data={savingsTrendData}>
                    <defs>
                      <linearGradient id="savingsGradient" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="hsl(142, 71%, 55%)" stopOpacity={0.9}/>
                        <stop offset="95%" stopColor="hsl(142, 71%, 35%)" stopOpacity={0.7}/>
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="hsl(142, 71%, 45%)" strokeOpacity={0.2} />
                    <XAxis 
                      dataKey="period" 
                      tick={{ fontSize: 12, fill: "hsl(142, 71%, 35%)" }}
                      tickLine={{ stroke: "hsl(142, 71%, 45%)" }}
                    />
                    <YAxis 
                      tick={{ fontSize: 12, fill: "hsl(142, 71%, 35%)" }}
                      tickLine={{ stroke: "hsl(142, 71%, 45%)" }}
                    />
                    <ChartTooltip 
                      content={<ChartTooltipContent className="bg-white/95 backdrop-blur-sm border-purple-200" />} 
                    />
                    <Bar
                      dataKey="savings"
                      fill="url(#savingsGradient)"
                      radius={[6, 6, 0, 0]}
                    />
                    <Bar
                      dataKey="target"
                      fill="hsl(262, 83%, 58%)"
                      radius={[6, 6, 0, 0]}
                      opacity={0.3}
                    />
                  </BarChart>
                </ChartContainer>
              </CardContent>
            </Card>
          </div>

          {/* Cost Management KPIs Row 2 */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 items-stretch">
            <div className="h-full min-h-[220px] flex items-center justify-center">
              <KPICard
                title="Cost Visibility & Allocation"
                value="Project-based"
                type="donut"
                data={costVisibilityData}
                trend="up"
              />
            </div>
            <div className="h-full min-h-[220px] flex items-center justify-center">
              <KPICard
                title="Unit Economics"
                value={kpiData.costPerCustomer}
                percentage={kpiData.resourceUtilization}
                type="gauge"
                trend="stable"
              />
            </div>
            <div className="h-full min-h-[220px] flex items-center justify-center">
              <KPICard
                title="Resource Utilization"
                value={`${kpiData.resourceUtilization}%`}
                type="donut"
                data={resourceUtilizationData}
                trend="up"
              />
            </div>
            <div className="h-full min-h-[220px] flex items-center justify-center">
              <KPICard
                title="Forecast Accuracy"
                value={`${kpiData.forecastAccuracy}%`}
                type="donut"
                data={forecastAccuracyData}
                trend="up"
              />
            </div>
          </div>

          {/* Additional KPIs Row 3 */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 items-stretch">
            <div className="h-full min-h-[220px] flex items-center justify-center">
              <KPICard
                title="Cost Optimization"
                value={kpiData.totalSavings}
                type="donut"
                data={savingsData}
                trend="up"
              />
            </div>
            <div className="h-full min-h-[220px] flex items-center justify-center">
              <KPICard
                title="Anomaly Detection"
                value={`${kpiData.anomaliesDetected}`}
                trend="down"
              >
                <div className="text-xs text-muted-foreground">
                  <div className="flex items-center gap-2 mb-1">
                    <AlertTriangle className="h-3 w-3 text-orange-500" />
                    <span>12 anomalies detected</span>
                  </div>
                  <div>Average response: 4.2 hours</div>
                </div>
              </KPICard>
            </div>
            <div className="h-full min-h-[220px] flex items-center justify-center">
              <KPICard
                title="Discount Coverage"
                value={`${kpiData.discountCoverage}%`}
                type="donut"
                data={discountCoverageData}
                trend="up"
              />
            </div>
            <div className="h-full min-h-[220px] flex items-center justify-center">
              <KPICard
                title="Governance & Compliance"
                value={`${kpiData.complianceScore}%`}
                trend="up"
              >
                <div className="text-xs text-muted-foreground">
                  <div className="flex items-center gap-2 mb-1">
                    <Shield className="h-3 w-3 text-green-500" />
                    <span>Budget policies: 94% adherent</span>
                  </div>
                  <div>Tag compliance: 87%</div>
                </div>
              </KPICard>
            </div>
          </div>
        </div>

        {/* Assistant Panel */}
        {showAssistant && (
          <div className="fixed right-0 top-0 h-full w-[480px] z-50 animate-slide-in-right">
            <AssistantPanel onToggle={() => setShowAssistant(false)} dashboardType="cost-management" />
          </div>
        )}

        {/* Chat Button */}
        {!showAssistant && (
          <Button
            onClick={() => setShowAssistant(true)}
            className="fixed bottom-6 right-6 h-14 w-14 rounded-full shadow-lg bg-primary hover:bg-primary/90 z-[1000]"
          >
            <MessageCircle className="h-6 w-6" />
          </Button>
        )}
      </div>

      {/* Analysis Agents Modal */}
      {showAnalysisAgents && (
        <AnalysisAgents onClose={() => setShowAnalysisAgents(false)} />
      )}
    </div>
  );
};
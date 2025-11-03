import { useState } from "react";
import { KPICard } from "./KPICard";
import { HeroSection } from "./HeroSection";
import { AssistantPanel } from "./AssistantPanel";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ResizablePanelGroup, ResizablePanel, ResizableHandle } from "@/components/ui/resizable";
import { OptimizationAgents } from "@/components/Optimization/OptimizationAgents";
import { AnalysisAgents } from "@/components/Analysis/AnalysisAgents";
import { ChartContainer, ChartTooltip, ChartTooltipContent, ChartLegend, ChartLegendContent } from "@/components/ui/chart";
import { AreaChart, Area, BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid, ResponsiveContainer, RadialBarChart, RadialBar, PieChart, Pie, Cell } from "recharts";
import { TrendingUp, TrendingDown, DollarSign, Server, Database, Zap, AlertTriangle, Cpu, HardDrive, Brain, MessageCircle } from "lucide-react";

// KPI Data for Chaithanya Dashboard
const kpiData = {
  totalSpend: "$2.4M",
  budgetAllocated: "$2.2M", 
  budgetSpentPercent: 109,
  unjustifiedCostPercent: 23,
  idleOverUnderPercent: 18,
  reservedInstanceSavingsPercent: 35,
  topNSpendPercent: 68,
  tagAccuracyPercent: 76,
  monthlyGrowth: 12,
  forecastedSpend: "$2.7M",
  potentialSavings: "$420K"
};

const spendVsBudgetData = [
  { name: "Budget Used", value: 109, color: "#E74C3C" },
  { name: "Remaining Budget", value: -9, color: "#95A5A6" }
];

const unjustifiedCostData = [
  { name: "Justified Spend", value: 77, color: "#27AE60" },
  { name: "Unjustified Spend", value: 23, color: "#E74C3C" }
];

const idleResourcesData = [
  { name: "Utilized", value: 82, color: "#27AE60" },
  { name: "Idle/Under-utilized", value: 18, color: "#F39C12" }
];

const riSavingsData = [
  { name: "RI Covered", value: 35, color: "#3498DB" },
  { name: "On-Demand", value: 65, color: "#E74C3C" }
];

const topNSpendData = [
  { name: "Top 5 Services", value: 68, color: "#9B59B6" },
  { name: "Other Services", value: 32, color: "#BDC3C7" }
];

const tagAccuracyData = [
  { name: "Properly Tagged", value: 76, color: "#2ECC71" },
  { name: "Untagged/Incorrect", value: 24, color: "#E67E22" }
];

const topAwsServices = [
  { name: "EC2", value: 32, color: "#E74C3C" },
  { name: "RDS", value: 18, color: "#3498DB" },
  { name: "S3", value: 15, color: "#F39C12" },
  { name: "Lambda", value: 12, color: "#9B59B6" },
  { name: "EKS", value: 10, color: "#2ECC71" }
];

const aiMlWorkloads = [
  { name: "GPU Training", value: 45, color: "#FF9FF3" },
  { name: "Inference", value: 30, color: "#54A0FF" },
  { name: "Data Processing", value: 25, color: "#5F27CD" }
];

const idleResources = [
  { type: "Unused EC2 Instances", count: 23, monthlyCost: "$12,400", potentialSavings: "$11,700" },
  { type: "Oversized RDS", count: 8, monthlyCost: "$8,200", potentialSavings: "$4,900" },
  { type: "Unused EBS Volumes", count: 156, monthlyCost: "$3,400", potentialSavings: "$3,200" },
  { type: "Idle Load Balancers", count: 12, monthlyCost: "$2,100", potentialSavings: "$1,900" }
];

const costDrivers = [
  { service: "EC2 - Production Cluster", spend: "$284K", percentage: 32, trend: "up" },
  { service: "RDS - Analytics DB", spend: "$162K", percentage: 18, trend: "up" },
  { service: "S3 - Data Lake", spend: "$135K", percentage: 15, trend: "stable" },
  { service: "Lambda - Microservices", spend: "$108K", percentage: 12, trend: "down" },
  { service: "EKS - Container Platform", spend: "$90K", percentage: 10, trend: "up" }
];

// Dynamic chart data
const spendTrendData = [
  { month: "Jan", budget: 1800, actual: 2100, savings: -300 },
  { month: "Feb", budget: 1800, actual: 2150, savings: -350 },
  { month: "Mar", budget: 1800, actual: 2300, savings: -500 },
  { month: "Apr", budget: 1800, actual: 2400, savings: -600 },
  { month: "May", budget: 1800, actual: 2400, savings: -600 },
  { month: "Jun", budget: 1800, actual: 2400, savings: -600 }
];

const tagAccuracyTrendData = [
  { week: "W1", accuracy: 65, target: 80 },
  { week: "W2", accuracy: 68, target: 80 },
  { week: "W3", accuracy: 72, target: 80 },
  { week: "W4", accuracy: 76, target: 80 },
  { week: "W5", accuracy: 76, target: 80 }
];

const forecastData = [
  { period: "Current", spend: 2400, forecast: 2400, potential: 420 },
  { period: "Q2", spend: 0, forecast: 2600, potential: 380 },
  { period: "Q3", spend: 0, forecast: 2700, potential: 350 },
  { period: "Q4", spend: 0, forecast: 2850, potential: 320 }
];

const chartConfig = {
  budget: {
    label: "Budget",
    color: "hsl(217, 91%, 60%)",
  },
  actual: {
    label: "Actual Spend",
    color: "hsl(262, 83%, 58%)",
  },
  savings: {
    label: "Variance",
    color: "hsl(142, 71%, 45%)",
  },
  accuracy: {
    label: "Tag Accuracy",
    color: "hsl(291, 64%, 42%)",
  },
  target: {
    label: "Target",
    color: "hsl(47, 96%, 53%)",
  },
  forecast: {
    label: "Forecast",
    color: "hsl(204, 94%, 94%)",
  },
  potential: {
    label: "Potential Savings",
    color: "hsl(142, 71%, 45%)",
  }
};
export const ExecutiveOverview = () => {
  const [selectedOptimization, setSelectedOptimization] = useState<{
    type: string;
    count: number;
    savings: string;
  } | null>(null);
  const [showAnalysisAgents, setShowAnalysisAgents] = useState(false);
  const [showAssistant, setShowAssistant] = useState(false);

  const handleOptimize = (resource: typeof idleResources[0]) => {
    setSelectedOptimization({
      type: resource.type,
      count: resource.count,
      savings: resource.potentialSavings
    });
  };

  return (
    <div className="space-y-6">
      {/* Hero Section */}
      <HeroSection userName="Chaithanya" />

      {/* AI Analysis Control Panel */}
      <Card className="bg-gradient-to-r from-violet-50 to-indigo-50 border-violet-200">
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="flex items-center gap-2">
                <Brain className="h-5 w-5 text-violet-600" />
                AI Analysis Engine
              </CardTitle>
              <p className="text-sm text-muted-foreground mt-1">
                Deploy 6 specialized AI agents to build comprehensive cost intelligence and optimization analysis
              </p>
            </div>
            <Button 
              onClick={() => setShowAnalysisAgents(true)}
              className="bg-violet-600 hover:bg-violet-700"
            >
              <Brain className="h-4 w-4 mr-2" />
              Build Analysis
            </Button>
          </div>
        </CardHeader>
      </Card>

      <div className="flex h-screen relative">
        {/* Main Dashboard Content */}
        <div className={`flex-1 space-y-6 transition-all duration-500 ease-in-out ${showAssistant ? 'mr-[480px]' : 'mr-0'}`}>
            {/* Chaithanya Dynamic Charts Row 1 */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Spend Trend Chart */}
              <Card className="h-[320px] bg-gradient-to-br from-blue-50 via-white to-purple-50 border-blue-200 shadow-lg hover:shadow-xl transition-all duration-300 animate-fade-in">
                <CardHeader className="pb-3">
                  <CardTitle className="flex items-center gap-2 text-base text-blue-700">
                    <DollarSign className="h-5 w-5 text-blue-600" />
                    Spend vs Budget Trend
                  </CardTitle>
                  <div className="text-sm text-blue-600/70">
                    Current: $2.4M | Budget: $2.2M | Over: $200K
                  </div>
                </CardHeader>
                <CardContent className="pt-0">
                  <ChartContainer config={chartConfig} className="h-[220px] w-full">
                    <AreaChart data={spendTrendData}>
                      <defs>
                        <linearGradient id="budgetGradient" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="hsl(217, 91%, 60%)" stopOpacity={0.8}/>
                          <stop offset="95%" stopColor="hsl(217, 91%, 60%)" stopOpacity={0.1}/>
                        </linearGradient>
                        <linearGradient id="actualGradient" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="hsl(262, 83%, 58%)" stopOpacity={0.8}/>
                          <stop offset="95%" stopColor="hsl(262, 83%, 58%)" stopOpacity={0.2}/>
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
                        dataKey="budget"
                        stroke="hsl(217, 91%, 60%)"
                        strokeWidth={3}
                        fill="url(#budgetGradient)"
                        animationDuration={1500}
                        animationEasing="ease-in-out"
                      />
                      <Area
                        type="monotone"
                        dataKey="actual"
                        stroke="hsl(262, 83%, 58%)"
                        strokeWidth={3}
                        fill="url(#actualGradient)"
                        animationDuration={2000}
                        animationEasing="ease-in-out"
                      />
                    </AreaChart>
                  </ChartContainer>
                </CardContent>
              </Card>

              {/* Tag Accuracy Progress */}
              <Card className="h-[320px] bg-gradient-to-br from-purple-50 via-white to-pink-50 border-purple-200 shadow-lg hover:shadow-xl transition-all duration-300 animate-fade-in">
                <CardHeader className="pb-3">
                  <CardTitle className="flex items-center gap-2 text-base text-purple-700">
                    <Zap className="h-5 w-5 text-purple-600" />
                    Tag Accuracy Progress
                  </CardTitle>
                  <div className="text-sm text-purple-600/70">
                    Current: 76% | Target: 80% | Growth: +11%
                  </div>
                </CardHeader>
                <CardContent className="pt-0">
                  <ChartContainer config={chartConfig} className="h-[220px] w-full">
                    <LineChart data={tagAccuracyTrendData}>
                      <defs>
                        <linearGradient id="accuracyGlow" x1="0" y1="0" x2="1" y2="0">
                          <stop offset="0%" stopColor="hsl(291, 64%, 42%)" />
                          <stop offset="50%" stopColor="hsl(291, 84%, 62%)" />
                          <stop offset="100%" stopColor="hsl(291, 64%, 42%)" />
                        </linearGradient>
                      </defs>
                      <CartesianGrid strokeDasharray="3 3" stroke="hsl(291, 64%, 62%)" strokeOpacity={0.2} />
                      <XAxis 
                        dataKey="week" 
                        tick={{ fontSize: 12, fill: "hsl(291, 64%, 42%)" }}
                        tickLine={{ stroke: "hsl(291, 64%, 62%)" }}
                      />
                      <YAxis 
                        domain={[60, 85]} 
                        tick={{ fontSize: 12, fill: "hsl(291, 64%, 42%)" }}
                        tickLine={{ stroke: "hsl(291, 64%, 62%)" }}
                      />
                      <ChartTooltip 
                        content={<ChartTooltipContent className="bg-white/95 backdrop-blur-sm border-purple-200" />} 
                      />
                      <Line
                        type="monotone"
                        dataKey="accuracy"
                        stroke="url(#accuracyGlow)"
                        strokeWidth={4}
                        dot={{ r: 6, fill: "hsl(291, 64%, 42%)", strokeWidth: 2, stroke: "white" }}
                        activeDot={{ r: 8, stroke: "hsl(291, 64%, 42%)", strokeWidth: 3, fill: "white" }}
                        animationDuration={2000}
                        animationEasing="ease-in-out"
                      />
                      <Line
                        type="monotone"
                        dataKey="target"
                        stroke="hsl(47, 96%, 53%)"
                        strokeDasharray="8 4"
                        strokeWidth={3}
                        dot={false}
                        animationDuration={1000}
                      />
                    </LineChart>
                  </ChartContainer>
                </CardContent>
              </Card>

              {/* Forecast & Savings */}
              <Card className="h-[320px] bg-gradient-to-br from-green-50 via-white to-emerald-50 border-green-200 shadow-lg hover:shadow-xl transition-all duration-300 animate-fade-in">
                <CardHeader className="pb-3">
                  <CardTitle className="flex items-center gap-2 text-base text-green-700">
                    <TrendingUp className="h-5 w-5 text-green-600" />
                    Forecast & Savings
                  </CardTitle>
                  <div className="text-sm text-green-600/70">
                    Q4 Forecast: $2.85M | Potential: $320K savings
                  </div>
                </CardHeader>
                <CardContent className="pt-0">
                  <ChartContainer config={chartConfig} className="h-[220px] w-full">
                    <BarChart data={forecastData}>
                      <defs>
                        <linearGradient id="forecastGradient" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="hsl(217, 91%, 70%)" stopOpacity={0.9}/>
                          <stop offset="95%" stopColor="hsl(217, 91%, 50%)" stopOpacity={0.6}/>
                        </linearGradient>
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
                        content={<ChartTooltipContent className="bg-white/95 backdrop-blur-sm border-green-200" />} 
                      />
                      <Bar
                        dataKey="forecast"
                        fill="url(#forecastGradient)"
                        radius={[6, 6, 0, 0]}
                        animationDuration={1500}
                        animationEasing="ease-out"
                      />
                      <Bar
                        dataKey="potential"
                        fill="url(#savingsGradient)"
                        radius={[6, 6, 0, 0]}
                        animationDuration={2000}
                        animationEasing="ease-out"
                      />
                    </BarChart>
                  </ChartContainer>
                </CardContent>
              </Card>
            </div>

            {/* Chaithanya KPIs Row 2 */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 items-stretch">
              <div className="h-full min-h-[220px] flex items-center justify-center">
                <KPICard
                  title="Idle/Under-utilized"
                  value={`${kpiData.idleOverUnderPercent}%`}
                  type="donut"
                  data={idleResourcesData}
                  trend="down"
                />
              </div>
              <div className="h-full min-h-[220px] flex items-center justify-center">
                <KPICard
                  title="RI Savings Coverage"
                  value={`${kpiData.reservedInstanceSavingsPercent}%`}
                  type="donut"
                  data={riSavingsData}
                  trend="up"
                />
              </div>
              <div className="h-full min-h-[220px] flex items-center justify-center">
                <KPICard
                  title="Top-N Spend Concentration"
                  value={`${kpiData.topNSpendPercent}%`}
                  type="donut"
                  data={topNSpendData}
                  trend="stable"
                />
              </div>
            </div>

            {/* Top AWS Services */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Server className="h-5 w-5" />
                    Top 5 AWS Services
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <KPICard title="Service Usage Distribution" type="donut" data={topAwsServices} />
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Cpu className="h-5 w-5" />
                    AI/ML Workload Costs
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <KPICard title="AI/ML Cost Breakdown" type="donut" data={aiMlWorkloads} />
                  <div className="mt-4 p-3 bg-muted rounded-lg">
                    <p className="text-sm font-medium">Total AI/ML Spend: $420K (18% of total)</p>
                    <p className="text-xs text-muted-foreground">GPU utilization: 73% - Consider rightsizing</p>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Cost Drivers List */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Database className="h-5 w-5" />
                  Top Cost Drivers
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {costDrivers.map((driver, index) => (
                    <div key={index} className="flex items-center justify-between p-3 border rounded-lg">
                      <div className="flex-1">
                        <div className="font-medium">{driver.service}</div>
                        <div className="text-sm text-muted-foreground">{driver.percentage}% of total spend</div>
                      </div>
                      <div className="text-right">
                        <div className="font-bold">{driver.spend}</div>
                        <div className="flex items-center gap-1">
                          {driver.trend === "up" && <TrendingUp className="h-3 w-3 text-red-500" />}
                          {driver.trend === "down" && <TrendingDown className="h-3 w-3 text-green-500" />}
                          {driver.trend === "stable" && <div className="h-3 w-3 rounded-full bg-yellow-500" />}
                          <span className="text-xs capitalize">{driver.trend}</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Idle Resources */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <AlertTriangle className="h-5 w-5 text-orange-500" />
                  Idle & Underutilized Resources
                </CardTitle>
                <div className="text-sm text-muted-foreground">
                  Total potential monthly savings: <span className="font-bold text-green-600">$21,700</span>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {idleResources.map((resource, index) => (
                    <div key={index} className="flex items-center justify-between p-3 border rounded-lg">
                      <div className="flex-1">
                        <div className="font-medium">{resource.type}</div>
                        <div className="text-sm text-muted-foreground">{resource.count} resources</div>
                      </div>
                      <div className="text-right">
                        <div className="text-sm">Current: {resource.monthlyCost}</div>
                        <div className="font-bold text-green-600">Save: {resource.potentialSavings}</div>
                      </div>
                      <Button 
                        size="sm" 
                        className="ml-4"
                        onClick={() => handleOptimize(resource)}
                      >
                        Optimize
                      </Button>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
        </div>

        {/* Assistant Panel - Fixed position on right */}
        <div className={`fixed top-0 right-0 h-full w-96 bg-gradient-to-br from-slate-800 to-slate-900 border-l border-slate-700 transform transition-transform duration-300 z-40 ${
          showAssistant ? 'translate-x-0' : 'translate-x-full'
        }`}>
          <div className="p-6 h-full">
            <AssistantPanel onToggle={() => setShowAssistant(false)} />
          </div>
        </div>

        {/* Chat Toggle Button - Fixed position when chat is hidden */}
        {!showAssistant && (
          <Button
            onClick={() => setShowAssistant(true)}
            className="fixed top-1/2 right-0 transform -translate-y-1/2 z-50 rounded-l-xl rounded-r-none px-4 py-8"
            size="sm"
          >
            <div className="text-2xl font-bold">
              &gt;
            </div>
          </Button>
        )}
      </div>

      {/* Optimization Agents Modal */}
      {selectedOptimization && (
        <OptimizationAgents
          resourceType={selectedOptimization.type}
          resourceCount={selectedOptimization.count}
          potentialSavings={selectedOptimization.savings}
          onClose={() => setSelectedOptimization(null)}
        />
      )}

      {/* Analysis Agents Modal */}
      {showAnalysisAgents && (
        <AnalysisAgents
          onClose={() => setShowAnalysisAgents(false)}
        />
      )}
    </div>
  );
};
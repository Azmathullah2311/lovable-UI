import { MainLayout } from "@/components/Layout/MainLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Slider } from "@/components/ui/slider";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Calculator, TrendingUp, Activity, Zap, Play, RotateCcw } from "lucide-react";
import { useState } from "react";
import { useToast } from "@/hooks/use-toast";
import { ResponsiveContainer, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, AreaChart, Area } from "recharts";

const WhatIfSimulator = () => {
  const { toast } = useToast();
  const [trafficGrowth, setTrafficGrowth] = useState([20]);
  const [aiWorkloads, setAiWorkloads] = useState([15]);
  const [commitmentIncrease, setCommitmentIncrease] = useState([30]);
  const [selectedScenario, setSelectedScenario] = useState("current");

  const baselineData = [
    { month: "Jan", current: 45000, optimistic: 45000, conservative: 45000 },
    { month: "Feb", current: 47000, optimistic: 47000, conservative: 47000 },
    { month: "Mar", current: 49000, optimistic: 49000, conservative: 49000 },
    { month: "Apr", current: 52000, optimistic: 52000, conservative: 52000 },
    { month: "May", current: 54000, optimistic: 54000, conservative: 54000 },
    { month: "Jun", current: 56000, optimistic: 56000, conservative: 56000 },
  ];

  const scenarios = [
    {
      name: "Current Baseline",
      value: "current",
      description: "Continue with existing infrastructure and usage patterns"
    },
    {
      name: "Growth Scenario",
      value: "growth", 
      description: "Account for traffic growth and new AI/ML workloads"
    },
    {
      name: "Optimized Scenario",
      value: "optimized",
      description: "Apply all cost optimization recommendations"
    },
    {
      name: "Conservative Scenario", 
      value: "conservative",
      description: "Minimal changes with low-risk optimizations only"
    }
  ];

  const simulationResults = {
    current: {
      monthlyCost: 56000,
      annualCost: 672000,
      trend: "stable",
      efficiency: 68
    },
    growth: {
      monthlyCost: 72800,
      annualCost: 873600,
      trend: "increasing",
      efficiency: 65
    },
    optimized: {
      monthlyCost: 39200,
      annualCost: 470400,
      trend: "decreasing", 
      efficiency: 88
    },
    conservative: {
      monthlyCost: 50400,
      annualCost: 604800,
      trend: "stable",
      efficiency: 75
    }
  };

  const currentResult = simulationResults[selectedScenario as keyof typeof simulationResults];

  const handleRunSimulation = () => {
    toast({
      title: "Running What-If Simulation",
      description: `Analyzing ${selectedScenario} scenario with ${trafficGrowth[0]}% traffic growth`,
    });
  };

  const handleResetParameters = () => {
    setTrafficGrowth([20]);
    setAiWorkloads([15]);
    setCommitmentIncrease([30]);
    setSelectedScenario("current");
    toast({
      title: "Parameters Reset",
      description: "All simulation parameters have been reset to defaults",
    });
  };

  const handleSaveScenario = () => {
    toast({
      title: "Scenario Saved",
      description: `${selectedScenario} scenario saved to planning pipeline`,
    });
  };

  return (
    <MainLayout>
      <div className="space-y-6">
        <div className="mb-6">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
              <Calculator className="w-5 h-5 text-primary" />
            </div>
            <h1 className="text-3xl font-bold">What-If Simulator</h1>
          </div>
          <p className="text-muted-foreground">Model different scenarios to predict cost and performance impacts</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Simulation Controls */}
          <Card className="lg:col-span-1">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Activity className="w-5 h-5" />
                Simulation Parameters
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div>
                <Label htmlFor="scenario">Scenario Type</Label>
                <Select value={selectedScenario} onValueChange={setSelectedScenario}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {scenarios.map((scenario) => (
                      <SelectItem key={scenario.value} value={scenario.value}>
                        {scenario.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                <p className="text-xs text-muted-foreground mt-1">
                  {scenarios.find(s => s.value === selectedScenario)?.description}
                </p>
              </div>

              <div>
                <Label>Traffic Growth: {trafficGrowth[0]}%</Label>
                <Slider
                  value={trafficGrowth}
                  onValueChange={setTrafficGrowth}
                  max={100}
                  min={-20}
                  step={5}
                  className="mt-2"
                />
                <div className="flex justify-between text-xs text-muted-foreground mt-1">
                  <span>-20%</span>
                  <span>+100%</span>
                </div>
              </div>

              <div>
                <Label>AI/ML Workload Increase: {aiWorkloads[0]}%</Label>
                <Slider
                  value={aiWorkloads}
                  onValueChange={setAiWorkloads}
                  max={200}
                  min={0}
                  step={5}
                  className="mt-2"
                />
                <div className="flex justify-between text-xs text-muted-foreground mt-1">
                  <span>0%</span>
                  <span>+200%</span>
                </div>
              </div>

              <div>
                <Label>Commitment Coverage: {commitmentIncrease[0]}%</Label>
                <Slider
                  value={commitmentIncrease}
                  onValueChange={setCommitmentIncrease}
                  max={80}
                  min={0}
                  step={5}
                  className="mt-2"
                />
                <div className="flex justify-between text-xs text-muted-foreground mt-1">
                  <span>0%</span>
                  <span>80%</span>
                </div>
              </div>

              <div className="space-y-2">
                <Button onClick={handleRunSimulation} className="w-full">
                  <Play className="w-4 h-4 mr-2" />
                  Run Simulation
                </Button>
                <Button onClick={handleResetParameters} variant="outline" className="w-full">
                  <RotateCcw className="w-4 h-4 mr-2" />
                  Reset Parameters
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Results */}
          <div className="lg:col-span-2 space-y-6">
            {/* Key Metrics */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <Card>
                <CardContent className="p-4">
                  <div className="text-center">
                    <p className="text-sm text-muted-foreground">Monthly Cost</p>
                    <p className="text-2xl font-bold">${currentResult.monthlyCost.toLocaleString()}</p>
                    <Badge variant={currentResult.trend === 'decreasing' ? 'default' : currentResult.trend === 'increasing' ? 'destructive' : 'secondary'}>
                      {currentResult.trend}
                    </Badge>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-4">
                  <div className="text-center">
                    <p className="text-sm text-muted-foreground">Annual Cost</p>
                    <p className="text-2xl font-bold">${(currentResult.annualCost / 1000).toFixed(0)}K</p>
                    <Badge variant="outline">Projected</Badge>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-4">
                  <div className="text-center">
                    <p className="text-sm text-muted-foreground">Efficiency Score</p>
                    <p className="text-2xl font-bold">{currentResult.efficiency}%</p>
                    <Badge variant={currentResult.efficiency > 80 ? 'default' : currentResult.efficiency > 70 ? 'secondary' : 'destructive'}>
                      {currentResult.efficiency > 80 ? 'Excellent' : currentResult.efficiency > 70 ? 'Good' : 'Needs Work'}
                    </Badge>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-4">
                  <div className="text-center">
                    <p className="text-sm text-muted-foreground">Vs Baseline</p>
                    <p className="text-2xl font-bold">
                      {selectedScenario === 'current' ? '0%' : 
                       selectedScenario === 'growth' ? '+30%' :
                       selectedScenario === 'optimized' ? '-30%' : '-10%'}
                    </p>
                    <Badge variant="outline">Change</Badge>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Forecast Chart */}
            <Card>
              <CardHeader>
                <CardTitle>6-Month Cost Projection</CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <AreaChart data={baselineData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="month" />
                    <YAxis />
                    <Tooltip formatter={(value) => [`$${Number(value).toLocaleString()}`, 'Cost']} />
                    <Legend />
                    <Area 
                      type="monotone" 
                      dataKey={selectedScenario} 
                      stroke="hsl(var(--primary))" 
                      fill="hsl(var(--primary))" 
                      fillOpacity={0.3}
                      name={scenarios.find(s => s.value === selectedScenario)?.name}
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            {/* Actions */}
            <Card>
              <CardHeader>
                <CardTitle>Scenario Actions</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <Button onClick={handleSaveScenario} variant="outline" className="h-20 flex-col">
                    <TrendingUp className="w-5 h-5 mb-2" />
                    <span className="font-medium">Save Scenario</span>
                    <span className="text-xs text-muted-foreground">Add to planning pipeline</span>
                  </Button>
                  <Button variant="outline" className="h-20 flex-col">
                    <Zap className="w-5 h-5 mb-2" />
                    <span className="font-medium">Create Budget Alert</span>
                    <span className="text-xs text-muted-foreground">Set up monitoring</span>
                  </Button>
                  <Button variant="outline" className="h-20 flex-col">
                    <Calculator className="w-5 h-5 mb-2" />
                    <span className="font-medium">Export Analysis</span>
                    <span className="text-xs text-muted-foreground">Download detailed report</span>
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </MainLayout>
  );
};

export default WhatIfSimulator;
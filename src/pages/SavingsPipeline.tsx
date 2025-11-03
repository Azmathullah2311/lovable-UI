import { MainLayout } from "@/components/Layout/MainLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Progress } from "@/components/ui/progress";
import { PieChart, Search, Filter, Clock, DollarSign, TrendingUp, CheckCircle } from "lucide-react";
import { useState } from "react";
import { useToast } from "@/hooks/use-toast";
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend } from "recharts";

const SavingsPipeline = () => {
  const { toast } = useToast();
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedTimeframe, setSelectedTimeframe] = useState("all");

  const pipelineData = [
    { timeframe: "30 Days", planned: 25000, likely: 18000, confirmed: 12000 },
    { timeframe: "60 Days", planned: 45000, likely: 32000, confirmed: 20000 },
    { timeframe: "90 Days", planned: 78000, likely: 58000, confirmed: 35000 },
    { timeframe: "180 Days", planned: 125000, likely: 98000, confirmed: 65000 }
  ];

  const savingsOpportunities = [
    {
      id: "sp-001",
      initiative: "EC2 Reserved Instance Purchase", 
      owner: "DevOps Team",
      timeframe: "30",
      estimatedSavings: "$12,000",
      confidence: "95%",
      effort: "Low",
      status: "confirmed",
      progress: 85,
      category: "Commitments"
    },
    {
      id: "sp-002",
      initiative: "S3 Intelligent Tiering Rollout",
      owner: "Data Team",
      timeframe: "60", 
      estimatedSavings: "$8,500",
      confidence: "88%",
      effort: "Medium",
      status: "likely",
      progress: 45,
      category: "Storage"
    },
    {
      id: "sp-003",
      initiative: "Lambda Cold Start Optimization",
      owner: "Backend Team",
      timeframe: "90",
      estimatedSavings: "$15,200",
      confidence: "75%", 
      effort: "High",
      status: "planned",
      progress: 15,
      category: "Compute"
    },
    {
      id: "sp-004",
      initiative: "Database Query Optimization",
      owner: "Backend Team", 
      timeframe: "60",
      estimatedSavings: "$6,800",
      confidence: "82%",
      effort: "Medium",
      status: "likely",
      progress: 30,
      category: "Database"
    },
    {
      id: "sp-005",
      initiative: "CDN Cache Optimization",
      owner: "Frontend Team",
      timeframe: "30",
      estimatedSavings: "$4,200",
      confidence: "90%",
      effort: "Low", 
      status: "confirmed",
      progress: 70,
      category: "Network"
    }
  ];

  const filteredOpportunities = savingsOpportunities.filter(opp => 
    opp.initiative.toLowerCase().includes(searchTerm.toLowerCase()) &&
    (selectedTimeframe === "all" || opp.timeframe === selectedTimeframe)
  );

  const handleViewDetails = (id: string) => {
    toast({
      title: "Opening Initiative Details",
      description: `Viewing detailed plan for ${id}`,
    });
  };

  const handleUpdateProgress = (id: string) => {
    toast({
      title: "Updating Progress",
      description: `Progress updated for initiative ${id}`,
    });
  };

  const handlePromoteStatus = (opp: any) => {
    toast({
      title: "Status Promoted",
      description: `${opp.initiative} moved to next stage`,
    });
  };

  const totalPlannedSavings = filteredOpportunities.reduce((sum, opp) => 
    sum + parseInt(opp.estimatedSavings.replace(/[$,]/g, '')), 0
  );

  const confirmedSavings = filteredOpportunities
    .filter(opp => opp.status === 'confirmed')
    .reduce((sum, opp) => sum + parseInt(opp.estimatedSavings.replace(/[$,]/g, '')), 0);

  return (
    <MainLayout>
      <div className="space-y-6">
        <div className="mb-6">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
              <PieChart className="w-5 h-5 text-primary" />
            </div>
            <h1 className="text-3xl font-bold">Savings Pipeline</h1>
          </div>
          <p className="text-muted-foreground">Track and manage cost optimization initiatives across different timeframes</p>
        </div>

        {/* Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Total Pipeline</p>
                  <p className="text-2xl font-bold">${totalPlannedSavings.toLocaleString()}</p>
                </div>
                <PieChart className="w-8 h-8 text-primary" />
              </div>
            </CardContent>
          </Card>
          
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Confirmed Savings</p>
                  <p className="text-2xl font-bold text-green-600">${confirmedSavings.toLocaleString()}</p>
                </div>
                <CheckCircle className="w-8 h-8 text-green-600" />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Active Initiatives</p>
                  <p className="text-2xl font-bold">{filteredOpportunities.length}</p>
                </div>
                <TrendingUp className="w-8 h-8 text-blue-600" />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Confidence Rate</p>
                  <p className="text-2xl font-bold">84%</p>
                </div>
                <Badge variant="outline">Avg</Badge>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Pipeline Chart */}
        <Card>
          <CardHeader>
            <CardTitle>Savings Pipeline by Timeframe</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={pipelineData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="timeframe" />
                <YAxis />
                <Tooltip formatter={(value) => [`$${Number(value).toLocaleString()}`, 'Savings']} />
                <Legend />
                <Bar dataKey="planned" fill="hsl(var(--muted))" name="Planned" />
                <Bar dataKey="likely" fill="hsl(var(--primary))" name="Likely" />
                <Bar dataKey="confirmed" fill="hsl(var(--success))" name="Confirmed" />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Initiatives Table */}
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle>Savings Initiatives</CardTitle>
              <div className="flex items-center gap-2">
                <div className="relative">
                  <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
                  <Input
                    placeholder="Search initiatives..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-8 w-64"
                  />
                </div>
                <Select value={selectedTimeframe} onValueChange={setSelectedTimeframe}>
                  <SelectTrigger className="w-40">
                    <Filter className="w-4 h-4 mr-2" />
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Timeframes</SelectItem>
                    <SelectItem value="30">30 Days</SelectItem>
                    <SelectItem value="60">60 Days</SelectItem>
                    <SelectItem value="90">90 Days</SelectItem>
                    <SelectItem value="180">180 Days</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Initiative</TableHead>
                  <TableHead>Owner</TableHead>
                  <TableHead>Category</TableHead>
                  <TableHead>Timeframe</TableHead>
                  <TableHead>Est. Savings</TableHead>
                  <TableHead>Confidence</TableHead>
                  <TableHead>Effort</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Progress</TableHead>
                  <TableHead>Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredOpportunities.map((opp) => (
                  <TableRow key={opp.id}>
                    <TableCell className="font-medium">{opp.initiative}</TableCell>
                    <TableCell>{opp.owner}</TableCell>
                    <TableCell>
                      <Badge variant="outline">{opp.category}</Badge>
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center gap-1">
                        <Clock className="w-4 h-4" />
                        {opp.timeframe} days
                      </div>
                    </TableCell>
                    <TableCell className="font-medium text-green-600">{opp.estimatedSavings}</TableCell>
                    <TableCell>{opp.confidence}</TableCell>
                    <TableCell>
                      <Badge 
                        variant={opp.effort === 'Low' ? 'default' : opp.effort === 'Medium' ? 'secondary' : 'destructive'}
                      >
                        {opp.effort}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <Badge 
                        variant={opp.status === 'confirmed' ? 'default' : opp.status === 'likely' ? 'secondary' : 'outline'}
                      >
                        {opp.status}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <div className="space-y-1">
                        <Progress value={opp.progress} className="h-2" />
                        <div className="text-xs text-muted-foreground">{opp.progress}%</div>
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center gap-1">
                        <Button 
                          size="sm" 
                          variant="ghost"
                          onClick={() => handleViewDetails(opp.id)}
                        >
                          View
                        </Button>
                        <Button 
                          size="sm" 
                          variant="outline"
                          onClick={() => handleUpdateProgress(opp.id)}
                        >
                          Update
                        </Button>
                        {opp.status !== 'confirmed' && (
                          <Button 
                            size="sm"
                            onClick={() => handlePromoteStatus(opp)}
                          >
                            Promote
                          </Button>
                        )}
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>
    </MainLayout>
  );
};

export default SavingsPipeline;
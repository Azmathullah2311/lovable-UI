import { MainLayout } from "@/components/Layout/MainLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Progress } from "@/components/ui/progress";
import { Target, Search, Filter, TrendingUp, TrendingDown, Award, AlertTriangle } from "lucide-react";
import { useState } from "react";
import { useToast } from "@/hooks/use-toast";
import { ResponsiveContainer, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, BarChart, Bar } from "recharts";

const BenefitRealization = () => {
  const { toast } = useToast();
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedStatus, setSelectedStatus] = useState("all");

  const realizationData = [
    { month: "Jan", planned: 15000, actual: 12000 },
    { month: "Feb", planned: 28000, actual: 25000 },
    { month: "Mar", planned: 42000, actual: 48000 },
    { month: "Apr", planned: 58000, actual: 55000 },
    { month: "May", planned: 75000, actual: 78000 },
    { month: "Jun", planned: 95000, actual: 89000 },
  ];

  const categoryData = [
    { category: "Rightsizing", planned: 45000, actual: 48000 },
    { category: "Reserved Instances", planned: 35000, actual: 32000 },
    { category: "Storage Optimization", planned: 28000, actual: 31000 },
    { category: "Code Optimization", planned: 22000, actual: 18000 },
    { category: "Performance Tuning", planned: 18000, actual: 20000 },
  ];

  const initiatives = [
    {
      id: "br-001",
      name: "EC2 Rightsizing Program",
      category: "Rightsizing",
      plannedSavings: "$45,000",
      actualSavings: "$48,200",
      variance: "+7%",
      status: "exceeding",
      confidence: "95%",
      owner: "DevOps Team",
      completedDate: "2024-03-15",
      realizationRate: 107
    },
    {
      id: "br-002", 
      name: "Reserved Instance Purchase",
      category: "Commitments",
      plannedSavings: "$35,000",
      actualSavings: "$32,100",
      variance: "-8%",
      status: "underperforming",
      confidence: "88%",
      owner: "FinOps Team",
      completedDate: "2024-02-28",
      realizationRate: 92
    },
    {
      id: "br-003",
      name: "S3 Intelligent Tiering",
      category: "Storage",
      plannedSavings: "$28,000",
      actualSavings: "$31,500",
      variance: "+13%",
      status: "exceeding",
      confidence: "92%",
      owner: "Data Team",
      completedDate: "2024-04-10",
      realizationRate: 113
    },
    {
      id: "br-004",
      name: "Database Query Optimization",
      category: "Performance",
      plannedSavings: "$22,000",
      actualSavings: "$18,900",
      variance: "-14%",
      status: "underperforming",
      confidence: "76%",
      owner: "Backend Team",
      completedDate: "2024-03-22",
      realizationRate: 86
    },
    {
      id: "br-005",
      name: "Lambda Cold Start Optimization",
      category: "Compute",
      plannedSavings: "$18,000",
      actualSavings: "$20,300",
      variance: "+13%",
      status: "exceeding",
      confidence: "89%",
      owner: "Backend Team",
      completedDate: "2024-05-05",
      realizationRate: 113
    }
  ];

  const filteredInitiatives = initiatives.filter(init => 
    init.name.toLowerCase().includes(searchTerm.toLowerCase()) &&
    (selectedStatus === "all" || init.status === selectedStatus)
  );

  const handleViewDetails = (id: string) => {
    toast({
      title: "Opening Benefit Analysis",
      description: `Viewing detailed benefit analysis for ${id}`,
    });
  };

  const handleCreateReport = () => {
    toast({
      title: "Generating Report",
      description: "Creating comprehensive benefit realization report",
    });
  };

  const handleAnalyzeVariance = (init: any) => {
    toast({
      title: "Analyzing Variance",
      description: `Deep-diving into variance analysis for ${init.name}`,
    });
  };

  const totalPlanned = filteredInitiatives.reduce((sum, init) => 
    sum + parseInt(init.plannedSavings.replace(/[$,]/g, '')), 0
  );

  const totalActual = filteredInitiatives.reduce((sum, init) => 
    sum + parseInt(init.actualSavings.replace(/[$,]/g, '')), 0
  );

  const overallRealizationRate = Math.round((totalActual / totalPlanned) * 100);

  return (
    <MainLayout>
      <div className="space-y-6">
        <div className="mb-6">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
              <Target className="w-5 h-5 text-primary" />
            </div>
            <h1 className="text-3xl font-bold">Benefit Realization</h1>
          </div>
          <p className="text-muted-foreground">Track actual savings vs planned targets to measure optimization success</p>
        </div>

        {/* Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Planned Savings</p>
                  <p className="text-2xl font-bold">${totalPlanned.toLocaleString()}</p>
                </div>
                <Target className="w-8 h-8 text-primary" />
              </div>
            </CardContent>
          </Card>
          
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Actual Savings</p>
                  <p className="text-2xl font-bold text-green-600">${totalActual.toLocaleString()}</p>
                </div>
                <Award className="w-8 h-8 text-green-600" />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Realization Rate</p>
                  <p className="text-2xl font-bold">{overallRealizationRate}%</p>
                </div>
                <Badge variant={overallRealizationRate >= 100 ? 'default' : overallRealizationRate >= 90 ? 'secondary' : 'destructive'}>
                  {overallRealizationRate >= 100 ? 'Exceeding' : overallRealizationRate >= 90 ? 'On Track' : 'At Risk'}
                </Badge>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Variance</p>
                  <p className={`text-2xl font-bold ${overallRealizationRate >= 100 ? 'text-green-600' : 'text-red-600'}`}>
                    {overallRealizationRate >= 100 ? '+' : ''}{overallRealizationRate - 100}%
                  </p>
                </div>
                {overallRealizationRate >= 100 ? 
                  <TrendingUp className="w-8 h-8 text-green-600" /> : 
                  <TrendingDown className="w-8 h-8 text-red-600" />
                }
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Charts */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <Card>
            <CardHeader>
              <CardTitle>Planned vs Actual Savings Trend</CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <LineChart data={realizationData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="month" />
                  <YAxis />
                  <Tooltip formatter={(value) => [`$${Number(value).toLocaleString()}`, 'Savings']} />
                  <Legend />
                  <Line type="monotone" dataKey="planned" stroke="hsl(var(--muted-foreground))" strokeDasharray="5 5" name="Planned" />
                  <Line type="monotone" dataKey="actual" stroke="hsl(var(--primary))" name="Actual" />
                </LineChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Savings by Category</CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={categoryData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="category" angle={-45} textAnchor="end" height={80} />
                  <YAxis />
                  <Tooltip formatter={(value) => [`$${Number(value).toLocaleString()}`, 'Savings']} />
                  <Legend />
                  <Bar dataKey="planned" fill="hsl(var(--muted))" name="Planned" />
                  <Bar dataKey="actual" fill="hsl(var(--primary))" name="Actual" />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </div>

        {/* Initiatives Table */}
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle>Benefit Realization Tracking</CardTitle>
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
                <Select value={selectedStatus} onValueChange={setSelectedStatus}>
                  <SelectTrigger className="w-40">
                    <Filter className="w-4 h-4 mr-2" />
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Status</SelectItem>
                    <SelectItem value="exceeding">Exceeding</SelectItem>
                    <SelectItem value="on-track">On Track</SelectItem>
                    <SelectItem value="underperforming">Underperforming</SelectItem>
                  </SelectContent>
                </Select>
                <Button onClick={handleCreateReport}>
                  Generate Report
                </Button>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Initiative</TableHead>
                  <TableHead>Category</TableHead>
                  <TableHead>Owner</TableHead>
                  <TableHead>Planned Savings</TableHead>
                  <TableHead>Actual Savings</TableHead>
                  <TableHead>Variance</TableHead>
                  <TableHead>Realization Rate</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Completed</TableHead>
                  <TableHead>Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredInitiatives.map((init) => (
                  <TableRow key={init.id}>
                    <TableCell className="font-medium">{init.name}</TableCell>
                    <TableCell>
                      <Badge variant="outline">{init.category}</Badge>
                    </TableCell>
                    <TableCell>{init.owner}</TableCell>
                    <TableCell>{init.plannedSavings}</TableCell>
                    <TableCell className="font-medium text-green-600">{init.actualSavings}</TableCell>
                    <TableCell className={init.variance.includes('+') ? 'text-green-600' : 'text-red-600'}>
                      {init.variance}
                    </TableCell>
                    <TableCell>
                      <div className="space-y-1">
                        <Progress value={init.realizationRate} className="h-2" />
                        <div className="text-xs text-muted-foreground">{init.realizationRate}%</div>
                      </div>
                    </TableCell>
                    <TableCell>
                      <Badge 
                        variant={init.status === 'exceeding' ? 'default' : init.status === 'on-track' ? 'secondary' : 'destructive'}
                      >
                        {init.status === 'exceeding' ? (
                          <TrendingUp className="w-3 h-3 mr-1" />
                        ) : init.status === 'underperforming' ? (
                          <AlertTriangle className="w-3 h-3 mr-1" />
                        ) : null}
                        {init.status}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-sm text-muted-foreground">{init.completedDate}</TableCell>
                    <TableCell>
                      <div className="flex items-center gap-1">
                        <Button 
                          size="sm" 
                          variant="ghost"
                          onClick={() => handleViewDetails(init.id)}
                        >
                          View
                        </Button>
                        {init.status === 'underperforming' && (
                          <Button 
                            size="sm" 
                            variant="outline"
                            onClick={() => handleAnalyzeVariance(init)}
                          >
                            Analyze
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

export default BenefitRealization;
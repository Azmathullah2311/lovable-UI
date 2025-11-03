import { MainLayout } from "@/components/Layout/MainLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Zap, Search, Filter, ExternalLink, Settings, Play } from "lucide-react";
import { useState } from "react";
import { useToast } from "@/hooks/use-toast";

const PerformanceAdvisor = () => {
  const { toast } = useToast();
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedImpact, setSelectedImpact] = useState("all");

  const performanceRecommendations = [
    {
      id: "pf-001",
      service: "api-gateway",
      issue: "Auto-scaling policy too conservative",
      type: "Scaling",
      impact: "High",
      latencyImprovement: "-45ms",
      costImpact: "+$120/mo",
      description: "Increase scale-out sensitivity to reduce response times",
      currentMetric: "CPU > 70%",
      recommendedMetric: "CPU > 50% OR Latency > 200ms",
      status: "recommended"
    },
    {
      id: "pf-002",
      service: "cache-cluster",
      issue: "Redis connection pooling inefficient",
      type: "Cache",
      impact: "Medium",
      latencyImprovement: "-28ms", 
      costImpact: "$0/mo",
      description: "Optimize connection pool settings for better throughput",
      currentMetric: "10 max connections",
      recommendedMetric: "25 max connections with keepalive",
      status: "recommended"
    },
    {
      id: "pf-003",
      service: "ml-inference",
      issue: "SageMaker endpoint under-provisioned",
      type: "ML/AI",
      impact: "High",
      latencyImprovement: "-120ms",
      costImpact: "+$340/mo",
      description: "Add auto-scaling for inference endpoints during peak traffic",
      currentMetric: "Fixed 2 instances",
      recommendedMetric: "2-8 instances with target tracking",
      status: "pending"
    },
    {
      id: "pf-004", 
      service: "database",
      issue: "RDS connection pooling disabled",
      type: "Database",
      impact: "Medium",
      latencyImprovement: "-35ms",
      costImpact: "$0/mo",
      description: "Enable RDS Proxy for connection pooling and failover",
      currentMetric: "Direct connections",
      recommendedMetric: "RDS Proxy with pooling",
      status: "recommended"
    },
    {
      id: "pf-005",
      service: "cdn",
      issue: "CloudFront cache hit ratio low",
      type: "CDN",
      impact: "Low",
      latencyImprovement: "-15ms",
      costImpact: "-$85/mo",
      description: "Optimize cache headers and TTL settings",
      currentMetric: "62% hit ratio",
      recommendedMetric: "85%+ hit ratio with better headers",
      status: "implemented"
    }
  ];

  const filteredRecommendations = performanceRecommendations.filter(rec => 
    rec.service.toLowerCase().includes(searchTerm.toLowerCase()) &&
    (selectedImpact === "all" || rec.impact.toLowerCase() === selectedImpact.toLowerCase())
  );

  const handleViewDetails = (id: string) => {
    toast({
      title: "Opening Performance Analysis",
      description: `Viewing detailed performance analysis for ${id}`,
    });
  };

  const handleConfigure = (rec: any) => {
    toast({
      title: "Configuring Performance Setting",
      description: `Applying performance optimization for ${rec.service}`,
    });
  };

  const handleTest = (rec: any) => {
    toast({
      title: "Starting Performance Test",
      description: `Running performance test for ${rec.service} optimization`,
    });
  };

  const totalLatencyImprovement = filteredRecommendations.reduce((sum, rec) => 
    sum + Math.abs(parseInt(rec.latencyImprovement.replace(/[ms-]/g, ''))), 0
  );

  return (
    <MainLayout>
      <div className="space-y-6">
        <div className="mb-6">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
              <Zap className="w-5 h-5 text-primary" />
            </div>
            <h1 className="text-3xl font-bold">Performance Advisor</h1>
          </div>
          <p className="text-muted-foreground">AI-powered performance optimization recommendations for faster, more efficient systems</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Optimizations</p>
                  <p className="text-2xl font-bold">{filteredRecommendations.length}</p>
                </div>
                <Zap className="w-8 h-8 text-primary" />
              </div>
            </CardContent>
          </Card>
          
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Latency Reduction</p>
                  <p className="text-2xl font-bold text-blue-600">-{totalLatencyImprovement}ms</p>
                </div>
                <Badge className="bg-blue-500/10 text-blue-600">Faster</Badge>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">High Impact</p>
                  <p className="text-2xl font-bold">{filteredRecommendations.filter(r => r.impact === 'High').length}</p>
                </div>
                <Badge variant="destructive">Critical</Badge>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Avg Impact</p>
                  <p className="text-2xl font-bold">Medium</p>
                </div>
                <Badge variant="outline">AI Analyzed</Badge>
              </div>
            </CardContent>
          </Card>
        </div>

        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle>Performance Optimization Recommendations</CardTitle>
              <div className="flex items-center gap-2">
                <div className="relative">
                  <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
                  <Input
                    placeholder="Search services..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-8 w-64"
                  />
                </div>
                <Select value={selectedImpact} onValueChange={setSelectedImpact}>
                  <SelectTrigger className="w-32">
                    <Filter className="w-4 h-4 mr-2" />
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Impact</SelectItem>
                    <SelectItem value="high">High</SelectItem>
                    <SelectItem value="medium">Medium</SelectItem>
                    <SelectItem value="low">Low</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Service</TableHead>
                  <TableHead>Issue</TableHead>
                  <TableHead>Type</TableHead>
                  <TableHead>Impact</TableHead>
                  <TableHead>Latency Improvement</TableHead>
                  <TableHead>Cost Impact</TableHead>
                  <TableHead>Current vs Recommended</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredRecommendations.map((rec) => (
                  <TableRow key={rec.id}>
                    <TableCell className="font-medium">{rec.service}</TableCell>
                    <TableCell>
                      <div>
                        <div>{rec.issue}</div>
                        <div className="text-xs text-muted-foreground">{rec.description}</div>
                      </div>
                    </TableCell>
                    <TableCell>
                      <Badge variant="outline">{rec.type}</Badge>
                    </TableCell>
                    <TableCell>
                      <Badge 
                        variant={rec.impact === 'High' ? 'destructive' : rec.impact === 'Medium' ? 'default' : 'secondary'}
                      >
                        {rec.impact}
                      </Badge>
                    </TableCell>
                    <TableCell className="font-medium text-blue-600">{rec.latencyImprovement}</TableCell>
                    <TableCell className={rec.costImpact.includes('+') ? 'text-orange-600' : rec.costImpact.includes('-') ? 'text-green-600' : ''}>
                      {rec.costImpact}
                    </TableCell>
                    <TableCell className="text-xs">
                      <div>
                        <div className="text-muted-foreground">Current: {rec.currentMetric}</div>
                        <div className="text-primary">Recommended: {rec.recommendedMetric}</div>
                      </div>
                    </TableCell>
                    <TableCell>
                      <Badge 
                        variant={rec.status === 'implemented' ? 'default' : rec.status === 'pending' ? 'secondary' : 'outline'}
                      >
                        {rec.status}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center gap-1">
                        <Button 
                          size="sm" 
                          variant="ghost"
                          onClick={() => handleViewDetails(rec.id)}
                        >
                          <ExternalLink className="w-4 h-4" />
                        </Button>
                        {rec.status === 'recommended' && (
                          <>
                            <Button 
                              size="sm" 
                              variant="outline"
                              onClick={() => handleTest(rec)}
                            >
                              <Play className="w-4 h-4 mr-1" />
                              Test
                            </Button>
                            <Button 
                              size="sm"
                              onClick={() => handleConfigure(rec)}
                            >
                              <Settings className="w-4 h-4 mr-1" />
                              Apply
                            </Button>
                          </>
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

export default PerformanceAdvisor;
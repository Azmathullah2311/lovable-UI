import { MainLayout } from "@/components/Layout/MainLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { TrendingUp, Search, Filter, ExternalLink, Zap } from "lucide-react";
import { useState } from "react";
import { useToast } from "@/hooks/use-toast";

const RightsizingAdvisor = () => {
  const { toast } = useToast();
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedRisk, setSelectedRisk] = useState("all");

  const recommendations = [
    {
      id: "rs-001",
      resource: "prod-web-server-01",
      currentType: "m5.2xlarge",
      recommendedType: "m5.xlarge",
      cpu: "8%",
      memory: "12%",
      savings: "$245/mo",
      risk: "Low",
      confidence: "95%",
      status: "pending"
    },
    {
      id: "rs-002", 
      resource: "analytics-worker-03",
      currentType: "c5.4xlarge",
      recommendedType: "c5.2xlarge",
      cpu: "15%",
      memory: "28%",
      savings: "$180/mo",
      risk: "Low",
      confidence: "88%",
      status: "pending"
    },
    {
      id: "rs-003",
      resource: "staging-db-replica",
      currentType: "r5.large",
      recommendedType: "t3.medium",
      cpu: "5%",
      memory: "18%",
      savings: "$95/mo",
      risk: "Medium",
      confidence: "78%",
      status: "approved"
    },
    {
      id: "rs-004",
      resource: "ml-training-gpu-02",
      currentType: "p3.2xlarge",
      recommendedType: "p3.xlarge",
      cpu: "22%",
      memory: "35%",
      savings: "$1,200/mo",
      risk: "Medium",
      confidence: "82%",
      status: "pending"
    },
    {
      id: "rs-005",
      resource: "cache-cluster-west",
      currentType: "r5.xlarge",
      recommendedType: "r5.large",
      cpu: "12%",
      memory: "25%",
      savings: "$125/mo",
      risk: "Low",
      confidence: "91%",
      status: "executed"
    }
  ];

  const filteredRecommendations = recommendations.filter(rec => 
    rec.resource.toLowerCase().includes(searchTerm.toLowerCase()) &&
    (selectedRisk === "all" || rec.risk.toLowerCase() === selectedRisk.toLowerCase())
  );

  const handleViewDetails = (id: string) => {
    toast({
      title: "Opening Details",
      description: `Viewing detailed analysis for ${id}`,
    });
  };

  const handleCreatePR = (rec: any) => {
    toast({
      title: "Creating Pull Request",
      description: `Creating infrastructure PR for ${rec.resource}: ${rec.currentType} → ${rec.recommendedType}`,
    });
  };

  const handleApprove = (id: string) => {
    toast({
      title: "Recommendation Approved",
      description: `Rightsizing recommendation ${id} has been approved for execution`,
    });
  };

  const totalSavings = filteredRecommendations.reduce((sum, rec) => 
    sum + parseInt(rec.savings.replace(/[$,/mo]/g, '')), 0
  );

  return (
    <MainLayout>
      <div className="space-y-6">
        <div className="mb-6">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
              <TrendingUp className="w-5 h-5 text-primary" />
            </div>
            <h1 className="text-3xl font-bold">Rightsizing Advisor</h1>
          </div>
          <p className="text-muted-foreground">AI-powered instance rightsizing recommendations based on 14-day utilization analysis</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Total Recommendations</p>
                  <p className="text-2xl font-bold">{filteredRecommendations.length}</p>
                </div>
                <TrendingUp className="w-8 h-8 text-primary" />
              </div>
            </CardContent>
          </Card>
          
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Potential Savings</p>
                  <p className="text-2xl font-bold text-green-600">${totalSavings.toLocaleString()}/mo</p>
                </div>
                <Badge className="bg-green-500/10 text-green-600">High Impact</Badge>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Avg Confidence</p>
                  <p className="text-2xl font-bold">87%</p>
                </div>
                <Badge variant="outline">AI Analyzed</Badge>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Low Risk</p>
                  <p className="text-2xl font-bold">{filteredRecommendations.filter(r => r.risk === 'Low').length}</p>
                </div>
                <Badge className="bg-blue-500/10 text-blue-600">Safe</Badge>
              </div>
            </CardContent>
          </Card>
        </div>

        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle>Rightsizing Recommendations</CardTitle>
              <div className="flex items-center gap-2">
                <div className="relative">
                  <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
                  <Input
                    placeholder="Search resources..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-8 w-64"
                  />
                </div>
                <Select value={selectedRisk} onValueChange={setSelectedRisk}>
                  <SelectTrigger className="w-32">
                    <Filter className="w-4 h-4 mr-2" />
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Risk</SelectItem>
                    <SelectItem value="low">Low Risk</SelectItem>
                    <SelectItem value="medium">Medium Risk</SelectItem>
                    <SelectItem value="high">High Risk</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Resource</TableHead>
                  <TableHead>Current Type</TableHead>
                  <TableHead>Recommended</TableHead>
                  <TableHead>CPU Util</TableHead>
                  <TableHead>Memory Util</TableHead>
                  <TableHead>Monthly Savings</TableHead>
                  <TableHead>Risk</TableHead>
                  <TableHead>Confidence</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredRecommendations.map((rec) => (
                  <TableRow key={rec.id}>
                    <TableCell className="font-medium">{rec.resource}</TableCell>
                    <TableCell>{rec.currentType}</TableCell>
                    <TableCell>
                      <Badge variant="outline" className="text-primary">
                        {rec.recommendedType}
                      </Badge>
                    </TableCell>
                    <TableCell>{rec.cpu}</TableCell>
                    <TableCell>{rec.memory}</TableCell>
                    <TableCell className="font-medium text-green-600">{rec.savings}</TableCell>
                    <TableCell>
                      <Badge variant={rec.risk === 'Low' ? 'default' : 'secondary'}>
                        {rec.risk}
                      </Badge>
                    </TableCell>
                    <TableCell>{rec.confidence}</TableCell>
                    <TableCell>
                      <Badge 
                        variant={rec.status === 'executed' ? 'default' : rec.status === 'approved' ? 'secondary' : 'outline'}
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
                        {rec.status === 'pending' && (
                          <>
                            <Button 
                              size="sm" 
                              variant="outline"
                              onClick={() => handleApprove(rec.id)}
                            >
                              Approve
                            </Button>
                            <Button 
                              size="sm"
                              onClick={() => handleCreatePR(rec)}
                            >
                              <Zap className="w-4 h-4 mr-1" />
                              PR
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

export default RightsizingAdvisor;
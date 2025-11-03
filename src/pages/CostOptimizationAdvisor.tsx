import { MainLayout } from "@/components/Layout/MainLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { DollarSign, Search, Filter, ExternalLink, ShoppingCart, TrendingDown, Bot } from "lucide-react";
import { useState } from "react";
import { useToast } from "@/hooks/use-toast";
import { AgentDiscussion } from "@/components/CostOptimization/AgentDiscussion";

const CostOptimizationAdvisor = () => {
  const { toast } = useToast();
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");

  const costRecommendations = [
    {
      id: "cr-001",
      category: "Reserved Instances",
      opportunity: "EC2 Reserved Instance Coverage",
      description: "Purchase 1-year RIs for steady-state compute workloads",
      currentCost: "$2,450/mo",
      optimizedCost: "$1,470/mo", 
      savings: "$980/mo",
      confidence: "95%",
      effort: "Low",
      status: "recommended"
    },
    {
      id: "cr-002",
      category: "Storage",
      opportunity: "S3 Intelligent Tiering",
      description: "Enable intelligent tiering for infrequently accessed data",
      currentCost: "$1,200/mo",
      optimizedCost: "$720/mo",
      savings: "$480/mo", 
      confidence: "88%",
      effort: "Low",
      status: "recommended"
    },
    {
      id: "cr-003",
      category: "Commitment",
      opportunity: "Savings Plans Coverage Gap",
      description: "Add Compute Savings Plans for Lambda & Fargate workloads",
      currentCost: "$890/mo",
      optimizedCost: "$623/mo",
      savings: "$267/mo",
      confidence: "92%",
      effort: "Medium",
      status: "pending"
    },
    {
      id: "cr-004",
      category: "Data Transfer",
      opportunity: "CloudFront CDN Migration",
      description: "Move static assets to CloudFront to reduce origin egress",
      currentCost: "$340/mo",
      optimizedCost: "$195/mo",
      savings: "$145/mo",
      confidence: "79%",
      effort: "Medium",
      status: "recommended"
    },
    {
      id: "cr-005",
      category: "Instance Family",
      opportunity: "Graviton2 Migration",
      description: "Migrate compatible workloads to ARM-based Graviton2 instances",
      currentCost: "$1,680/mo",
      optimizedCost: "$1,176/mo",
      savings: "$504/mo",
      confidence: "84%",
      effort: "High", 
      status: "analysis"
    }
  ];

  const filteredRecommendations = costRecommendations.filter(rec => 
    rec.opportunity.toLowerCase().includes(searchTerm.toLowerCase()) &&
    (selectedCategory === "all" || rec.category.toLowerCase() === selectedCategory.toLowerCase())
  );

  const handleViewDetails = (id: string) => {
    const rec = costRecommendations.find(r => r.id === id);
    toast({
      title: "Detailed Cost Analysis",
      description: `${rec?.opportunity}: Potential savings of ${rec?.savings} with ${rec?.confidence} confidence. Implementation effort: ${rec?.effort}`,
    });
  };

  const handleImplement = (rec: any) => {
    toast({
      title: "Implementation Started",
      description: `${rec.opportunity} implementation initiated. Expected completion: 2-4 weeks. Tracking ID: IMP-${rec.id}`,
    });
  };

  const handlePurchase = (rec: any) => {
    toast({
      title: "Purchase Order Created",
      description: `${rec.opportunity} purchase order PO-${rec.id} created. Annual savings: ${rec.savings} × 12 = $${parseInt(rec.savings.replace(/[$,/mo]/g, '')) * 12}`,
    });
  };

  const totalSavings = filteredRecommendations.reduce((sum, rec) => 
    sum + parseInt(rec.savings.replace(/[$,/mo]/g, '')), 0
  );

  const totalCurrentCost = filteredRecommendations.reduce((sum, rec) => 
    sum + parseInt(rec.currentCost.replace(/[$,/mo]/g, '')), 0
  );

  return (
    <MainLayout>
      <div className="space-y-6">
        <div className="mb-6">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
              <DollarSign className="w-5 h-5 text-primary" />
            </div>
            <h1 className="text-3xl font-bold">Cost Optimization Advisor</h1>
          </div>
          <p className="text-muted-foreground">Strategic cost reduction recommendations across cloud services and commitments</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Opportunities</p>
                  <p className="text-2xl font-bold">{filteredRecommendations.length}</p>
                </div>
                <DollarSign className="w-8 h-8 text-primary" />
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
                <TrendingDown className="w-8 h-8 text-green-600" />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Current Spend</p>
                  <p className="text-2xl font-bold">${totalCurrentCost.toLocaleString()}/mo</p>
                </div>
                <Badge variant="outline">Analyzed</Badge>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Savings %</p>
                  <p className="text-2xl font-bold">{Math.round((totalSavings / totalCurrentCost) * 100)}%</p>
                </div>
                <Badge className="bg-green-500/10 text-green-600">Reduction</Badge>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* AI Agent Discussion Panel */}
        <AgentDiscussion />

        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle>Cost Optimization Opportunities</CardTitle>
              <div className="flex items-center gap-2">
                <div className="relative">
                  <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
                  <Input
                    placeholder="Search opportunities..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-8 w-64"
                  />
                </div>
                <Select value={selectedCategory} onValueChange={setSelectedCategory}>
                  <SelectTrigger className="w-40">
                    <Filter className="w-4 h-4 mr-2" />
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Categories</SelectItem>
                    <SelectItem value="reserved instances">Reserved Instances</SelectItem>
                    <SelectItem value="storage">Storage</SelectItem>
                    <SelectItem value="commitment">Commitment</SelectItem>
                    <SelectItem value="data transfer">Data Transfer</SelectItem>
                    <SelectItem value="instance family">Instance Family</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Category</TableHead>
                  <TableHead>Opportunity</TableHead>
                  <TableHead>Current Cost</TableHead>
                  <TableHead>Optimized Cost</TableHead>
                  <TableHead>Monthly Savings</TableHead>
                  <TableHead>Confidence</TableHead>
                  <TableHead>Effort</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredRecommendations.map((rec) => (
                  <TableRow key={rec.id}>
                    <TableCell>
                      <Badge variant="outline">{rec.category}</Badge>
                    </TableCell>
                    <TableCell className="font-medium">
                      <div>
                        <div>{rec.opportunity}</div>
                        <div className="text-xs text-muted-foreground">{rec.description}</div>
                      </div>
                    </TableCell>
                    <TableCell>{rec.currentCost}</TableCell>
                    <TableCell className="text-blue-600 font-medium">{rec.optimizedCost}</TableCell>
                    <TableCell className="font-medium text-green-600">{rec.savings}</TableCell>
                    <TableCell>{rec.confidence}</TableCell>
                    <TableCell>
                      <Badge 
                        variant={rec.effort === 'Low' ? 'default' : rec.effort === 'Medium' ? 'secondary' : 'destructive'}
                      >
                        {rec.effort}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <Badge 
                        variant={rec.status === 'recommended' ? 'default' : rec.status === 'pending' ? 'secondary' : 'outline'}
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
                        {(rec.status === 'recommended' || rec.status === 'pending') && (
                          <>
                            {rec.category === 'Reserved Instances' || rec.category === 'Commitment' ? (
                              <Button 
                                size="sm"
                                onClick={() => handlePurchase(rec)}
                              >
                                <ShoppingCart className="w-4 h-4 mr-1" />
                                Purchase
                              </Button>
                            ) : (
                              <Button 
                                size="sm"
                                onClick={() => handleImplement(rec)}
                              >
                                Implement
                              </Button>
                            )}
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

export default CostOptimizationAdvisor;
import { MainLayout } from "@/components/Layout/MainLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Lightbulb, DollarSign, Zap, Code, TrendingUp } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const Advisors = () => {
  const { toast } = useToast();
  const advisors = [
    {
      title: "Rightsizing Advisor",
      icon: TrendingUp,
      recommendations: 18,
      potentialSavings: "$8,200/mo",
      confidence: "High",
      description: "18 instances with <15% CPU utilization over 14 days",
      risk: "Low"
    },
    {
      title: "Cost Optimization Advisor", 
      icon: DollarSign,
      recommendations: 12,
      potentialSavings: "$15,600/mo",
      confidence: "High",
      description: "Reserved Instance coverage gaps for steady-state workloads",
      risk: "Low"
    },
    {
      title: "Code Optimization Advisor",
      icon: Code,
      recommendations: 8,
      potentialSavings: "$3,400/mo",
      confidence: "Medium",
      description: "Inefficient database queries and N+1 query patterns detected",
      risk: "Medium"
    },
    {
      title: "Performance Advisor",
      icon: Zap,
      recommendations: 15,
      potentialSavings: "$5,800/mo",
      confidence: "Medium",
      description: "Autoscaling policies and cache optimization opportunities",
      risk: "Low"
    }
  ];

  return (
    <MainLayout>
      <div className="space-y-6">
        <div className="mb-6">
          <h1 className="text-3xl font-bold mb-2">AI Advisors</h1>
          <p className="text-muted-foreground">Intelligent recommendations for cost and performance optimization</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {advisors.map((advisor, index) => {
            const IconComponent = advisor.icon;
            return (
              <Card key={index} className="relative">
                <CardHeader>
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                      <IconComponent className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <CardTitle className="text-lg">{advisor.title}</CardTitle>
                      <div className="flex items-center gap-2 mt-1">
                        <Badge variant="outline" className="text-xs">
                          {advisor.recommendations} recommendations
                        </Badge>
                        <Badge variant={advisor.risk === 'Low' ? 'default' : 'secondary'} className="text-xs">
                          {advisor.risk} Risk
                        </Badge>
                      </div>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <p className="text-sm text-muted-foreground">{advisor.description}</p>
                    
                    <div className="flex items-center justify-between">
                      <div>
                        <div className="text-sm text-muted-foreground">Potential Savings</div>
                        <div className="text-xl font-bold text-green-600">{advisor.potentialSavings}</div>
                      </div>
                      <div className="text-right">
                        <div className="text-sm text-muted-foreground">Confidence</div>
                        <div className="font-medium">{advisor.confidence}</div>
                      </div>
                    </div>

                    <div className="flex gap-2">
                      <Button 
                        size="sm" 
                        className="flex-1"
                        onClick={() => {
                          const routes = {
                            "Rightsizing Advisor": "/rightsizing",
                            "Cost Optimization Advisor": "/cost-optimization", 
                            "Code Optimization Advisor": "/code-optimization",
                            "Performance Advisor": "/performance"
                          };
                          window.location.href = routes[advisor.title as keyof typeof routes] || "/";
                        }}
                      >
                        View Details
                      </Button>
                      <Button 
                        size="sm" 
                        variant="outline"
                        onClick={() => {
                          toast({
                            title: "Creating Pull Request",
                            description: `Creating PR for ${advisor.title} recommendations`,
                          });
                        }}
                      >
                        Create PR
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </MainLayout>
  );
};

export default Advisors;
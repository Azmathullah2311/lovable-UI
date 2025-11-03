import { MainLayout } from "@/components/Layout/MainLayout";
import { KPICard } from "@/components/Dashboard/KPICard";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

const CommitmentCoverage = () => {
  const coverageData = [
    { name: "Reserved Instances", value: 45, color: "#8b5cf6" },
    { name: "Savings Plans", value: 32, color: "#06b6d4" },
    { name: "On-Demand", value: 23, color: "#f59e0b" }
  ];

  const commitmentOpportunities = [
    { family: "m5.large", usage: "350 hrs/mo", coverage: "23%", savings: "$890/mo" },
    { family: "c5.xlarge", usage: "280 hrs/mo", coverage: "45%", savings: "$650/mo" },
    { family: "r5.2xlarge", usage: "420 hrs/mo", coverage: "67%", savings: "$1,200/mo" },
  ];

  return (
    <MainLayout>
      <div className="space-y-6">
        <div className="mb-6">
          <h1 className="text-3xl font-bold mb-2">Commitment Coverage</h1>
          <p className="text-muted-foreground">Optimize Reserved Instances and Savings Plans coverage</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <KPICard
            title="Total Coverage"
            value="77%"
            percentage={77}
            type="gauge"
          />
          <KPICard
            title="RI Utilization"
            value="94%"
            percentage={94}
            type="gauge"
          />
          <KPICard
            title="SP Utilization"
            value="89%"
            percentage={89}
            type="gauge"
          />
          <KPICard
            title="Monthly Savings"
            value="$15.6K"
            trend="up"
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <KPICard
            title="Coverage Breakdown"
            type="donut"
            data={coverageData}
          />
          
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle>Commitment Opportunities</CardTitle>
                <Badge variant="outline">High Impact</Badge>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {commitmentOpportunities.map((opportunity, index) => (
                  <div key={index} className="flex items-center justify-between p-3 border rounded-lg">
                    <div>
                      <div className="font-medium text-sm">{opportunity.family}</div>
                      <div className="text-xs text-muted-foreground">
                        {opportunity.usage} • {opportunity.coverage} covered
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-sm font-medium text-green-600">{opportunity.savings}</div>
                      <div className="text-xs text-muted-foreground">potential savings</div>
                    </div>
                  </div>
                ))}
              </div>
              <Button className="w-full mt-4">
                Generate Commitment Recommendations
              </Button>
            </CardContent>
          </Card>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Commitment Management</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <Button variant="outline" className="h-20 flex-col">
                <span className="font-medium">Purchase RIs</span>
                <span className="text-xs text-muted-foreground">Buy Reserved Instances</span>
              </Button>
              <Button variant="outline" className="h-20 flex-col">
                <span className="font-medium">Modify Commitments</span>
                <span className="text-xs text-muted-foreground">Change existing reservations</span>
              </Button>
              <Button variant="outline" className="h-20 flex-col">
                <span className="font-medium">Coverage Analysis</span>
                <span className="text-xs text-muted-foreground">Deep dive into coverage gaps</span>
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </MainLayout>
  );
};

export default CommitmentCoverage;
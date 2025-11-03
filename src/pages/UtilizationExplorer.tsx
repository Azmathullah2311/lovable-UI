import { MainLayout } from "@/components/Layout/MainLayout";
import { KPICard } from "@/components/Dashboard/KPICard";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

const UtilizationExplorer = () => {
  const utilizationData = [
    { name: "High Utilization", value: 35, color: "#10b981" },
    { name: "Medium Utilization", value: 40, color: "#f59e0b" },
    { name: "Low Utilization", value: 25, color: "#ef4444" }
  ];

  const idleResources = [
    { resource: "i-1234567890abcdef0", type: "t3.large", cpu: "5%", memory: "12%", age: "14 days" },
    { resource: "i-abcdef1234567890", type: "m5.xlarge", cpu: "8%", memory: "15%", age: "21 days" },
    { resource: "i-567890abcdef1234", type: "c5.large", cpu: "3%", memory: "8%", age: "7 days" },
  ];

  return (
    <MainLayout>
      <div className="space-y-6">
        <div className="mb-6">
          <h1 className="text-3xl font-bold mb-2">Utilization Explorer</h1>
          <p className="text-muted-foreground">Monitor resource utilization and identify optimization opportunities</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <KPICard
            title="Average CPU Utilization"
            value="64%"
            percentage={64}
            type="gauge"
          />
          <KPICard
            title="Average Memory Utilization"
            value="58%"
            percentage={58}
            type="gauge"
          />
          <KPICard
            title="Idle Resources"
            value="18"
            trend="down"
          />
          <KPICard
            title="Potential Savings"
            value="$8.2K/mo"
            trend="up"
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <KPICard
            title="Utilization Distribution"
            type="donut"
            data={utilizationData}
          />
          
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle>Underutilized Resources</CardTitle>
                <Badge variant="destructive">18 instances</Badge>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {idleResources.map((resource, index) => (
                  <div key={index} className="flex items-center justify-between p-3 border rounded-lg">
                    <div>
                      <div className="font-medium text-sm">{resource.resource}</div>
                      <div className="text-xs text-muted-foreground">{resource.type}</div>
                    </div>
                    <div className="text-right">
                      <div className="text-xs">CPU: {resource.cpu} | Mem: {resource.memory}</div>
                      <div className="text-xs text-muted-foreground">{resource.age}</div>
                    </div>
                  </div>
                ))}
              </div>
              <Button className="w-full mt-4" variant="outline">
                View All Underutilized Resources
              </Button>
            </CardContent>
          </Card>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Utilization Optimization Actions</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Button variant="outline" className="h-24 flex-col">
                <span className="font-medium mb-2">Auto-Rightsizing</span>
                <span className="text-xs text-muted-foreground text-center">
                  Automatically resize instances based on usage patterns
                </span>
              </Button>
              <Button variant="outline" className="h-24 flex-col">
                <span className="font-medium mb-2">Schedule-based Shutdown</span>
                <span className="text-xs text-muted-foreground text-center">
                  Automatically stop dev/test resources during off-hours
                </span>
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </MainLayout>
  );
};

export default UtilizationExplorer;
import { MainLayout } from "@/components/Layout/MainLayout";
import { KPICard } from "@/components/Dashboard/KPICard";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";

const StorageDataMovement = () => {
  const storageData = [
    { name: "S3 Standard", value: 45, color: "#8b5cf6" },
    { name: "S3 IA", value: 30, color: "#06b6d4" },
    { name: "S3 Glacier", value: 20, color: "#10b981" },
    { name: "EBS", value: 5, color: "#f59e0b" }
  ];

  return (
    <MainLayout>
      <div className="space-y-6">
        <div className="mb-6">
          <h1 className="text-3xl font-bold mb-2">Storage & Data Movement</h1>
          <p className="text-muted-foreground">Optimize storage costs and data transfer patterns</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <KPICard title="Total Storage Cost" value="$18.4K/mo" trend="up" />
          <KPICard title="Data Transfer Cost" value="$3.2K/mo" trend="down" />
          <KPICard title="Lifecycle Savings" value="$5.8K/mo" trend="up" />
          <KPICard title="Storage Efficiency" value="78%" percentage={78} type="gauge" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <KPICard title="Storage Distribution" type="donut" data={storageData} />
          
          <Card>
            <CardHeader>
              <CardTitle>Optimization Opportunities</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span>Lifecycle Policies</span>
                    <span className="text-green-600">$2,400/mo</span>
                  </div>
                  <Progress value={65} className="h-2" />
                </div>
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span>Storage Class Changes</span>
                    <span className="text-green-600">$1,800/mo</span>
                  </div>
                  <Progress value={45} className="h-2" />
                </div>
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span>Delete Unused Objects</span>
                    <span className="text-green-600">$1,600/mo</span>
                  </div>
                  <Progress value={30} className="h-2" />
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </MainLayout>
  );
};

export default StorageDataMovement;
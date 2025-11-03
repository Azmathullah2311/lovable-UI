import { MainLayout } from "@/components/Layout/MainLayout";
import { KPICard } from "@/components/Dashboard/KPICard";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";

const SpendExplorer = () => {
  const spendByService = [
    { service: "EC2", current: "$45,230", previous: "$42,100", change: "+7.4%" },
    { service: "RDS", current: "$12,450", previous: "$11,200", change: "+11.2%" },
    { service: "S3", current: "$8,920", previous: "$8,100", change: "+10.1%" },
    { service: "CloudWatch", current: "$3,450", previous: "$3,200", change: "+7.8%" },
    { service: "Lambda", current: "$2,100", previous: "$1,900", change: "+10.5%" },
  ];

  const spendDistribution = [
    { name: "Compute", value: 65, color: "#8b5cf6" },
    { name: "Storage", value: 20, color: "#06b6d4" },
    { name: "Network", value: 10, color: "#f59e0b" },
    { name: "Other", value: 5, color: "#6b7280" }
  ];

  return (
    <MainLayout>
      <div className="space-y-6">
        <div className="mb-6">
          <h1 className="text-3xl font-bold mb-2">Spend Explorer</h1>
          <p className="text-muted-foreground">Analyze spend patterns across services, accounts, and resources</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <KPICard
            title="Total Monthly Spend"
            value="$72,150"
            trend="up"
          />
          <KPICard
            title="Month-over-Month"
            value="+8.3%"
            trend="up"
          />
          <KPICard
            title="YTD Spend"
            value="$847K"
            trend="up"
          />
          <KPICard
            title="Budget Utilization"
            value="73%"
            percentage={73}
            type="gauge"
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <KPICard
            title="Spend by Category"
            type="donut"
            data={spendDistribution}
          />
          
          <Card>
            <CardHeader>
              <CardTitle>Top Services by Spend</CardTitle>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Service</TableHead>
                    <TableHead>Current</TableHead>
                    <TableHead>Previous</TableHead>
                    <TableHead>Change</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {spendByService.map((service, index) => (
                    <TableRow key={index}>
                      <TableCell className="font-medium">{service.service}</TableCell>
                      <TableCell>{service.current}</TableCell>
                      <TableCell>{service.previous}</TableCell>
                      <TableCell>
                        <Badge variant={service.change.startsWith('+') ? 'destructive' : 'default'}>
                          {service.change}
                        </Badge>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </div>

        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle>Spend Analysis Actions</CardTitle>
              <Button variant="outline" size="sm">Export Report</Button>
            </div>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <Button variant="outline" className="h-20 flex-col">
                <span className="font-medium">Drill Down by Account</span>
                <span className="text-xs text-muted-foreground">Analyze spend per AWS account</span>
              </Button>
              <Button variant="outline" className="h-20 flex-col">
                <span className="font-medium">Resource-level Analysis</span>
                <span className="text-xs text-muted-foreground">View individual resource costs</span>
              </Button>
              <Button variant="outline" className="h-20 flex-col">
                <span className="font-medium">Tag-based Grouping</span>
                <span className="text-xs text-muted-foreground">Group by cost center, team, env</span>
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </MainLayout>
  );
};

export default SpendExplorer;
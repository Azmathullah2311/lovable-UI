import { MainLayout } from "@/components/Layout/MainLayout";
import { KPICard } from "@/components/Dashboard/KPICard";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const AppEconomics = () => {
  const unitEconomicsData = [
    { name: "Efficient", value: 65, color: "#10b981" },
    { name: "Moderate", value: 25, color: "#f59e0b" },
    { name: "Inefficient", value: 10, color: "#ef4444" }
  ];

  return (
    <MainLayout>
      <div className="space-y-6">
        <div className="mb-6">
          <h1 className="text-3xl font-bold mb-2">Application Economics</h1>
          <p className="text-muted-foreground">Understand unit economics and cost per business outcome</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <KPICard
            title="Cost per Request"
            value="$0.0023"
            trend="down"
          />
          <KPICard
            title="Cost per User"
            value="$1.42"
            trend="stable"
          />
          <KPICard
            title="Revenue per Dollar Spent"
            value="$4.20"
            trend="up"
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <KPICard
            title="Application Efficiency Distribution"
            type="donut"
            data={unitEconomicsData}
          />
          
          <Card>
            <CardHeader>
              <CardTitle>Top Applications by Unit Cost</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {[
                  { name: "User Service", cost: "$0.0045/req", impact: "High" },
                  { name: "Analytics Engine", cost: "$0.0038/req", impact: "Medium" },
                  { name: "ML Pipeline", cost: "$0.0156/job", impact: "High" },
                  { name: "API Gateway", cost: "$0.0012/req", impact: "Low" }
                ].map((app, index) => (
                  <div key={index} className="flex items-center justify-between p-3 border rounded-lg">
                    <div>
                      <div className="font-medium">{app.name}</div>
                      <div className="text-sm text-muted-foreground">{app.cost}</div>
                    </div>
                    <div className={`px-2 py-1 rounded text-xs ${
                      app.impact === 'High' ? 'bg-red-100 text-red-800' :
                      app.impact === 'Medium' ? 'bg-yellow-100 text-yellow-800' :
                      'bg-green-100 text-green-800'
                    }`}>
                      {app.impact} Impact
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </MainLayout>
  );
};

export default AppEconomics;
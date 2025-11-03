import { MainLayout } from "@/components/Layout/MainLayout";
import { KPICard } from "@/components/Dashboard/KPICard";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

const Forecast = () => {
  const forecastData = [
    { name: "Current Trend", value: 60, color: "#8b5cf6" },
    { name: "Optimized", value: 25, color: "#10b981" },
    { name: "Conservative", value: 15, color: "#f59e0b" }
  ];

  return (
    <MainLayout>
      <div className="space-y-6">
        <div className="mb-6">
          <h1 className="text-3xl font-bold mb-2">Cost Forecast</h1>
          <p className="text-muted-foreground">Predict future cloud spend with AI-powered forecasting</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <KPICard title="30-Day Forecast" value="$78.2K" trend="up" />
          <KPICard title="90-Day Forecast" value="$245K" trend="up" />
          <KPICard title="Forecast Accuracy" value="94%" percentage={94} type="gauge" />
          <KPICard title="Budget Variance" value="-3.2%" trend="down" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <KPICard title="Forecast Scenarios" type="donut" data={forecastData} />
          
          <Card>
            <CardHeader>
              <CardTitle>Key Forecast Drivers</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {[
                  { driver: "Seasonal Traffic", impact: "+12%", confidence: "High" },
                  { driver: "New ML Workloads", impact: "+8%", confidence: "Medium" },
                  { driver: "Commitment Renewals", impact: "-15%", confidence: "High" },
                  { driver: "Storage Growth", impact: "+5%", confidence: "Medium" }
                ].map((item, index) => (
                  <div key={index} className="flex items-center justify-between p-3 border rounded-lg">
                    <div>
                      <div className="font-medium text-sm">{item.driver}</div>
                      <div className="text-xs text-muted-foreground">{item.confidence} confidence</div>
                    </div>
                    <div className="text-sm font-medium">{item.impact}</div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Forecast Actions</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <Button 
                variant="outline" 
                className="h-20 flex-col"
                onClick={() => window.location.href = "/what-if"}
              >
                <span className="font-medium">What-If Analysis</span>
                <span className="text-xs text-muted-foreground">Model different scenarios</span>
              </Button>
              <Button variant="outline" className="h-20 flex-col">
                <span className="font-medium">Budget Planning</span>
                <span className="text-xs text-muted-foreground">Set budget alerts</span>
              </Button>
              <Button variant="outline" className="h-20 flex-col">
                <span className="font-medium">Export Forecast</span>
                <span className="text-xs text-muted-foreground">Download forecast data</span>
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </MainLayout>
  );
};

export default Forecast;
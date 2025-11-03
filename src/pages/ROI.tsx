import { MainLayout } from "@/components/Layout/MainLayout";
import { KPICard } from "@/components/Dashboard/KPICard";

const ROI = () => {
  const savingsData = [
    { name: "Realized", value: 68, color: "#10b981" },
    { name: "In Progress", value: 22, color: "#f59e0b" },
    { name: "Planned", value: 10, color: "#6b7280" }
  ];

  return (
    <MainLayout>
      <div className="space-y-6">
        <div className="mb-6">
          <h1 className="text-3xl font-bold mb-2">Return on Investment</h1>
          <p className="text-muted-foreground">Track savings realization and ROI from optimization efforts</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <KPICard
            title="Total Savings YTD"
            value="$247K"
            trend="up"
          />
          <KPICard
            title="Monthly Run Rate"
            value="$28K"
            trend="up"
          />
          <KPICard
            title="ROI Percentage"
            value="340%"
            trend="up"
          />
          <KPICard
            title="Payback Period"
            value="3.2 months"
            trend="down"
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <KPICard
            title="Savings Pipeline Status"
            type="donut"
            data={savingsData}
          />
          
          <KPICard
            title="Top Savings Categories"
          >
            <div className="space-y-3">
              {[
                { category: "Rightsizing", amount: "$156K", percentage: 63 },
                { category: "Reserved Instances", amount: "$67K", percentage: 27 },
                { category: "Storage Optimization", amount: "$24K", percentage: 10 }
              ].map((item, index) => (
                <div key={index} className="space-y-1">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">{item.category}</span>
                    <span className="font-medium">{item.amount}</span>
                  </div>
                  <div className="w-full bg-muted rounded-full h-2">
                    <div 
                      className="bg-primary h-2 rounded-full" 
                      style={{ width: `${item.percentage}%` }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>
          </KPICard>
        </div>
      </div>
    </MainLayout>
  );
};

export default ROI;
import { MainLayout } from "@/components/Layout/MainLayout";
import { KPICard } from "@/components/Dashboard/KPICard";

const AppEfficiency = () => {
  const utilizationData = [
    { name: "Optimal", value: 45, color: "#10b981" },
    { name: "Underutilized", value: 35, color: "#f59e0b" },
    { name: "Idle", value: 20, color: "#ef4444" }
  ];

  return (
    <MainLayout>
      <div className="space-y-6">
        <div className="mb-6">
          <h1 className="text-3xl font-bold mb-2">Application Efficiency</h1>
          <p className="text-muted-foreground">Monitor resource utilization and identify optimization opportunities</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <KPICard
            title="Average CPU Utilization"
            value="67"
            percentage={67}
            type="gauge"
          />
          <KPICard
            title="Memory Efficiency"
            value="72"
            percentage={72}
            type="gauge"
          />
          <KPICard
            title="Network Utilization"
            value="54"
            percentage={54}
            type="gauge"
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <KPICard
            title="Resource Utilization Distribution"
            type="donut"
            data={utilizationData}
          />
          
          <KPICard
            title="Idle Resources Found"
            value="24"
          >
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-sm">EC2 Instances</span>
                <span className="font-medium">18</span>
              </div>
              <div className="w-full bg-muted rounded-full h-2">
                <div className="bg-orange-500 h-2 rounded-full" style={{ width: "75%" }}></div>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm">RDS Instances</span>
                <span className="font-medium">6</span>
              </div>
              <div className="w-full bg-muted rounded-full h-2">
                <div className="bg-red-500 h-2 rounded-full" style={{ width: "25%" }}></div>
              </div>
            </div>
          </KPICard>
        </div>
      </div>
    </MainLayout>
  );
};

export default AppEfficiency;
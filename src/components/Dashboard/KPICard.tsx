import { ReactNode } from "react";
import { PieChart, Pie, Cell, ResponsiveContainer } from "recharts";

interface KPICardProps {
  title: string;
  value?: string | number;
  percentage?: number;
  trend?: "up" | "down" | "stable";
  type?: "donut" | "gauge" | "simple";
  data?: Array<{ name: string; value: number; color: string }>;
  children?: ReactNode;
}

export const KPICard = ({ 
  title, 
  value, 
  percentage, 
  trend, 
  type = "simple", 
  data,
  children 
}: KPICardProps) => {
  const renderChart = () => {
    if (type === "donut" && data) {
      return (
        <div className="flex items-start justify-between gap-4">
          <div className="w-40 h-40 min-w-40 min-h-40 flex-shrink-0">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={data}
                  cx="50%"
                  cy="50%"
                  innerRadius={50}
                  outerRadius={75}
                  paddingAngle={3}
                  dataKey="value"
                  startAngle={90}
                  endAngle={450}
                >
                  {data.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} stroke="none" />
                  ))}
                </Pie>
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="flex-1 space-y-3 min-w-0">
            {data.map((item, index) => (
              <div key={index} className="flex items-center justify-between text-sm">
                <div className="flex items-center min-w-0 flex-1">
                  <div 
                    className="w-3 h-3 rounded-full mr-3 flex-shrink-0"
                    style={{ backgroundColor: item.color }}
                  />
                  <span className="text-muted-foreground truncate">{item.name}</span>
                </div>
                <span className="font-medium text-foreground ml-2">{item.value}%</span>
              </div>
            ))}
          </div>
        </div>
      );
    }

    if (type === "gauge" && percentage !== undefined) {
      const gaugeAngle = (percentage / 100) * 180;
      return (
        <div className="flex items-center justify-between">
          <div className="relative w-24 h-12 mx-auto">
            <div className="absolute inset-0 bg-muted rounded-t-full"></div>
            <div 
              className="absolute bottom-0 left-1/2 w-1 h-10 bg-primary origin-bottom rounded-full"
              style={{ transform: `translateX(-2px) rotate(${gaugeAngle - 90}deg)` }}
            />
            <div className="absolute bottom-0 left-1/2 w-3 h-3 bg-primary rounded-full transform -translate-x-1/2"></div>
            <div className="absolute top-0 left-0 text-xs text-muted-foreground">0%</div>
            <div className="absolute top-0 right-0 text-xs text-muted-foreground">100%</div>
          </div>
          <div className="ml-4">
            <div className="text-sm text-muted-foreground">Accuracy Score</div>
            <div className="text-lg font-bold">{percentage}%</div>
          </div>
        </div>
      );
    }

    return null;
  };

  return (
    <div className="finops-card interactive-hover fade-in h-full">
      <div className="mb-4">
        <h3 className="text-sm font-medium text-muted-foreground mb-1">{title}</h3>
        {value && (
          <div className="text-2xl font-bold">
            {value}
            {percentage && <span className="text-lg ml-1">{percentage}%</span>}
          </div>
        )}
      </div>
      
      <div className="flex-1">
        {renderChart()}
      </div>
      
      {children && (
        <div className="mt-4">
          {children}
        </div>
      )}
      
      {trend && (
        <div className={`text-xs mt-2 ${
          trend === "up" ? "text-success" : 
          trend === "down" ? "text-destructive" : 
          "text-muted-foreground"
        }`}>
          {trend === "up" ? "↗ Improving" : 
           trend === "down" ? "↘ Declining" : 
           "→ Stable"}
        </div>
      )}
    </div>
  );
};
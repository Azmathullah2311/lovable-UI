import { NavLink, useLocation } from "react-router-dom";
import { 
  BarChart3, 
  Search, 
  Lightbulb, 
  Zap, 
  Calendar,
  ChevronRight,
  Settings,
  Home,
  Brain
} from "lucide-react";
import { 
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarTrigger,
  useSidebar,
} from "@/components/ui/sidebar";
import { cn } from "@/lib/utils";

const navigationItems = [
  {
    title: "Dashboards",
    icon: Home,
    items: [
      { title: "Executive Overview", href: "/" },
      { title: "Cost Management", href: "/cost-management" },
      { title: "Graph-Driven FinOps", href: "/graph-finops" },
      { title: "Application Economics", href: "/app-economics" },
      { title: "Application Efficiency", href: "/app-efficiency" },
      { title: "ROI", href: "/roi" }
    ]
  },
  {
    title: "Explorers", 
    icon: Search,
    items: [
      { title: "Spend", href: "/spend" },
      { title: "Utilization", href: "/utilization" },
      { title: "Commitment Coverage", href: "/commitments" },
      { title: "Storage & Data Movement", href: "/storage" },
      { title: "Egress/Cross-AZ", href: "/egress" },
      { title: "Observability Cost", href: "/observability" },
      { title: "HA/DR Premium", href: "/ha-dr" },
      { title: "Query Plans", href: "/query-plans" },
      { title: "Tag Debt", href: "/tag-debt" }
    ]
  },
  {
    title: "Advisors",
    icon: Lightbulb,
    items: [
      { title: "Rightsizing", href: "/rightsizing" },
      { title: "Code Optimization", href: "/code-optimization" },
      { title: "Cost Optimization", href: "/cost-optimization" },
      { title: "Performance", href: "/performance" }
    ]
  },
  {
    title: "Automation",
    icon: Zap,
    items: [
      { title: "Auto-tagging", href: "/auto-tagging" },
      { title: "Auto-shutdown", href: "/auto-shutdown" },
      { title: "One-click Rightsizing", href: "/one-click-rightsizing" },
      { title: "Policy Simulation", href: "/policy-simulation" },
      { title: "Agent PRs", href: "/agent-prs" }
    ]
  },
  {
    title: "Planning",
    icon: Calendar,
    items: [
      { title: "Forecast", href: "/forecast" },
      { title: "What-If Simulator", href: "/what-if" },
      { title: "Savings Pipeline", href: "/savings-pipeline" },
      { title: "Benefit Realization", href: "/benefit-realization" }
    ]
  }
];

export const AppSidebar = () => {
  const { state } = useSidebar();
  const location = useLocation();
  const currentPath = location.pathname;

  const isActive = (path: string) => currentPath === path;
  const hasActiveChild = (items: { href: string }[]) => 
    items.some(item => isActive(item.href));

  return (
    <Sidebar 
      collapsible="icon"
      className={state === "collapsed" ? "w-16" : "w-64"}
    >
      <SidebarContent>
        {/* Header */}
        <div className="p-4 border-b border-border">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
              <BarChart3 className="w-5 h-5 text-primary-foreground" />
            </div>
            {state !== "collapsed" && (
              <div>
                <h1 className="font-bold text-lg">Smart Spend AI</h1>
                <p className="text-xs text-muted-foreground">FinOps Console</p>
              </div>
            )}
          </div>
        </div>

        {/* Navigation Groups */}
        {navigationItems.map((section) => {
          const IconComponent = section.icon;
          
          return (
            <SidebarGroup key={section.title}>
              <SidebarGroupLabel className="flex items-center gap-2 px-2">
                <IconComponent className="w-4 h-4" />
                {state !== "collapsed" && section.title}
              </SidebarGroupLabel>
              <SidebarGroupContent>
                <SidebarMenu>
                  {section.items.map((item) => (
                    <SidebarMenuItem key={item.href}>
                      <SidebarMenuButton asChild>
                        <NavLink
                          to={item.href}
                          className={({ isActive }) => cn(
                            "flex items-center gap-2 px-2 py-1.5 text-sm rounded-md transition-colors",
                            isActive 
                              ? "bg-primary/10 text-primary font-medium" 
                              : "text-muted-foreground hover:bg-muted hover:text-foreground"
                          )}
                        >
                          {state !== "collapsed" && item.title}
                        </NavLink>
                      </SidebarMenuButton>
                    </SidebarMenuItem>
                  ))}
                </SidebarMenu>
              </SidebarGroupContent>
            </SidebarGroup>
          );
        })}

        {/* Settings */}
        <SidebarGroup className="mt-auto">
          <SidebarGroupContent>
            <SidebarMenu>
              <SidebarMenuItem>
                <SidebarMenuButton asChild>
                  <NavLink to="/settings" className="flex items-center gap-2 px-2 py-1.5">
                    <Settings className="w-4 h-4" />
                    {state !== "collapsed" && "Settings"}
                  </NavLink>
                </SidebarMenuButton>
              </SidebarMenuItem>
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
    </Sidebar>
  );
};
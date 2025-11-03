import { MainLayout } from "@/components/Layout/MainLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";

const AutoTagging = () => {
  const tagPolicies = [
    { policy: "Environment", compliance: 85, missing: 24, status: "active" },
    { policy: "Cost Center", compliance: 92, missing: 12, status: "active" },
    { policy: "Owner", compliance: 78, missing: 35, status: "active" },
    { policy: "Project", compliance: 67, missing: 48, status: "inactive" },
  ];

  return (
    <MainLayout>
      <div className="space-y-6">
        <div className="mb-6">
          <h1 className="text-3xl font-bold mb-2">Auto-tagging</h1>
          <p className="text-muted-foreground">Automatically apply and enforce resource tagging policies</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-muted-foreground">Tag Compliance</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">81%</div>
              <div className="text-xs text-muted-foreground mt-1">↗ +5% this month</div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-muted-foreground">Resources Tagged</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">1,247</div>
              <div className="text-xs text-muted-foreground mt-1">of 1,540 total</div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-muted-foreground">Missing Tags</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">119</div>
              <div className="text-xs text-destructive mt-1">↘ -12 this week</div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-muted-foreground">Auto-Tagged Today</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">23</div>
              <div className="text-xs text-success mt-1">resources</div>
            </CardContent>
          </Card>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Tagging Policies</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {tagPolicies.map((policy, index) => (
                <div key={index} className="flex items-center justify-between p-4 border rounded-lg">
                  <div className="flex items-center gap-4">
                    <Switch 
                      checked={policy.status === 'active'} 
                      id={`policy-${index}`}
                    />
                    <div>
                      <Label htmlFor={`policy-${index}`} className="font-medium">
                        {policy.policy}
                      </Label>
                      <div className="text-sm text-muted-foreground">
                        {policy.compliance}% compliance • {policy.missing} missing tags
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Badge variant={policy.status === 'active' ? 'default' : 'secondary'}>
                      {policy.status}
                    </Badge>
                    <Button variant="outline" size="sm">
                      Configure
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Auto-tagging Actions</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <Button variant="outline" className="h-20 flex-col">
                <span className="font-medium">Bulk Tag Resources</span>
                <span className="text-xs text-muted-foreground">Apply tags to multiple resources</span>
              </Button>
              <Button variant="outline" className="h-20 flex-col">
                <span className="font-medium">Policy Simulation</span>
                <span className="text-xs text-muted-foreground">Preview tagging changes</span>
              </Button>
              <Button variant="outline" className="h-20 flex-col">
                <span className="font-medium">Compliance Report</span>
                <span className="text-xs text-muted-foreground">Export tagging compliance</span>
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </MainLayout>
  );
};

export default AutoTagging;
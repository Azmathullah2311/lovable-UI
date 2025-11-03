import { useState } from "react";
import { Search, Filter, Mail, Phone, Wrench, Bolt, ChevronDown } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

interface WorklistItem {
  id: string;
  recommendation: string;
  status: "Open" | "In Progress" | "Closed";
  category: string;
  createdDate: string;
  contactType: "Email" | "Call" | "Automation" | "Manual";
  ageing: number;
  priority: "High" | "Medium" | "Low";
  owner: string;
  team: string;
  sentiment: "positive" | "neutral" | "negative";
}

const mockData: WorklistItem[] = [
  {
    id: "FINOPS00000587",
    recommendation: "Rightsizing EC2 instances in prod environment",
    status: "Open",
    category: "Rightsizing",
    createdDate: "07/13/2025",
    contactType: "Automation",
    ageing: 1,
    priority: "High",
    owner: "john.stewart",
    team: "Infrastructure & Platform",
    sentiment: "positive"
  },
  {
    id: "FINOPS00000562", 
    recommendation: "Optimize storage costs for dev workloads",
    status: "Open",
    category: "Storage Optimization",
    createdDate: "07/26/2025",
    contactType: "Manual",
    ageing: 1,
    priority: "High",
    owner: "jane.nelson",
    team: "Development & Engineering",
    sentiment: "negative"
  },
  {
    id: "FINOPS00000334",
    recommendation: "Review commitment coverage gaps",
    status: "Open", 
    category: "Commitments",
    createdDate: "07/26/2025",
    contactType: "Email",
    ageing: 1,
    priority: "High",
    owner: "chris.johnson",
    team: "FinOps & Procurement",
    sentiment: "positive"
  }
];

export const WorklistTable = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [data] = useState(mockData);

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case "High": return "priority-dot-high";
      case "Medium": return "priority-dot-medium";
      case "Low": return "priority-dot-low";
      default: return "priority-dot-medium";
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Open": return "status-high";
      case "In Progress": return "status-medium";
      case "Closed": return "status-low";
      default: return "status-medium";
    }
  };

  const getContactIcon = (type: string) => {
    switch (type) {
      case "Email": return <Mail className="w-4 h-4" />;
      case "Call": return <Phone className="w-4 h-4" />;
      case "Automation": return <Wrench className="w-4 h-4" />;
      case "Manual": return <Bolt className="w-4 h-4" />;
      default: return <Mail className="w-4 h-4" />;
    }
  };

  const getSentimentEmoji = (sentiment: string) => {
    switch (sentiment) {
      case "positive": return "😊";
      case "negative": return "😞";
      default: return "😐";
    }
  };

  const filteredData = data.filter(item =>
    item.recommendation.toLowerCase().includes(searchTerm.toLowerCase()) ||
    item.owner.toLowerCase().includes(searchTerm.toLowerCase()) ||
    item.team.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="finops-card">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-4">
          <h2 className="text-xl font-semibold">Optimization Worklist</h2>
          <div className="flex items-center gap-2">
            <div className="flex items-center gap-1">
              <div className="priority-dot-high"></div>
              <span className="text-sm text-muted-foreground">High Priority</span>
            </div>
            <div className="flex items-center gap-1">
              <div className="priority-dot-medium"></div>
              <span className="text-sm text-muted-foreground">Medium Priority</span>
            </div>
            <div className="flex items-center gap-1">
              <div className="priority-dot-low"></div>
              <span className="text-sm text-muted-foreground">Low Priority</span>
            </div>
          </div>
        </div>
        
        <div className="flex items-center gap-2">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
            <Input 
              placeholder="Search"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10 w-64"
            />
          </div>
          <Button variant="outline" size="sm">
            <Filter className="w-4 h-4" />
          </Button>
        </div>
      </div>

      {/* Table */}
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b">
              <th className="text-left py-3 px-2 font-medium text-muted-foreground">Recommendation</th>
              <th className="text-left py-3 px-2 font-medium text-muted-foreground">Status</th>
              <th className="text-left py-3 px-2 font-medium text-muted-foreground">Category</th>
              <th className="text-left py-3 px-2 font-medium text-muted-foreground">Created Date</th>
              <th className="text-left py-3 px-2 font-medium text-muted-foreground">Contact Type</th>
              <th className="text-left py-3 px-2 font-medium text-muted-foreground">Ageing</th>
              <th className="text-left py-3 px-2 font-medium text-muted-foreground">Priority</th>
              <th className="text-left py-3 px-2 font-medium text-muted-foreground">Owner</th>
              <th className="text-left py-3 px-2 font-medium text-muted-foreground">Team</th>
              <th className="text-left py-3 px-2 font-medium text-muted-foreground">Sentiment</th>
            </tr>
          </thead>
          <tbody>
            {filteredData.map((item) => (
              <tr key={item.id} className="border-b hover:bg-muted/30 transition-colors">
                <td className="py-3 px-2">
                  <div className="flex items-center gap-2">
                    <div className={getPriorityColor(item.priority)}></div>
                    <div>
                      <div className="font-medium text-sm">{item.id}</div>
                      <div className="text-sm text-muted-foreground">{item.recommendation}</div>
                    </div>
                  </div>
                </td>
                <td className="py-3 px-2">
                  <Badge variant="outline" className={getStatusColor(item.status)}>
                    {item.status}
                  </Badge>
                </td>
                <td className="py-3 px-2 text-sm">{item.category}</td>
                <td className="py-3 px-2 text-sm">{item.createdDate}</td>
                <td className="py-3 px-2">
                  <div className="flex items-center gap-2">
                    {getContactIcon(item.contactType)}
                    <span className="text-sm">{item.contactType}</span>
                  </div>
                </td>
                <td className="py-3 px-2 text-sm">{item.ageing}</td>
                <td className="py-3 px-2">
                  <span className={`text-sm font-medium ${
                    item.priority === "High" ? "text-red-600" :
                    item.priority === "Medium" ? "text-orange-600" :
                    "text-green-600"
                  }`}>
                    {item.priority}
                  </span>
                </td>
                <td className="py-3 px-2 text-sm">{item.owner}</td>
                <td className="py-3 px-2 text-sm">{item.team}</td>
                <td className="py-3 px-2 text-center">
                  <span className="text-lg">{getSentimentEmoji(item.sentiment)}</span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};
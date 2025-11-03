import { useState } from "react";
import { Send, Mic, Sparkles, TrendingDown, TrendingUp, DollarSign, Zap, X, ChevronDown, Bot, User, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Badge } from "@/components/ui/badge";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";

const quickActions = [
  "What's driving our 23% unjustified cost?",
  "How can we improve our 76% tag accuracy?",
  "Why are 18% of resources idle or under-utilized?",
  "What RI opportunities can increase our 35% savings coverage?",
  "Which top-5 services represent 68% of our spend?",
  "How accurate is our $2.7M forecast vs $2.4M actual?",
  "What specific actions can realize our $420K potential savings?"
];

const costManagementQuestions = [
  "How can we improve cost visibility across projects and teams?",
  "What's our cost per customer and how can we optimize unit economics?",
  "Which resources are underutilized and wasting money?",
  "How accurate is our forecasting and budget adherence?",
  "What optimization opportunities exist for rightsizing and commitments?",
  "Are there any cost anomalies we should investigate?",
  "What percentage of our spend is covered by discounts?",
  "How compliant are we with governance and tagging policies?"
];

const quickActionCards = [
  { icon: DollarSign, label: "Cost Analysis", color: "from-blue-500 to-blue-600", action: "Analyze my cost trends" },
  { icon: TrendingUp, label: "Optimization", color: "from-purple-500 to-purple-600", action: "Find optimization opportunities" },
  { icon: Zap, label: "Quick Insights", color: "from-green-500 to-green-600", action: "Show me quick insights" },
  { icon: TrendingDown, label: "Savings", color: "from-orange-500 to-orange-600", action: "What can I save money on?" }
];

const mockInsights = [
  {
    id: 1,
    type: "cost_spike",
    title: "EC2 spend increased 23% this week",
    description: "Unusual activity in us-east-1 region for ML training workloads",
    savings: "$12,400",
    icon: TrendingUp,
    severity: "high"
  },
  {
    id: 2,
    type: "rightsizing",
    title: "18 EC2 instances underutilized",
    description: "Average CPU usage < 15% over 14 days",
    savings: "$8,200/mo",
    icon: TrendingDown,
    severity: "medium"
  },
  {
    id: 3,
    type: "commitment",
    title: "RI coverage gap identified",
    description: "Steady-state compute could save 35% with 1-year commitment", 
    savings: "$15,600/mo",
    icon: DollarSign,
    severity: "medium"
  }
];

interface Message {
  id: number;
  type: 'user' | 'assistant';
  content: string;
  timestamp: Date;
  insights?: typeof mockInsights;
}

interface AssistantPanelProps {
  onToggle?: () => void;
  dashboardType?: 'executive' | 'cost-management';
}

export const AssistantPanel = ({ onToggle, dashboardType = 'executive' }: AssistantPanelProps) => {
  const [query, setQuery] = useState("");
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 1,
      type: 'assistant',
      content: "👋 Hello! I'm your Smart Spend Assistant powered by AI. I can help you optimize costs, analyze spending patterns, and find savings opportunities. What would you like to explore?",
      timestamp: new Date()
    }
  ]);
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!query.trim()) return;
    
    const userMessage: Message = {
      id: Date.now(),
      type: 'user',
      content: query,
      timestamp: new Date()
    };
    
    setMessages(prev => [...prev, userMessage]);
    setQuery("");
    setIsLoading(true);
    
    // Simulate AI processing
    setTimeout(() => {
      const assistantMessage: Message = {
        id: Date.now() + 1,
        type: 'assistant',
        content: getSmartResponse(query),
        timestamp: new Date(),
        insights: query.toLowerCase().includes('cost') || query.toLowerCase().includes('spike') ? mockInsights : undefined
      };
      
      setMessages(prev => [...prev, assistantMessage]);
      setIsLoading(false);
    }, 1500);
  };

  const getSmartResponse = (query: string): string => {
    const q = query.toLowerCase();
    
    // Check if question is within scope (cost and usage related)
    const costUsageKeywords = ['cost', 'spend', 'budget', 'saving', 'idle', 'utiliz', 'tag', 'forecast', 'ri', 'reserved', 'instance', 'discount', 'unjustified', 'optimize', 'efficient'];
    const isInScope = costUsageKeywords.some(keyword => q.includes(keyword));
    
    if (!isInScope) {
      return "I'm sorry, but that question is not within my scope. I can only help with cost optimization, usage analysis, budget management, and cloud financial operations. Please ask about spending patterns, resource utilization, or cost savings opportunities.";
    }
    
    // Answer based on actual dashboard KPIs
    if (q.includes('unjustified') || q.includes('23%')) {
      return "Based on your current dashboard data, 23% of your total spend ($552K out of $2.4M) is classified as unjustified cost. This is primarily driven by: (1) Over-provisioned EC2 instances in production environments, (2) Unused EBS volumes and snapshots, (3) Idle load balancers and NAT gateways. The main contributors are in us-east-1 and eu-west-1 regions. I recommend starting with rightsizing the top 10 high-cost, low-utilization instances.";
    }
    
    if (q.includes('tag') || q.includes('76%') || q.includes('accuracy')) {
      return "Your current tag accuracy is 76%, which means 24% of resources lack proper cost allocation tags. This affects $576K in monthly spend that cannot be properly attributed to business units. The biggest gaps are: (1) EC2 instances missing 'Environment' and 'Owner' tags, (2) S3 buckets without 'Project' tags, (3) RDS instances lacking 'CostCenter' tags. Improving to 95% accuracy would enable better cost allocation and chargeback.";
    }
    
    if (q.includes('idle') || q.includes('18%') || q.includes('under')) {
      return "18% of your resources ($432K monthly) are idle or under-utilized based on the last 30 days: (1) 45 EC2 instances with <5% CPU utilization, (2) 23 RDS instances with <10% connection usage, (3) 12 load balancers with minimal traffic, (4) 156 EBS volumes unattached. Immediate action on the top 20 idle resources could save $89K/month with zero business impact.";
    }
    
    if (q.includes('ri') || q.includes('reserved') || q.includes('35%') || q.includes('coverage')) {
      return "Your Reserved Instance and Savings Plan coverage is currently 35%, leaving significant on-demand spend exposed. Analysis shows: (1) $890K/month in steady-state EC2 and RDS workloads eligible for 1-year commitments, (2) Potential 40-60% savings on covered workloads, (3) Recommended additional $445K in RI purchases for $178K monthly savings. Focus on us-east-1 m5.large and r5.xlarge instances first.";
    }
    
    if (q.includes('top') || q.includes('68%') || q.includes('services')) {
      return "Your top 5 services represent 68% ($1.63M) of total spend: (1) EC2: $720K (30%) - mostly m5/r5 instances, (2) RDS: $384K (16%) - Aurora and PostgreSQL, (3) S3: $288K (12%) - standard storage, (4) Data Transfer: $144K (6%) - inter-region and internet, (5) ELB: $96K (4%) - application load balancers. EC2 optimization should be your primary focus.";
    }
    
    if (q.includes('forecast') || q.includes('2.7m') || q.includes('2.4m') || q.includes('accurate')) {
      return "Your forecast shows $2.7M projected vs $2.4M actual spend, indicating a +12.5% variance. This suggests: (1) Under-forecasting of EC2 auto-scaling during peak periods, (2) Unplanned RDS storage growth, (3) Higher than expected data transfer costs. The forecast model needs adjustment for seasonal patterns and growth trends. Current 3-month accuracy is 87.5%.";
    }
    
    if (q.includes('potential') || q.includes('420k') || q.includes('realize')) {
      return "Your $420K potential savings breakdown: (1) $189K from rightsizing idle/underutilized resources (45%), (2) $126K from Reserved Instance purchases (30%), (3) $63K from storage optimization and cleanup (15%), (4) $42K from network optimization (10%). Quick wins: Start with the 20 highest-cost idle instances for $89K immediate savings, then proceed with RI analysis for long-term commitments.";
    }
    
    return "I can help you with cost optimization, rightsizing recommendations, commitment analysis, and usage patterns based on your current dashboard data. What specific cost or usage metric would you like me to analyze?";
  };

  const handleQuickAction = (action: string) => {
    setQuery(action);
    handleSubmit({ preventDefault: () => {} } as React.FormEvent);
  };

  return (
    <div className="h-full flex flex-col bg-background border-l border-border">
      {/* Header */}
      <div className="p-4 border-b border-border">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-primary rounded-lg">
              <Sparkles className="h-5 w-5 text-primary-foreground" />
            </div>
            <div>
              <h2 className="text-lg font-semibold">Smart Spend Assistant</h2>
              <div className="flex items-center gap-2 mt-1">
                <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                <span className="text-xs text-muted-foreground">AI-Powered • Online</span>
              </div>
            </div>
          </div>
          {onToggle && (
            <Button 
              variant="ghost" 
              size="sm" 
              onClick={onToggle}
              className="h-8 w-8 p-0"
            >
              <X className="h-4 w-4" />
            </Button>
          )}
        </div>
      </div>

      {/* Quick Questions Dropdown */}
      <div className="p-4 border-b border-border">
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button 
              variant="outline" 
              className="w-full justify-between"
            >
              <span className="text-sm">Quick questions...</span>
              <ChevronDown className="w-4 h-4" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent className="w-80" align="start">
            {(dashboardType === 'cost-management' ? costManagementQuestions : quickActions).map((action, index) => (
                <DropdownMenuItem 
                  key={index}
                  onClick={() => handleQuickAction(action)}
                  className="cursor-pointer py-3 px-4"
              >
                <span className="text-sm">{action}</span>
              </DropdownMenuItem>
            ))}
          </DropdownMenuContent>
        </DropdownMenu>
      </div>

      {/* Messages Area */}
      <ScrollArea className="flex-1 p-4">
        <div className="space-y-4">
          {messages.map((message) => (
            <div key={message.id} className={`flex gap-3 ${message.type === 'user' ? 'justify-end' : 'justify-start'}`}>
              {message.type === 'assistant' && (
                <div className="flex-shrink-0 w-8 h-8 bg-primary rounded-full flex items-center justify-center">
                  <Bot className="h-4 w-4 text-primary-foreground" />
                </div>
              )}
              
              <div
                className={`max-w-[85%] p-3 rounded-lg ${
                  message.type === 'user'
                    ? "bg-primary text-primary-foreground"
                    : "bg-muted"
                }`}
              >
                <p className="text-sm leading-relaxed">{message.content}</p>
                
                {message.insights && (
                  <div className="mt-3 space-y-2">
                    {message.insights.map((insight) => {
                      const IconComponent = insight.icon;
                      return (
                        <div key={insight.id} className="bg-background/50 rounded-lg p-3 border">
                          <div className="flex items-start gap-3">
                            <div className="p-1.5 bg-primary rounded-md">
                              <IconComponent className="w-3 h-3 text-primary-foreground" />
                            </div>
                            <div className="flex-1">
                              <div className="text-sm font-medium">{insight.title}</div>
                              <div className="text-xs text-muted-foreground mt-1">{insight.description}</div>
                              <div className="text-sm font-semibold text-green-600 mt-2">💰 Save: {insight.savings}</div>
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}
                
                <div className="mt-2 text-xs text-muted-foreground">
                  {message.timestamp.toLocaleTimeString([], { 
                    hour: '2-digit', 
                    minute: '2-digit' 
                  })}
                </div>
              </div>
              
              {message.type === 'user' && (
                <div className="flex-shrink-0 w-8 h-8 bg-secondary rounded-full flex items-center justify-center">
                  <User className="h-4 w-4 text-secondary-foreground" />
                </div>
              )}
            </div>
          ))}
          
          {isLoading && (
            <div className="flex gap-3">
              <div className="flex-shrink-0 w-8 h-8 bg-primary rounded-full flex items-center justify-center">
                <Bot className="h-4 w-4 text-primary-foreground" />
              </div>
              <div className="bg-muted p-3 rounded-lg">
                <div className="flex items-center gap-3">
                  <div className="flex gap-1">
                    <div className="w-2 h-2 bg-primary rounded-full animate-bounce" style={{ animationDelay: "0ms" }}></div>
                    <div className="w-2 h-2 bg-primary rounded-full animate-bounce" style={{ animationDelay: "150ms" }}></div>
                    <div className="w-2 h-2 bg-primary rounded-full animate-bounce" style={{ animationDelay: "300ms" }}></div>
                  </div>
                  <span className="text-sm text-muted-foreground">AI is analyzing...</span>
                </div>
              </div>
            </div>
          )}
        </div>
      </ScrollArea>

      {/* Input Form */}
      <div className="p-4 border-t border-border">
        <form onSubmit={handleSubmit} className="flex gap-2">
          <Input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Ask me about your cloud costs..."
            className="flex-1"
            disabled={isLoading}
          />
          <Button 
            type="submit" 
            disabled={isLoading || !query.trim()}
            size="sm"
          >
            <Send className="h-4 w-4" />
          </Button>
        </form>
      </div>
    </div>
  );
};
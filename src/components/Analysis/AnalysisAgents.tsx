import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { X, Brain, TrendingUp, Search, BarChart3, PieChart, LineChart, CheckCircle, Clock, Eye, Target } from "lucide-react";

interface AnalysisAgentsProps {
  onClose: () => void;
}

interface AgentMessage {
  id: number;
  agent: string;
  message: string;
  timestamp: Date;
  type: 'discovery' | 'analysis' | 'insight' | 'recommendation' | 'validation';
  icon: any;
  color: string;
}

const analysisAgents = [
  {
    name: "Data Mining Specialist",
    icon: Search,
    color: "text-cyan-500",
    role: "Deep data discovery and pattern recognition"
  },
  {
    name: "Trend Analyst",
    icon: TrendingUp,
    color: "text-emerald-500",
    role: "Historical patterns and future projections"
  },
  {
    name: "Cost Intelligence Agent",
    icon: Brain,
    color: "text-violet-500",
    role: "Advanced cost modeling and predictions"
  },
  {
    name: "Benchmark Analyzer",
    icon: BarChart3,
    color: "text-amber-500",
    role: "Industry comparisons and best practices"
  },
  {
    name: "Risk Assessment Agent",
    icon: Target,
    color: "text-red-500",
    role: "Financial risk analysis and mitigation"
  },
  {
    name: "Insight Synthesizer",
    icon: Eye,
    color: "text-indigo-500", 
    role: "Cross-domain insight generation and reporting"
  }
];

export const AnalysisAgents = ({ onClose }: AnalysisAgentsProps) => {
  const [messages, setMessages] = useState<AgentMessage[]>([]);
  const [isProcessing, setIsProcessing] = useState(true);
  const [currentPhase, setCurrentPhase] = useState("Initializing Analysis");
  const [progress, setProgress] = useState(0);
  const [completedInsights, setCompletedInsights] = useState<string[]>([]);

  useEffect(() => {
    simulateAnalysisBuilding();
  }, []);

  const simulateAnalysisBuilding = async () => {
    const analysisFlow = [
      {
        agent: "Data Mining Specialist",
        message: "Initiating comprehensive data mining across 247 cloud resources. Scanning 18 months of usage data, cost patterns, and performance metrics. Identifying 43 distinct usage patterns and 12 cost anomalies...",
        type: "discovery" as const,
        delay: 1200,
        progressIncrease: 8
      },
      {
        agent: "Trend Analyst", 
        message: "Historical trend analysis reveals 23% cost increase over last 6 months. Detected seasonal patterns: Q4 spikes (47% above baseline), weekend utilization drops (62% reduction). Forecasting continued 15% monthly growth without intervention.",
        type: "analysis" as const,
        delay: 1800,
        progressIncrease: 12
      },
      {
        agent: "Cost Intelligence Agent",
        message: "Advanced modeling algorithms processing... Identified $180K in hidden costs: Shadow IT resources, orphaned storage, redundant data transfers. ML models predict 34% optimization potential through intelligent scheduling.",  
        type: "insight" as const,
        delay: 2200,
        progressIncrease: 15
      },
      {
        agent: "Data Mining Specialist",
        message: "Deep pattern analysis complete. Cross-correlating usage with business events... Discovery: Development environments running 24/7 during low-activity periods. Database connection pooling inefficiencies detected in 8 services.",
        type: "discovery" as const,
        delay: 1600,
        progressIncrease: 10
      },
      {
        agent: "Benchmark Analyzer",
        message: "Industry benchmark analysis: Your cloud efficiency scores 67/100 (industry avg: 73). Top performers achieve 40% lower costs through: Reserved capacity (23% savings), Multi-AZ optimization (12% savings), Auto-scaling policies (18% savings).",
        type: "analysis" as const,
        delay: 2000,
        progressIncrease: 13
      },
      {
        agent: "Risk Assessment Agent",
        message: "Financial risk assessment complete. High-risk areas identified: Single points of failure ($45K/hour downtime cost), Over-provisioned disaster recovery (300% capacity excess), Compliance gaps in 3 regions requiring immediate attention.",
        type: "insight" as const,
        delay: 1400,
        progressIncrease: 11
      },
      {
        agent: "Trend Analyst",
        message: "Predictive modeling indicates cost trajectory will reach $3.2M annually (+33%) without optimization. However, implementing recommended changes could reduce to $1.8M (-25% from current). ROI timeline: 3.2 months payback period.",
        type: "recommendation" as const,
        delay: 1900,
        progressIncrease: 14
      },
      {
        agent: "Cost Intelligence Agent",
        message: "Advanced cost allocation model reveals hidden dependencies. Marketing campaigns drive 340% compute spike, but provisioning remains constant. Dynamic scaling could save $67K/month during low-demand periods.",
        type: "insight" as const,
        delay: 1300,
        progressIncrease: 9
      },
      {
        agent: "Benchmark Analyzer",
        message: "Competitive analysis shows similar companies achieve 23% better cost efficiency. Key differentiators: Container density optimization, Spot instance utilization (currently 12%, industry best: 45%), Reserved instance coverage optimization.",
        type: "analysis" as const,
        delay: 1700,
        progressIncrease: 12
      },
      {
        agent: "Insight Synthesizer",
        message: "Synthesizing cross-agent findings... Chaithanya Summary: 127 optimization opportunities identified, $847K annual savings potential, 73% confidence score. Priority actions: 1) Auto-scaling deployment 2) Reserved capacity optimization 3) Storage lifecycle policies.",
        type: "validation" as const,
        delay: 2500,
        progressIncrease: 16
      }
    ];

    for (let i = 0; i < analysisFlow.length; i++) {
      const { agent, message, type, delay, progressIncrease } = analysisFlow[i];
      
      // Update phase based on progress
      if (i === 0) setCurrentPhase("Data Mining in Progress");
      else if (i === 2) setCurrentPhase("Pattern Analysis");
      else if (i === 4) setCurrentPhase("Benchmark Comparison");
      else if (i === 6) setCurrentPhase("Risk Assessment");
      else if (i === 8) setCurrentPhase("Insight Generation");
      else if (i === 9) setCurrentPhase("Final Synthesis");

      await new Promise(resolve => setTimeout(resolve, delay));
      
      const agentInfo = analysisAgents.find(a => a.name === agent)!;
      const newMessage: AgentMessage = {
        id: Date.now() + i,
        agent,
        message,
        timestamp: new Date(),
        type,
        icon: agentInfo.icon,
        color: agentInfo.color
      };
      
      setMessages(prev => [...prev, newMessage]);
      setProgress(prev => Math.min(prev + progressIncrease, 100));
      
      // Add completed insights
      if (type === 'insight' || type === 'recommendation' || type === 'validation') {
        const insight = message.split('.')[0] + '.';
        setCompletedInsights(prev => [...prev, insight]);
      }
    }
    
    setIsProcessing(false);
    setCurrentPhase("Analysis Complete");
    setProgress(100);
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
      <Card className="w-[95vw] h-[85vh] max-w-7xl">
        <CardHeader className="flex flex-row items-center justify-between">
          <div>
            <CardTitle className="flex items-center gap-2">
              <Brain className="h-5 w-5 text-violet-500" />
              AI Analysis Agents - Chaithanya Intelligence
            </CardTitle>
            <div className="flex items-center gap-4 mt-2">
              <Badge variant="outline" className="flex items-center gap-1">
                {isProcessing ? <Clock className="h-3 w-3 animate-spin" /> : <CheckCircle className="h-3 w-3" />}
                {currentPhase}
              </Badge>
              <div className="flex items-center gap-2">
                <span className="text-sm text-muted-foreground">Progress:</span>
                <Progress value={progress} className="w-32" />
                <span className="text-sm font-medium">{progress}%</span>
              </div>
            </div>
          </div>
          <Button variant="ghost" size="sm" onClick={onClose}>
            <X className="h-4 w-4" />
          </Button>
        </CardHeader>
        
        <CardContent className="grid grid-cols-3 gap-6 h-[calc(100%-140px)]">
          {/* Agent Discussion */}
          <div className="col-span-2">
            <h3 className="font-medium mb-3">Analysis Discussion</h3>
            <ScrollArea className="h-full border rounded-lg p-4">
              <div className="space-y-4">
                {messages.map((msg) => {
                  const IconComponent = msg.icon;
                  return (
                    <div key={msg.id} className="flex gap-3">
                      <div className={`p-2 rounded-full bg-muted ${msg.color}`}>
                        <IconComponent className="h-4 w-4" />
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <span className="font-medium text-sm">{msg.agent}</span>
                          <Badge variant={
                            msg.type === 'discovery' ? 'secondary' :
                            msg.type === 'analysis' ? 'default' :
                            msg.type === 'insight' ? 'destructive' :
                            msg.type === 'recommendation' ? 'outline' : 'default'
                          } className="text-xs">
                            {msg.type}
                          </Badge>
                          <span className="text-xs text-muted-foreground">
                            {msg.timestamp.toLocaleTimeString()}
                          </span>
                        </div>
                        <p className="text-sm leading-relaxed">{msg.message}</p>
                      </div>
                    </div>
                  );
                })}
                
                {isProcessing && (
                  <div className="flex gap-3">
                    <div className="p-2 rounded-full bg-muted">
                      <Clock className="h-4 w-4 animate-spin text-violet-500" />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <span className="font-medium text-sm">Analysis Engine</span>
                        <span className="text-xs text-muted-foreground">Processing...</span>
                      </div>
                      <p className="text-sm text-muted-foreground">AI agents are building comprehensive analysis...</p>
                    </div>
                  </div>
                )}
              </div>
            </ScrollArea>
          </div>
          
          {/* Agent Status & Results */}
          <div className="space-y-6">
            {/* Agent Status */}
            <div>
              <h3 className="font-medium mb-3">Analysis Agents</h3>
              <div className="space-y-2">
                {analysisAgents.map((agent) => {
                  const IconComponent = agent.icon;
                  const isActive = messages.some(m => m.agent === agent.name);
                  return (
                    <div key={agent.name} className="flex items-center gap-3 p-2 border rounded">
                      <div className={`p-1 rounded-full ${isActive ? 'bg-green-100' : 'bg-muted'}`}>
                        <IconComponent className={`h-3 w-3 ${agent.color}`} />
                      </div>
                      <div className="flex-1">
                        <div className="text-sm font-medium">{agent.name}</div>
                        <div className="text-xs text-muted-foreground">{agent.role}</div>
                      </div>
                      {isActive && <div className="h-2 w-2 bg-green-500 rounded-full animate-pulse"></div>}
                    </div>
                  );
                })}
              </div>
            </div>
            
            {/* Key Insights */}
            <div>
              <h3 className="font-medium mb-3">Key Insights Generated</h3>
              <ScrollArea className="h-48 border rounded-lg p-3">
                <div className="space-y-2">
                  {completedInsights.map((insight, index) => (
                    <div key={index} className="flex items-start gap-2 text-sm">
                      <CheckCircle className="h-4 w-4 text-green-500 mt-0.5 flex-shrink-0" />
                      <span>{insight}</span>
                    </div>
                  ))}
                  {completedInsights.length === 0 && (
                    <p className="text-sm text-muted-foreground">Analysis in progress...</p>
                  )}
                </div>
              </ScrollArea>
            </div>
            
            {/* Final Analysis Results */}
            {!isProcessing && (
              <div className="p-4 bg-violet-50 border border-violet-200 rounded-lg">
                <h4 className="font-medium text-violet-800 mb-2">Analysis Complete</h4>
                <div className="space-y-1 text-sm text-violet-700">
                  <p>✓ 127 optimization opportunities</p>
                  <p>✓ $847K annual savings potential</p>
                  <p>✓ 6 agents collaborated</p>
                  <p>✓ 73% confidence score</p>
                </div>
                <Button size="sm" className="mt-3 w-full" variant="outline">
                  <PieChart className="h-4 w-4 mr-2" />
                  View Full Report
                </Button>
              </div>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  );
};
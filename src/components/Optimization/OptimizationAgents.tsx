import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Badge } from "@/components/ui/badge";
import { X, Cpu, Database, Shield, Zap, CheckCircle, Clock, AlertTriangle } from "lucide-react";

interface OptimizationAgentsProps {
  resourceType: string;
  resourceCount: number;
  potentialSavings: string;
  onClose: () => void;
}

interface AgentMessage {
  id: number;
  agent: string;
  message: string;
  timestamp: Date;
  type: 'analysis' | 'recommendation' | 'action' | 'confirmation';
  icon: any;
  color: string;
}

const agents = [
  {
    name: "Cost Analyzer",
    icon: Cpu,
    color: "text-blue-500",
    role: "Financial impact assessment and cost modeling"
  },
  {
    name: "Performance Monitor", 
    icon: Database,
    color: "text-green-500",
    role: "Resource utilization and performance optimization"
  },
  {
    name: "Security Auditor",
    icon: Shield,
    color: "text-purple-500", 
    role: "Security compliance and risk assessment"
  },
  {
    name: "Action Executor",
    icon: Zap,
    color: "text-orange-500",
    role: "Implementation and execution coordination"
  }
];

export const OptimizationAgents = ({ resourceType, resourceCount, potentialSavings, onClose }: OptimizationAgentsProps) => {
  const [messages, setMessages] = useState<AgentMessage[]>([]);
  const [isProcessing, setIsProcessing] = useState(true);
  const [currentPhase, setCurrentPhase] = useState("Initializing");
  const [completedActions, setCompletedActions] = useState<string[]>([]);

  useEffect(() => {
    simulateAgentDiscussion();
  }, []);

  const simulateAgentDiscussion = async () => {
    const phases = [
      "Analyzing current state",
      "Evaluating optimization strategies", 
      "Assessing security implications",
      "Implementing optimizations",
      "Validation and reporting"
    ];

    const discussionFlow = [
      {
        agent: "Cost Analyzer",
        message: `Initiating analysis of ${resourceCount} ${resourceType}. Current monthly cost impact: ${potentialSavings}. Beginning deep cost structure analysis...`,
        type: "analysis" as const,
        delay: 1000
      },
      {
        agent: "Performance Monitor",
        message: `Detected ${resourceType} with consistently low utilization metrics. CPU usage <15%, Memory usage <20% over 14-day period. Confirming rightsizing opportunity.`,
        type: "analysis" as const,
        delay: 2000
      },
      {
        agent: "Cost Analyzer", 
        message: `Cross-referencing with pricing models. Identified 3 optimization paths: 1) Downsize to smaller instances (40% cost reduction), 2) Schedule-based scaling (25% reduction), 3) Reserved instance conversion (15% additional savings).`,
        type: "recommendation" as const,
        delay: 1500
      },
      {
        agent: "Security Auditor",
        message: `Reviewing security posture for proposed changes. Checking compliance requirements, network security groups, and access patterns. No security violations detected for recommended optimizations.`,
        type: "analysis" as const,
        delay: 2000
      },
      {
        agent: "Performance Monitor",
        message: `Running workload pattern analysis... Peak usage windows identified: 9AM-5PM EST. Recommending auto-scaling configuration with 50% baseline capacity and burst scaling to handle peak loads.`,
        type: "recommendation" as const,
        delay: 1800
      },
      {
        agent: "Action Executor",
        message: `Optimization plan approved. Beginning implementation sequence: 1) Creating AMI backups, 2) Configuring auto-scaling groups, 3) Implementing gradual instance transitions.`,
        type: "action" as const,
        delay: 1200
      },
      {
        agent: "Security Auditor",
        message: `Monitoring security during transition. All security policies maintained. Access controls verified. Compliance status: ✓ SOC2, ✓ GDPR, ✓ HIPAA requirements satisfied.`,
        type: "confirmation" as const,
        delay: 1500
      },
      {
        agent: "Performance Monitor",
        message: `Performance metrics stable during optimization. Latency impact <2ms, zero downtime achieved. Application performance maintained while reducing resource footprint by 45%.`,
        type: "confirmation" as const,
        delay: 1800
      },
      {
        agent: "Cost Analyzer",
        message: `Optimization complete! Monthly savings achieved: ${potentialSavings}. ROI: 340% over 12 months. Recommended monitoring: Weekly cost reviews, quarterly optimization audits.`,
        type: "confirmation" as const,
        delay: 1000
      },
      {
        agent: "Action Executor",
        message: `All optimizations successfully deployed. 🎉 Summary: ${resourceCount} resources optimized, ${potentialSavings}/month saved, 0 incidents, 100% uptime maintained. Monitoring activated.`,
        type: "confirmation" as const,
        delay: 1200
      }
    ];

    for (let i = 0; i < discussionFlow.length; i++) {
      const { agent, message, type, delay } = discussionFlow[i];
      
      // Update phase
      if (i === 0) setCurrentPhase("Analyzing current state");
      else if (i === 2) setCurrentPhase("Evaluating optimization strategies");
      else if (i === 3) setCurrentPhase("Assessing security implications");
      else if (i === 5) setCurrentPhase("Implementing optimizations");
      else if (i === 8) setCurrentPhase("Validation and reporting");

      await new Promise(resolve => setTimeout(resolve, delay));
      
      const agentInfo = agents.find(a => a.name === agent)!;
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
      
      // Add completed actions
      if (type === 'action' || type === 'confirmation') {
        const action = message.split('.')[0] + '.';
        setCompletedActions(prev => [...prev, action]);
      }
    }
    
    setIsProcessing(false);
    setCurrentPhase("Optimization Complete");
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
      <Card className="w-[90vw] h-[80vh] max-w-6xl">
        <CardHeader className="flex flex-row items-center justify-between">
          <div>
            <CardTitle className="flex items-center gap-2">
              <Zap className="h-5 w-5 text-orange-500" />
              AI Optimization Agents - {resourceType}
            </CardTitle>
            <div className="flex items-center gap-4 mt-2">
              <Badge variant="outline" className="flex items-center gap-1">
                {isProcessing ? <Clock className="h-3 w-3 animate-spin" /> : <CheckCircle className="h-3 w-3" />}
                {currentPhase}
              </Badge>
              <span className="text-sm text-muted-foreground">
                Optimizing {resourceCount} resources • Target savings: {potentialSavings}
              </span>
            </div>
          </div>
          <Button variant="ghost" size="sm" onClick={onClose}>
            <X className="h-4 w-4" />
          </Button>
        </CardHeader>
        
        <CardContent className="grid grid-cols-3 gap-6 h-[calc(100%-140px)]">
          {/* Agent Discussion */}
          <div className="col-span-2">
            <h3 className="font-medium mb-3">Agent Discussion</h3>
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
                            msg.type === 'analysis' ? 'secondary' :
                            msg.type === 'recommendation' ? 'default' :
                            msg.type === 'action' ? 'destructive' : 'outline'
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
                      <Clock className="h-4 w-4 animate-spin text-blue-500" />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <span className="font-medium text-sm">System</span>
                        <span className="text-xs text-muted-foreground">Processing...</span>
                      </div>
                      <p className="text-sm text-muted-foreground">Agents are analyzing and implementing optimizations...</p>
                    </div>
                  </div>
                )}
              </div>
            </ScrollArea>
          </div>
          
          {/* Actions & Status */}
          <div className="space-y-6">
            {/* Agent Status */}
            <div>
              <h3 className="font-medium mb-3">Agent Status</h3>
              <div className="space-y-2">
                {agents.map((agent) => {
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
                      {isActive && <div className="h-2 w-2 bg-green-500 rounded-full"></div>}
                    </div>
                  );
                })}
              </div>
            </div>
            
            {/* Completed Actions */}
            <div>
              <h3 className="font-medium mb-3">Completed Actions</h3>
              <ScrollArea className="h-48 border rounded-lg p-3">
                <div className="space-y-2">
                  {completedActions.map((action, index) => (
                    <div key={index} className="flex items-start gap-2 text-sm">
                      <CheckCircle className="h-4 w-4 text-green-500 mt-0.5 flex-shrink-0" />
                      <span>{action}</span>
                    </div>
                  ))}
                  {completedActions.length === 0 && (
                    <p className="text-sm text-muted-foreground">No actions completed yet...</p>
                  )}
                </div>
              </ScrollArea>
            </div>
            
            {/* Final Results */}
            {!isProcessing && (
              <div className="p-4 bg-green-50 border border-green-200 rounded-lg">
                <h4 className="font-medium text-green-800 mb-2">Optimization Complete</h4>
                <div className="space-y-1 text-sm text-green-700">
                  <p>✓ {resourceCount} resources optimized</p>
                  <p>✓ {potentialSavings}/month saved</p>
                  <p>✓ Zero downtime maintained</p>
                  <p>✓ Security compliance verified</p>
                </div>
              </div>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  );
};
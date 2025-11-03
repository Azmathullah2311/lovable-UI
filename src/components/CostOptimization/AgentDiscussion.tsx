import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Progress } from "@/components/ui/progress";
import { Bot, MessageSquare, TrendingDown, FileText, CheckCircle } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

interface Agent {
  id: string;
  name: string;
  role: string;
  avatar: string;
  color: string;
}

interface Message {
  agentId: string;
  content: string;
  timestamp: string;
  type: "analysis" | "recommendation" | "question" | "conclusion";
}

const agents: Agent[] = [
  {
    id: "cost-analyzer",
    name: "Cost Analyzer",
    role: "Financial Analysis",
    avatar: "CA",
    color: "bg-blue-500"
  },
  {
    id: "tech-optimizer",
    name: "Tech Optimizer", 
    role: "Technical Review",
    avatar: "TO",
    color: "bg-green-500"
  },
  {
    id: "risk-assessor",
    name: "Risk Assessor",
    role: "Risk Evaluation",
    avatar: "RA", 
    color: "bg-orange-500"
  },
  {
    id: "implementation-lead",
    name: "Implementation Lead",
    role: "Execution Planning",
    avatar: "IL",
    color: "bg-purple-500"
  }
];

export const AgentDiscussion = () => {
  const { toast } = useToast();
  const [isRunning, setIsRunning] = useState(false);
  const [progress, setProgress] = useState(0);
  const [currentPhase, setCurrentPhase] = useState("");
  const [messages, setMessages] = useState<Message[]>([]);
  const [isComplete, setIsComplete] = useState(false);

  const discussionPhases = [
    "Initializing agent discussion...",
    "Cost Analyzer reviewing current spend...",
    "Tech Optimizer evaluating solutions...", 
    "Risk Assessor analyzing implementation risks...",
    "Implementation Lead creating execution plan...",
    "Generating consensus report..."
  ];

  const simulateDiscussion = async () => {
    setIsRunning(true);
    setProgress(0);
    setMessages([]);
    setIsComplete(false);

    const discussionMessages: Message[] = [
      {
        agentId: "cost-analyzer",
        content: "I've analyzed our current cloud spend patterns. We have $47,000/month in optimization opportunities across Reserved Instances, storage tiering, and compute rightsizing.",
        timestamp: "10:01 AM",
        type: "analysis"
      },
      {
        agentId: "tech-optimizer", 
        content: "From a technical perspective, I recommend prioritizing Graviton2 migration first - it offers 20% cost savings with minimal risk. S3 Intelligent Tiering can be implemented immediately.",
        timestamp: "10:02 AM",
        type: "recommendation"
      },
      {
        agentId: "risk-assessor",
        content: "Risk assessment shows Graviton2 migration has medium complexity but high confidence. Reserved Instance purchases carry low risk with guaranteed savings. What's our timeline for implementation?",
        timestamp: "10:03 AM", 
        type: "question"
      },
      {
        agentId: "implementation-lead",
        content: "I propose a 3-phase rollout: Phase 1 - Storage optimization (immediate), Phase 2 - RI purchases (next quarter), Phase 3 - Graviton2 migration (6 months). Total projected savings: $564K annually.",
        timestamp: "10:04 AM",
        type: "recommendation"
      },
      {
        agentId: "cost-analyzer",
        content: "The financial model looks solid. ROI of 340% in first year with payback period of 3.5 months. This aligns with our cost reduction targets.",
        timestamp: "10:05 AM",
        type: "analysis"
      },
      {
        agentId: "tech-optimizer",
        content: "Technical feasibility confirmed. All recommendations are implementable with current team resources. Automated policies can handle 80% of optimizations.",
        timestamp: "10:06 AM",
        type: "conclusion"
      }
    ];

    for (let i = 0; i < discussionPhases.length; i++) {
      setCurrentPhase(discussionPhases[i]);
      setProgress((i + 1) * (100 / discussionPhases.length));
      
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      if (i < discussionMessages.length) {
        setMessages(prev => [...prev, discussionMessages[i]]);
      }
    }

    setIsComplete(true);
    setIsRunning(false);
    
    toast({
      title: "Agent Discussion Complete",
      description: "Consensus report has been generated with actionable recommendations."
    });
  };

  const getAgent = (id: string) => agents.find(agent => agent.id === id);

  const downloadReport = () => {
    toast({
      title: "Downloading Report",
      description: "Comprehensive cost optimization report is being prepared..."
    });
  };

  return (
    <Card className="w-full">
      <CardHeader>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
              <Bot className="w-5 h-5 text-primary" />
            </div>
            <div>
              <CardTitle>AI Agent Discussion Panel</CardTitle>
              <p className="text-sm text-muted-foreground">4 specialized agents analyzing cost optimization strategies</p>
            </div>
          </div>
          <div className="flex gap-2">
            <Button 
              onClick={simulateDiscussion}
              disabled={isRunning}
              className="bg-primary hover:bg-primary/90"
            >
              {isRunning ? "Running..." : "Start Analysis"}
            </Button>
            {isComplete && (
              <Button variant="outline" onClick={downloadReport}>
                <FileText className="w-4 h-4 mr-2" />
                Download Report
              </Button>
            )}
          </div>
        </div>
      </CardHeader>
      
      <CardContent className="space-y-6">
        {/* Agent Avatars */}
        <div className="flex justify-center gap-4">
          {agents.map((agent) => (
            <div key={agent.id} className="text-center">
              <Avatar className={`w-12 h-12 ${agent.color} text-white mb-2`}>
                <AvatarFallback className="text-white">{agent.avatar}</AvatarFallback>
              </Avatar>
              <div className="text-xs font-medium">{agent.name}</div>
              <div className="text-xs text-muted-foreground">{agent.role}</div>
            </div>
          ))}
        </div>

        {/* Progress Section */}
        {isRunning && (
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium">Analysis Progress</span>
              <span className="text-sm text-muted-foreground">{Math.round(progress)}%</span>
            </div>
            <Progress value={progress} className="w-full" />
            <p className="text-sm text-muted-foreground">{currentPhase}</p>
          </div>
        )}

        {/* Discussion Messages */}
        {messages.length > 0 && (
          <div className="space-y-4 max-h-96 overflow-y-auto">
            <h4 className="font-medium flex items-center gap-2">
              <MessageSquare className="w-4 h-4" />
              Agent Discussion
            </h4>
            {messages.map((message, index) => {
              const agent = getAgent(message.agentId);
              return (
                <div key={index} className="flex gap-3 p-3 bg-muted/50 rounded-lg">
                  <Avatar className={`w-8 h-8 ${agent?.color} text-white flex-shrink-0`}>
                    <AvatarFallback className="text-white text-xs">{agent?.avatar}</AvatarFallback>
                  </Avatar>
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="font-medium text-sm">{agent?.name}</span>
                      <Badge variant="outline" className="text-xs">
                        {message.type}
                      </Badge>
                      <span className="text-xs text-muted-foreground">{message.timestamp}</span>
                    </div>
                    <p className="text-sm">{message.content}</p>
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* Results Summary */}
        {isComplete && (
          <div className="bg-success/10 border border-success/20 rounded-lg p-4">
            <div className="flex items-center gap-2 mb-3">
              <CheckCircle className="w-5 h-5 text-success" />
              <h4 className="font-medium text-success">Consensus Reached</h4>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
              <div>
                <div className="font-medium">Total Savings</div>
                <div className="text-success font-bold">$564K/year</div>
              </div>
              <div>
                <div className="font-medium">ROI</div>
                <div className="text-success font-bold">340%</div>
              </div>
              <div>
                <div className="font-medium">Payback</div>
                <div className="text-success font-bold">3.5 months</div>
              </div>
              <div>
                <div className="font-medium">Risk Level</div>
                <div className="text-success font-bold">Low-Medium</div>
              </div>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
};
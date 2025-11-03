import { useState, useEffect, useCallback, useRef } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { 
  Activity, 
  Brain, 
  Network, 
  Target, 
  TrendingUp, 
  AlertTriangle,
  CheckCircle,
  Clock,
  DollarSign,
  BarChart3,
  Zap,
  Shield,
  GitBranch,
  Layers,
  Moon,
  Building2,
  Server,
  Database,
  Cloud
} from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { 
  ReactFlow, 
  Node, 
  Edge, 
  useNodesState, 
  useEdgesState, 
  Controls, 
  Background,
  NodeProps,
  Handle,
  Position,
  MiniMap
} from '@xyflow/react';
import '@xyflow/react/dist/style.css';

// Enhanced interfaces for business hierarchy
interface BusinessUnit extends Record<string, unknown> {
  id: string;
  name: string;
  description: string;
  owner: string;
  budget: number;
}

interface Application extends Record<string, unknown> {
  id: string;
  business_unit_id: string;
  name: string;
  description: string;
  environment: string;
  criticality: string;
}

interface Service extends Record<string, unknown> {
  id: string;
  application_id: string;
  name: string;
  service_type: string;
  provider: string;
  region: string;
  monthly_cost: number;
}

interface Signal {
  id: string;
  resource_id: string;
  resource_type: string;
  signal_type: string;
  value: number;
  unit: string;
  timestamp: string;
  service_id?: string;
}

interface State {
  id: string;
  resource_id: string;
  state_type: string;
  confidence: number;
  service_id?: string;
}

interface Pattern {
  id: string;
  pattern_name: string;
  pattern_type: string;
  affected_resources: string[];
  confidence: number;
  potential_savings: number;
}

interface Opportunity extends Record<string, unknown> {
  id: string;
  opportunity_type: string;
  target_resources: string[];
  estimated_savings: number;
  risk_level: string;
  governance_approval_required: boolean;
}

interface PortfolioOptimization {
  id: string;
  total_estimated_savings: number;
  net_present_value: number;
  risk_score: number;
  selected_opportunities: string[];
}

// Simplified node components for better readability
const BusinessUnitNode = ({ data }: NodeProps) => (
  <div className="bg-gradient-to-br from-blue-500 to-blue-600 text-white p-3 rounded-lg shadow-lg min-w-[140px] cursor-pointer hover:shadow-xl transition-all animate-fade-in">
    <Handle type="source" position={Position.Bottom} />
    <div className="text-center">
      <Building2 className="h-5 w-5 mx-auto mb-1" />
      <h3 className="font-semibold text-sm truncate">{data.name as string}</h3>
      <p className="text-xs opacity-80">${(data.budget as number)?.toLocaleString()}</p>
      <Badge variant="secondary" className="bg-white/20 text-white text-xs mt-1">
        {data.owner as string}
      </Badge>
    </div>
  </div>
);

const ApplicationNode = ({ data }: NodeProps) => (
  <div className="bg-gradient-to-br from-purple-500 to-purple-600 text-white p-2 rounded-lg shadow-lg min-w-[120px] cursor-pointer hover:shadow-xl transition-all animate-fade-in">
    <Handle type="target" position={Position.Top} />
    <Handle type="source" position={Position.Bottom} />
    <div className="text-center">
      <Server className="h-4 w-4 mx-auto mb-1" />
      <h3 className="font-semibold text-xs truncate">{data.name as string}</h3>
      <Badge variant="secondary" className={`text-xs mt-1 ${
        data.criticality === 'critical' ? 'bg-red-500' :
        data.criticality === 'high' ? 'bg-orange-500' :
        data.criticality === 'medium' ? 'bg-yellow-500' : 'bg-green-500'
      } text-white`}>
        {data.criticality as string}
      </Badge>
    </div>
  </div>
);

const ServiceNode = ({ data }: NodeProps) => (
  <div className="bg-gradient-to-br from-green-500 to-green-600 text-white p-2 rounded-lg shadow-lg min-w-[100px] cursor-pointer hover:shadow-xl transition-all animate-fade-in">
    <Handle type="target" position={Position.Top} />
    <Handle type="source" position={Position.Bottom} />
    <div className="text-center">
      {data.service_type === 'database' ? <Database className="h-4 w-4 mx-auto mb-1" /> : 
       data.service_type === 'storage' ? <Layers className="h-4 w-4 mx-auto mb-1" /> :
       <Cloud className="h-4 w-4 mx-auto mb-1" />}
      <h3 className="font-semibold text-xs truncate">{data.name as string}</h3>
      <p className="text-xs">${(data.monthly_cost as number)?.toLocaleString()}/mo</p>
    </div>
  </div>
);

const OptimizationNode = ({ data }: NodeProps) => (
  <div className="bg-gradient-to-br from-emerald-500 to-emerald-600 text-white p-2 rounded-lg shadow-lg min-w-[110px] cursor-pointer hover:shadow-xl transition-all animate-fade-in">
    <Handle type="target" position={Position.Top} />
    <div className="text-center">
      <Target className="h-4 w-4 mx-auto mb-1" />
      <h3 className="font-semibold text-xs truncate">{data.opportunity_type as string}</h3>
      <p className="text-xs">${(data.estimated_savings as number)?.toLocaleString()}</p>
      <Badge variant="secondary" className={`text-xs mt-1 ${
        data.risk_level === 'low' ? 'bg-green-500' :
        data.risk_level === 'medium' ? 'bg-yellow-500' : 'bg-red-500'
      } text-white`}>
        {data.risk_level as string}
      </Badge>
    </div>
  </div>
);

const nodeTypes = {
  businessUnit: BusinessUnitNode,
  application: ApplicationNode,
  service: ServiceNode,
  optimization: OptimizationNode,
};

// Detail popup component
const NodeDetailPopup = ({ node, open, onClose, optimization, signals, states, patterns, opportunities }: { 
  node: Node | null, 
  open: boolean, 
  onClose: () => void,
  optimization: PortfolioOptimization | null,
  signals: Signal[],
  states: State[],
  patterns: Pattern[],
  opportunities: Opportunity[]
}) => {
  if (!node) return null;

  const renderNodeDetails = () => {
    switch (node.type) {
      case 'businessUnit':
        return (
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <Building2 className="h-6 w-6 text-blue-500" />
              <h2 className="text-xl font-bold">{node.data.name as string}</h2>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <p className="text-sm text-muted-foreground">Owner</p>
                <p className="font-semibold">{node.data.owner as string}</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Annual Budget</p>
                <p className="font-semibold text-green-600">${(node.data.budget as number)?.toLocaleString()}</p>
              </div>
              <div className="col-span-2">
                <p className="text-sm text-muted-foreground">Description</p>
                <p>{node.data.description as string}</p>
              </div>
            </div>
          </div>
        );
      
      case 'application':
        return (
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <Server className="h-6 w-6 text-purple-500" />
              <h2 className="text-xl font-bold">{node.data.name as string}</h2>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <p className="text-sm text-muted-foreground">Environment</p>
                <Badge variant="outline">{node.data.environment as string}</Badge>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Criticality</p>
                <Badge variant="secondary" className={`${
                  node.data.criticality === 'critical' ? 'bg-red-500' :
                  node.data.criticality === 'high' ? 'bg-orange-500' :
                  node.data.criticality === 'medium' ? 'bg-yellow-500' : 'bg-green-500'
                } text-white`}>
                  {node.data.criticality as string}
                </Badge>
              </div>
              <div className="col-span-2">
                <p className="text-sm text-muted-foreground">Description</p>
                <p>{node.data.description as string}</p>
              </div>
            </div>
          </div>
        );
      
      case 'service':
        return (
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              {node.data.service_type === 'database' ? <Database className="h-6 w-6 text-green-500" /> : 
               node.data.service_type === 'storage' ? <Layers className="h-6 w-6 text-green-500" /> :
               <Cloud className="h-6 w-6 text-green-500" />}
              <h2 className="text-xl font-bold">{node.data.name as string}</h2>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <p className="text-sm text-muted-foreground">Service Type</p>
                <Badge variant="outline">{node.data.service_type as string}</Badge>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Provider</p>
                <Badge variant="outline">{node.data.provider as string}</Badge>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Region</p>
                <p className="font-semibold">{node.data.region as string}</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Monthly Cost</p>
                <p className="font-semibold text-green-600">${(node.data.monthly_cost as number)?.toLocaleString()}</p>
              </div>
            </div>
          </div>
        );
      
      case 'optimization':
        return (
          <div className="space-y-6">
            <div className="flex items-center gap-2">
              <Target className="h-6 w-6 text-emerald-500" />
              <h2 className="text-xl font-bold">Portfolio Optimization Rationale</h2>
            </div>
            
            {/* Executive Summary */}
            <div className="bg-gradient-to-r from-emerald-50 to-green-50 dark:from-emerald-900/20 dark:to-green-900/20 p-4 rounded-lg border">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-sm text-muted-foreground">Total Estimated Savings</p>
                  <p className="font-bold text-emerald-600 text-lg">${optimization?.total_estimated_savings?.toLocaleString() || '0'}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Net Present Value</p>
                  <p className="font-bold text-emerald-600 text-lg">${optimization?.net_present_value?.toLocaleString() || '0'}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Risk Score</p>
                  <Badge variant="secondary" className={`${
                    (optimization?.risk_score || 0) < 0.3 ? 'bg-green-500' :
                    (optimization?.risk_score || 0) < 0.7 ? 'bg-yellow-500' : 'bg-red-500'
                  } text-white`}>
                    {((optimization?.risk_score || 0) * 100).toFixed(0)}% risk
                  </Badge>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Selected Opportunities</p>
                  <p className="font-semibold">{optimization?.selected_opportunities?.length || 0} optimizations</p>
                </div>
              </div>
            </div>

            {/* 8-Step Rationale */}
            <div className="space-y-4">
              {/* Step 1: Sensing */}
              <div className="border rounded-lg p-4">
                <div className="flex items-center gap-2 mb-3">
                  <div className="w-6 h-6 bg-blue-500 text-white rounded-full flex items-center justify-center text-sm font-bold">1</div>
                  <h3 className="font-semibold text-blue-600">Sensing (Collecting Clues)</h3>
                </div>
                <p className="text-sm text-muted-foreground mb-2">We first collect simple facts (signals) across your infrastructure:</p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                  {signals.slice(0, 4).map((signal, index) => (
                    <div key={index} className="bg-muted/50 p-2 rounded text-xs">
                      <span className="font-medium">{signal.resource_type}:</span> {signal.signal_type} = {signal.value} {signal.unit}
                    </div>
                  ))}
                </div>
                <p className="text-xs text-muted-foreground mt-2">Total signals analyzed: {signals.length}</p>
              </div>

              {/* Step 2: Understanding States */}
              <div className="border rounded-lg p-4">
                <div className="flex items-center gap-2 mb-3">
                  <div className="w-6 h-6 bg-purple-500 text-white rounded-full flex items-center justify-center text-sm font-bold">2</div>
                  <h3 className="font-semibold text-purple-600">Understanding (States)</h3>
                </div>
                <p className="text-sm text-muted-foreground mb-2">We bundle clues together to label each resource with a state:</p>
                <div className="flex flex-wrap gap-2">
                  {Array.from(new Set(states.map(s => s.state_type))).map((stateType, index) => (
                    <Badge key={index} variant="outline" className="text-xs">
                      {stateType.replace('_', ' ')}: {states.filter(s => s.state_type === stateType).length} resources
                    </Badge>
                  ))}
                </div>
                <p className="text-xs text-muted-foreground mt-2">
                  Like saying: "Not just one quiet minute—these {states.filter(s => s.state_type === 'idle').length} resources have been idle all week."
                </p>
              </div>

              {/* Step 3: Spotting Patterns */}
              <div className="border rounded-lg p-4">
                <div className="flex items-center gap-2 mb-3">
                  <div className="w-6 h-6 bg-orange-500 text-white rounded-full flex items-center justify-center text-sm font-bold">3</div>
                  <h3 className="font-semibold text-orange-600">Spotting Patterns</h3>
                </div>
                <p className="text-sm text-muted-foreground mb-2">We look for bigger patterns across many resources:</p>
                <div className="space-y-2">
                  {patterns.slice(0, 3).map((pattern, index) => (
                    <div key={index} className="bg-muted/50 p-2 rounded text-xs">
                      <div className="flex justify-between items-center">
                        <span className="font-medium">{pattern.pattern_name}</span>
                        <Badge variant="secondary" className="text-xs">${pattern.potential_savings.toLocaleString()}</Badge>
                      </div>
                      <p className="text-muted-foreground mt-1">
                        Affects {pattern.affected_resources.length} resources • {(pattern.confidence * 100).toFixed(0)}% confidence
                      </p>
                    </div>
                  ))}
                </div>
                <p className="text-xs text-muted-foreground mt-2">Total patterns identified: {patterns.length}</p>
              </div>

              {/* Step 4: Creating Options */}
              <div className="border rounded-lg p-4">
                <div className="flex items-center gap-2 mb-3">
                  <div className="w-6 h-6 bg-green-500 text-white rounded-full flex items-center justify-center text-sm font-bold">4</div>
                  <h3 className="font-semibold text-green-600">Creating Options (Opportunities)</h3>
                </div>
                <p className="text-sm text-muted-foreground mb-2">For each pattern we don't jump to just one action. We list choices:</p>
                <div className="space-y-2">
                  {opportunities.slice(0, 3).map((opp, index) => (
                    <div key={index} className="bg-muted/50 p-2 rounded text-xs">
                      <div className="flex justify-between items-center">
                        <span className="font-medium">{opp.opportunity_type}</span>
                        <div className="flex gap-1">
                          <Badge variant="secondary" className="text-xs">${opp.estimated_savings.toLocaleString()}</Badge>
                          <Badge variant={opp.risk_level === 'low' ? 'default' : opp.risk_level === 'medium' ? 'secondary' : 'destructive'} className="text-xs">
                            {opp.risk_level} risk
                          </Badge>
                        </div>
                      </div>
                      <p className="text-muted-foreground mt-1">Targets {opp.target_resources.length} resources</p>
                    </div>
                  ))}
                </div>
                <p className="text-xs text-muted-foreground mt-2">Like deciding: Do we shrink, turn off at night, or combine resources?</p>
              </div>

              {/* Step 5: Picking the Best Mix */}
              <div className="border rounded-lg p-4">
                <div className="flex items-center gap-2 mb-3">
                  <div className="w-6 h-6 bg-indigo-500 text-white rounded-full flex items-center justify-center text-sm font-bold">5</div>
                  <h3 className="font-semibold text-indigo-600">Picking the Best Mix (Portfolio)</h3>
                </div>
                <p className="text-sm text-muted-foreground mb-2">We rank all choices by multiple criteria:</p>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <h4 className="font-medium text-sm mb-2">Selection Criteria:</h4>
                    <ul className="text-xs text-muted-foreground space-y-1">
                      <li>💰 Financial impact: ${optimization?.total_estimated_savings?.toLocaleString() || '0'}</li>
                      <li>⚠️ Risk assessment: {((optimization?.risk_score || 0) * 100).toFixed(0)}%</li>
                      <li>⏱️ Implementation time: varies by opportunity</li>
                      <li>🔄 Dependencies: checked for conflicts</li>
                    </ul>
                  </div>
                  <div>
                    <h4 className="font-medium text-sm mb-2">Portfolio Composition:</h4>
                    <div className="space-y-1">
                      {Array.from(new Set(opportunities.filter(opp => 
                        optimization?.selected_opportunities?.includes(opp.id)
                      ).map(opp => opp.opportunity_type))).map((type, index) => (
                        <div key={index} className="text-xs flex justify-between">
                          <span>{type}</span>
                          <span>{opportunities.filter(opp => 
                            opp.opportunity_type === type && 
                            optimization?.selected_opportunities?.includes(opp.id)
                          ).length}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* Step 6: Governance */}
              <div className="border rounded-lg p-4">
                <div className="flex items-center gap-2 mb-3">
                  <div className="w-6 h-6 bg-red-500 text-white rounded-full flex items-center justify-center text-sm font-bold">6</div>
                  <h3 className="font-semibold text-red-600">Following the Rules (Governance)</h3>
                </div>
                <p className="text-sm text-muted-foreground mb-2">We have safety rules to protect critical operations:</p>
                <div className="space-y-2">
                  <div className="flex items-center gap-2 text-xs">
                    <Shield className="h-3 w-3 text-orange-500" />
                    <span>Approval required for {opportunities.filter(opp => opp.governance_approval_required).length} high-impact changes</span>
                  </div>
                  <div className="flex items-center gap-2 text-xs">
                    <AlertTriangle className="h-3 w-3 text-yellow-500" />
                    <span>Production workloads protected with additional safeguards</span>
                  </div>
                  <div className="flex items-center gap-2 text-xs">
                    <CheckCircle className="h-3 w-3 text-green-500" />
                    <span>Data retention policies automatically enforced</span>
                  </div>
                </div>
                <p className="text-xs text-muted-foreground mt-2">Like needing a teacher's signature before moving a finals exam room.</p>
              </div>

              {/* Step 7: Careful Execution */}
              <div className="border rounded-lg p-4">
                <div className="flex items-center gap-2 mb-3">
                  <div className="w-6 h-6 bg-teal-500 text-white rounded-full flex items-center justify-center text-sm font-bold">7</div>
                  <h3 className="font-semibold text-teal-600">Careful Execution</h3>
                </div>
                <p className="text-sm text-muted-foreground mb-2">Our execution process:</p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                  <div className="text-xs space-y-1">
                    <div className="flex items-center gap-2">
                      <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                      <span>Take system snapshot</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                      <span>Implement change gradually</span>
                    </div>
                  </div>
                  <div className="text-xs space-y-1">
                    <div className="flex items-center gap-2">
                      <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                      <span>Monitor performance impact</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                      <span>Automatic rollback if issues</span>
                    </div>
                  </div>
                </div>
                <p className="text-xs text-muted-foreground mt-2">This avoids "we trashed the lab and can't put it back."</p>
              </div>

              {/* Step 8: Learning */}
              <div className="border rounded-lg p-4">
                <div className="flex items-center gap-2 mb-3">
                  <div className="w-6 h-6 bg-gray-500 text-white rounded-full flex items-center justify-center text-sm font-bold">8</div>
                  <h3 className="font-semibold text-gray-600">Learning & Improving</h3>
                </div>
                <p className="text-sm text-muted-foreground mb-2">After each change we check and adjust future decisions:</p>
                <div className="grid grid-cols-3 gap-2 text-xs">
                  <div className="text-center p-2 bg-muted/50 rounded">
                    <p className="font-medium">Accuracy</p>
                    <p className="text-muted-foreground">Did we save as expected?</p>
                  </div>
                  <div className="text-center p-2 bg-muted/50 rounded">
                    <p className="font-medium">Impact</p>
                    <p className="text-muted-foreground">Any issues caused?</p>
                  </div>
                  <div className="text-center p-2 bg-muted/50 rounded">
                    <p className="font-medium">Tuning</p>
                    <p className="text-muted-foreground">Adjust future models</p>
                  </div>
                </div>
                <p className="text-xs text-muted-foreground mt-2">We adjust our future decisions—like a sports team reviewing game footage.</p>
              </div>
            </div>
          </div>
        );
      
      default:
        return <p>No details available</p>;
    }
  };

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto" aria-describedby="dialog-description">
        <DialogHeader>
          <DialogTitle>
            {node?.type === 'optimization' ? 'Portfolio Optimization Analysis' : 'Node Details'}
          </DialogTitle>
        </DialogHeader>
        <div id="dialog-description">
          {renderNodeDetails()}
        </div>
      </DialogContent>
    </Dialog>
  );
};

export const GraphFinOpsDashboard = () => {
  // Data state
  const [businessUnits, setBusinessUnits] = useState<BusinessUnit[]>([]);
  const [applications, setApplications] = useState<Application[]>([]);
  const [services, setServices] = useState<Service[]>([]);
  const [signals, setSignals] = useState<Signal[]>([]);
  const [states, setStates] = useState<State[]>([]);
  const [patterns, setPatterns] = useState<Pattern[]>([]);
  const [opportunities, setOpportunities] = useState<Opportunity[]>([]);
  const [optimization, setOptimization] = useState<PortfolioOptimization | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);

  // Graph state with drill-down levels
  const [nodes, setNodes, onNodesChange] = useNodesState([]);
  const [edges, setEdges, onEdgesChange] = useEdgesState([]);
  const [selectedNode, setSelectedNode] = useState<Node | null>(null);
  const [showNodeDetail, setShowNodeDetail] = useState(false);
  
  // Navigation state for drill-down
  const [currentLevel, setCurrentLevel] = useState<'overview' | 'business-unit' | 'application' | 'service'>('overview');
  const [selectedBusinessUnit, setSelectedBusinessUnit] = useState<string | null>(null);
  const [selectedApplication, setSelectedApplication] = useState<string | null>(null);
  const [selectedService, setSelectedService] = useState<string | null>(null);
  const [breadcrumb, setBreadcrumb] = useState<Array<{level: string, name: string, id?: string}>>([
    { level: 'overview', name: 'Overview' }
  ]);

  // Click handling to distinguish single vs double click
  const clickTimer = useRef<number | null>(null);
  const pendingNodeRef = useRef<Node | null>(null);

  // Progressive drill-down graph generation
  const generateLevelBasedGraph = useCallback(() => {
    const newNodes: Node[] = [];
    const newEdges: Edge[] = [];
    
    switch (currentLevel) {
      case 'overview':
        // Show only business units in a clean grid plus portfolio optimization
        businessUnits.forEach((bu, index) => {
          const row = Math.floor(index / 4); // 4 units per row
          const col = index % 4;
          newNodes.push({
            id: `bu-${bu.id}`,
            type: 'businessUnit',
            position: { x: col * 250 + 100, y: row * 200 + 100 },
            data: { ...bu, nodeLevel: 'overview' },
          });
        });
        
        // Add portfolio optimization node if available
        if (optimization) {
          newNodes.push({
            id: 'portfolio-optimization',
            type: 'optimization',
            position: { x: 100, y: Math.ceil(businessUnits.length / 4) * 200 + 150 },
            data: { 
              ...optimization, 
              nodeLevel: 'overview',
              opportunity_type: 'Portfolio Optimization',
              estimated_savings: optimization.total_estimated_savings,
              risk_level: optimization.risk_score < 0.3 ? 'low' : optimization.risk_score < 0.7 ? 'medium' : 'high',
              target_resources: optimization.selected_opportunities,
              governance_approval_required: true
            },
          });
        }
        break;
        
      case 'business-unit':
        if (selectedBusinessUnit) {
          // Show applications for selected business unit
          const buApps = applications.filter(app => app.business_unit_id === selectedBusinessUnit);
          buApps.forEach((app, index) => {
            const row = Math.floor(index / 3); // 3 apps per row
            const col = index % 3;
            newNodes.push({
              id: `app-${app.id}`,
              type: 'application',
              position: { x: col * 300 + 150, y: row * 250 + 150 },
              data: { ...app, nodeLevel: 'business-unit' },
            });
          });
        }
        break;
        
      case 'application':
        if (selectedApplication) {
          // Show services for selected application
          const appServices = services.filter(service => service.application_id === selectedApplication);
          appServices.forEach((service, index) => {
            const row = Math.floor(index / 4); // 4 services per row
            const col = index % 4;
            newNodes.push({
              id: `service-${service.id}`,
              type: 'service',
              position: { x: col * 250 + 100, y: row * 200 + 100 },
              data: { ...service, nodeLevel: 'application' },
            });
          });
        }
        break;
        
      case 'service':
        if (selectedService) {
          // Show optimization opportunities for selected service
          const serviceOpportunities = opportunities.filter(opp => 
            opp.target_resources.some(resource => 
              signals.some(signal => 
                signal.resource_id === resource && signal.service_id === selectedService
              )
            )
          );
          serviceOpportunities.forEach((opp, index) => {
            const row = Math.floor(index / 3); // 3 optimizations per row
            const col = index % 3;
            newNodes.push({
              id: `opp-${opp.id}`,
              type: 'optimization',
              position: { x: col * 300 + 150, y: row * 250 + 150 },
              data: { ...opp, nodeLevel: 'service' },
            });
          });
        }
        break;
    }

    setNodes(newNodes);
    setEdges(newEdges);
  }, [currentLevel, selectedBusinessUnit, selectedApplication, selectedService, businessUnits, applications, services, opportunities, signals, setNodes, setEdges]);

  // Handle drill-down navigation
  const handleNodeDrillDown = useCallback((node: Node) => {
    console.log('Drilling down into node:', node.type, node.data);
    console.log('Current level before drilldown:', currentLevel);
    
    switch (node.type) {
      case 'businessUnit':
        console.log('Setting business unit:', node.data.id);
        setSelectedBusinessUnit(node.data.id as string);
        setCurrentLevel('business-unit');
        setBreadcrumb([
          { level: 'overview', name: 'Overview' },
          { level: 'business-unit', name: node.data.name as string, id: node.data.id as string }
        ]);
        break;
        
      case 'application':
        console.log('Setting application:', node.data.id);
        setSelectedApplication(node.data.id as string);
        setCurrentLevel('application');
        setBreadcrumb(prev => [
          ...prev,
          { level: 'application', name: node.data.name as string, id: node.data.id as string }
        ]);
        break;
        
      case 'service':
        console.log('Setting service:', node.data.id);
        setSelectedService(node.data.id as string);
        setCurrentLevel('service');
        setBreadcrumb(prev => [
          ...prev,
          { level: 'service', name: node.data.name as string, id: node.data.id as string }
        ]);
        break;
    }
  }, [currentLevel]);

  // Handle breadcrumb navigation
  const handleBreadcrumbClick = useCallback((targetLevel: string, id?: string) => {
    switch (targetLevel) {
      case 'overview':
        setCurrentLevel('overview');
        setSelectedBusinessUnit(null);
        setSelectedApplication(null);
        setSelectedService(null);
        setBreadcrumb([{ level: 'overview', name: 'Overview' }]);
        break;
        
      case 'business-unit':
        setCurrentLevel('business-unit');
        setSelectedBusinessUnit(id || null);
        setSelectedApplication(null);
        setSelectedService(null);
        setBreadcrumb(prev => prev.slice(0, 2));
        break;
        
      case 'application':
        setCurrentLevel('application');
        setSelectedApplication(id || null);
        setSelectedService(null);
        setBreadcrumb(prev => prev.slice(0, 3));
        break;
    }
  }, []);

  // Generate comprehensive synthetic data - keeping the existing function
  const generateSyntheticData = async () => {
    setIsGenerating(true);
    
    try {
      // Clear existing data
      await Promise.all([
        supabase.from('finops_business_units').delete().gte('id', '00000000-0000-0000-0000-000000000000'),
        supabase.from('finops_applications').delete().gte('id', '00000000-0000-0000-0000-000000000000'),
        supabase.from('finops_services').delete().gte('id', '00000000-0000-0000-0000-000000000000'),
        supabase.from('finops_signals').delete().gte('id', '00000000-0000-0000-0000-000000000000'),
        supabase.from('finops_states').delete().gte('id', '00000000-0000-0000-0000-000000000000'),
        supabase.from('finops_patterns').delete().gte('id', '00000000-0000-0000-0000-000000000000'),
        supabase.from('finops_opportunities').delete().gte('id', '00000000-0000-0000-0000-000000000000'),
        supabase.from('finops_portfolio_optimizations').delete().gte('id', '00000000-0000-0000-0000-000000000000'),
      ]);

      // Generate 20 business units
      const businessUnitNames = [
        'E-Commerce Platform', 'Data Analytics', 'Customer Support', 'Marketing Operations', 'Sales Engineering',
        'Product Development', 'Security Operations', 'Finance Technology', 'Human Resources', 'Legal Technology',
        'Supply Chain', 'Quality Assurance', 'Research & Development', 'Business Intelligence', 'DevOps',
        'Content Management', 'Customer Success', 'Partner Integration', 'Compliance Management', 'Innovation Lab'
      ];
      
      const syntheticBusinessUnits = businessUnitNames.map((name, index) => ({
        name,
        description: `${name} business operations and technology stack`,
        owner: ['Sarah Chen', 'Mike Rodriguez', 'Emma Thompson', 'David Kim', 'Lisa Wang', 'James Wilson', 'Maria Garcia', 'Alex Turner'][index % 8],
        budget: Math.floor(Math.random() * 800000) + 200000
      }));

      const { data: insertedBUs } = await supabase.from('finops_business_units').insert(syntheticBusinessUnits).select();

      // Generate 100+ applications (5-8 per business unit)
      const syntheticApplications = [];
      const appTypes = ['Web Portal', 'Mobile App', 'API Gateway', 'Admin Dashboard', 'Analytics Platform', 'Data Pipeline', 'ML Platform', 'Monitoring System'];
      const environments = ['prod', 'staging', 'dev'];
      const criticalities = ['critical', 'high', 'medium', 'low'];

      insertedBUs?.forEach(bu => {
        const numApps = Math.floor(Math.random() * 4) + 5; // 5-8 apps per BU
        for (let i = 0; i < numApps; i++) {
          syntheticApplications.push({
            business_unit_id: bu.id,
            name: `${appTypes[i % appTypes.length]} ${i + 1}`,
            description: `${appTypes[i % appTypes.length]} for ${bu.name}`,
            environment: environments[Math.floor(Math.random() * environments.length)],
            criticality: criticalities[Math.floor(Math.random() * criticalities.length)]
          });
        }
      });

      const { data: insertedApps } = await supabase.from('finops_applications').insert(syntheticApplications).select();

      // Generate 300+ services (3-5 per application)
      const syntheticServices = [];
      const serviceTypes = ['compute', 'database', 'storage', 'network'];
      const providers = ['AWS', 'Azure', 'GCP'];
      const regions = ['us-east-1', 'us-west-2', 'eu-west-1', 'ap-southeast-1'];

      insertedApps?.forEach(app => {
        const numServices = Math.floor(Math.random() * 3) + 3; // 3-5 services per app
        for (let i = 0; i < numServices; i++) {
          const serviceType = serviceTypes[Math.floor(Math.random() * serviceTypes.length)];
          syntheticServices.push({
            application_id: app.id,
            name: `${serviceType}-${app.name}-${i + 1}`,
            service_type: serviceType,
            provider: providers[Math.floor(Math.random() * providers.length)],
            region: regions[Math.floor(Math.random() * regions.length)],
            monthly_cost: Math.floor(Math.random() * 5000) + 100
          });
        }
      });

      const { data: insertedServices } = await supabase.from('finops_services').insert(syntheticServices).select();

      // Generate signals, states, patterns, and opportunities...
      const syntheticSignals = [];
      const signalTypes = ['cpu_utilization', 'memory_usage', 'network_io', 'disk_usage', 'connection_count', 'request_rate'];
      const units = ['percentage', 'bytes', 'requests_per_second', 'connections'];

      insertedServices?.forEach(service => {
        const numSignals = Math.floor(Math.random() * 3) + 1;
        for (let i = 0; i < numSignals; i++) {
          syntheticSignals.push({
            resource_id: `${service.name}-resource-${i + 1}`,
            service_id: service.id,
            resource_type: service.service_type,
            signal_type: signalTypes[Math.floor(Math.random() * signalTypes.length)],
            value: Math.random() * 100,
            unit: units[Math.floor(Math.random() * units.length)]
          });
        }
      });

      await supabase.from('finops_signals').insert(syntheticSignals);

      // Generate 200+ states
      const syntheticStates = [];
      const stateTypes = ['idle', 'oversized', 'underutilized', 'off_hours_candidate', 'cold_storage_candidate'];

      syntheticSignals.forEach((signal, index) => {
        if (index % 3 === 0) { // Create state for every 3rd signal
          syntheticStates.push({
            resource_id: signal.resource_id,
            service_id: signal.service_id,
            state_type: stateTypes[Math.floor(Math.random() * stateTypes.length)],
            confidence: Math.random() * 0.3 + 0.7 // 0.7 to 1.0
          });
        }
      });

      await supabase.from('finops_states').insert(syntheticStates);

      // Generate 50+ patterns
      const syntheticPatterns = [];
      const patternTypes = ['cluster_idle', 'oversized_family', 'temporal_waste', 'unused_resources', 'inefficient_scaling'];
      const patternNames = [
        'Compute Cluster Waste', 'Database Oversizing', 'Storage Archival Opportunity', 'Network Inefficiency',
        'Cache Underutilization', 'Load Balancer Waste', 'Auto-scaling Issues', 'Resource Fragmentation',
        'Development Environment Waste', 'Testing Resource Excess', 'Backup Storage Bloat', 'Log Retention Issues'
      ];

      for (let i = 0; i < 50; i++) {
        const affectedCount = Math.floor(Math.random() * 8) + 3; // 3-10 affected resources
        const affectedResources = syntheticSignals
          .slice(i * affectedCount, (i + 1) * affectedCount)
          .map(s => s.resource_id);
        
        syntheticPatterns.push({
          pattern_name: `${patternNames[i % patternNames.length]} ${Math.floor(i / patternNames.length) + 1}`,
          pattern_type: patternTypes[Math.floor(Math.random() * patternTypes.length)],
          affected_resources: affectedResources,
          confidence: Math.random() * 0.3 + 0.7,
          potential_savings: Math.floor(Math.random() * 10000) + 1000
        });
      }

      const { data: insertedPatterns } = await supabase.from('finops_patterns').insert(syntheticPatterns).select();

      // Generate 100+ opportunities
      const syntheticOpportunities = [];
      const opportunityTypes = ['rightsize', 'schedule', 'terminate', 'consolidate', 'archive'];
      const riskLevels = ['low', 'medium', 'high'];

      insertedPatterns?.forEach(pattern => {
        const numOpportunities = Math.floor(Math.random() * 3) + 1; // 1-3 opportunities per pattern
        for (let i = 0; i < numOpportunities; i++) {
          syntheticOpportunities.push({
            pattern_id: pattern.id,
            opportunity_type: opportunityTypes[Math.floor(Math.random() * opportunityTypes.length)],
            target_resources: pattern.affected_resources.slice(0, Math.floor(Math.random() * 3) + 1),
            estimated_savings: Math.floor(Math.random() * 5000) + 500,
            risk_level: riskLevels[Math.floor(Math.random() * riskLevels.length)],
            governance_approval_required: Math.random() > 0.7
          });
        }
      });

      const { data: insertedOpportunities } = await supabase.from('finops_opportunities').insert(syntheticOpportunities).select();

      // Generate portfolio optimizations
      const totalSavings = insertedOpportunities?.reduce((sum, opp) => sum + opp.estimated_savings, 0) || 0;
      const syntheticOptimization = {
        optimization_run_id: 'comprehensive-opt-' + Date.now(),
        selected_opportunities: insertedOpportunities?.map(o => o.id) || [],
        total_estimated_savings: totalSavings,
        total_implementation_cost: Math.floor(totalSavings * 0.1),
        net_present_value: Math.floor(totalSavings * 0.9),
        risk_score: Math.random() * 0.4 + 0.2,
        execution_sequence: insertedOpportunities?.slice(0, 10).map((opp, index) => ({
          step: index + 1,
          opportunity_id: opp.id,
          reason: `Step ${index + 1}: ${opp.opportunity_type} optimization`
        })) || []
      };

      await supabase.from('finops_portfolio_optimizations').insert([syntheticOptimization]);

      // Fetch all data to update state
      await loadData();
    } catch (error) {
      console.error('Error generating comprehensive data:', error);
    } finally {
      setIsGenerating(false);
    }
  };

  const loadData = async () => {
    try {
      const [
        businessUnitsRes, 
        applicationsRes, 
        servicesRes,
        signalsRes, 
        statesRes, 
        patternsRes, 
        opportunitiesRes, 
        optimizationRes
      ] = await Promise.all([
        supabase.from('finops_business_units').select('*').order('created_at', { ascending: false }),
        supabase.from('finops_applications').select('*').order('created_at', { ascending: false }),
        supabase.from('finops_services').select('*').order('created_at', { ascending: false }),
        supabase.from('finops_signals').select('*').order('timestamp', { ascending: false }).limit(20),
        supabase.from('finops_states').select('*').order('created_at', { ascending: false }),
        supabase.from('finops_patterns').select('*').order('identified_at', { ascending: false }),
        supabase.from('finops_opportunities').select('*').order('created_at', { ascending: false }),
        supabase.from('finops_portfolio_optimizations').select('*').order('optimization_timestamp', { ascending: false }).limit(1)
      ]);

      setBusinessUnits(businessUnitsRes.data || []);
      setApplications(applicationsRes.data || []);
      setServices(servicesRes.data || []);
      setSignals(signalsRes.data || []);
      setStates(statesRes.data || []);
      setPatterns(patternsRes.data || []);
      setOpportunities(opportunitiesRes.data || []);
      setOptimization(optimizationRes.data?.[0] || null);
    } catch (error) {
      console.error('Error loading data:', error);
    }
  };

  const onNodeClick = useCallback((event: React.MouseEvent, node: Node) => {
    console.log('Node clicked:', node.type, node.data);
    // Delay opening details; if a double-click happens, we'll cancel this
    if (clickTimer.current) {
      clearTimeout(clickTimer.current);
      clickTimer.current = null;
    }
    pendingNodeRef.current = node;
    clickTimer.current = window.setTimeout(() => {
      if (pendingNodeRef.current) {
        console.log('Opening details for node:', pendingNodeRef.current.type);
        setSelectedNode(pendingNodeRef.current);
        setShowNodeDetail(true);
        pendingNodeRef.current = null;
      }
      clickTimer.current = null;
    }, 250);
  }, []);

  const onNodeDoubleClick = useCallback((event: React.MouseEvent, node: Node) => {
    console.log('Node double-clicked:', node.type, node.data);
    event.preventDefault();
    if (clickTimer.current) {
      clearTimeout(clickTimer.current);
      clickTimer.current = null;
    }
    pendingNodeRef.current = null;
    handleNodeDrillDown(node);
  }, [handleNodeDrillDown]);

  useEffect(() => {
    loadData();
  }, []);

  useEffect(() => {
    if (businessUnits.length > 0) {
      generateLevelBasedGraph();
    }
  }, [businessUnits, applications, services, opportunities, signals, generateLevelBasedGraph]);

  const getStateIcon = (stateType: string) => {
    switch (stateType) {
      case 'idle': return <Clock className="h-4 w-4" />;
      case 'oversized': return <TrendingUp className="h-4 w-4" />;
      case 'underutilized': return <BarChart3 className="h-4 w-4" />;
      case 'off_hours_candidate': return <Moon className="h-4 w-4" />;
      case 'cold_storage_candidate': return <Layers className="h-4 w-4" />;
      default: return <Activity className="h-4 w-4" />;
    }
  };

  const getRiskColor = (riskLevel: string) => {
    switch (riskLevel) {
      case 'low': return 'bg-green-500';
      case 'medium': return 'bg-yellow-500';
      case 'high': return 'bg-red-500';
      default: return 'bg-gray-500';
    }
  };

  return (
    <div className="space-y-6 p-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
            Graph-Driven FinOps Intelligence
          </h1>
          <p className="text-muted-foreground mt-2">
            Progressive drill-down from Business Units → Applications → Services → Optimizations
          </p>
        </div>
        <Button 
          onClick={generateSyntheticData} 
          disabled={isGenerating}
          className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700"
        >
          {isGenerating ? (
            <>
              <Activity className="h-4 w-4 mr-2 animate-spin" />
              Generating 1000+ Records...
            </>
          ) : (
            <>
              <Zap className="h-4 w-4 mr-2" />
              Generate 1000+ Demo Records
            </>
          )}
        </Button>
      </div>

      {/* Executive Summary */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center space-x-2">
              <Building2 className="h-5 w-5 text-blue-500" />
              <div>
                <p className="text-sm text-muted-foreground">Business Units</p>
                <p className="text-2xl font-bold">{businessUnits.length}</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center space-x-2">
              <Server className="h-5 w-5 text-purple-500" />
              <div>
                <p className="text-sm text-muted-foreground">Applications</p>
                <p className="text-2xl font-bold">{applications.length}</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center space-x-2">
              <Cloud className="h-5 w-5 text-green-500" />
              <div>
                <p className="text-sm text-muted-foreground">Services</p>
                <p className="text-2xl font-bold">{services.length}</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center space-x-2">
              <DollarSign className="h-5 w-5 text-emerald-500" />
              <div>
                <p className="text-sm text-muted-foreground">NPV Potential</p>
                <p className="text-2xl font-bold">
                  ${optimization?.net_present_value?.toLocaleString() || '0'}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Main Content Tabs */}
      <Tabs defaultValue="graph" className="space-y-4">
        <TabsList className="grid w-full grid-cols-6">
          <TabsTrigger value="graph">Progressive Graph</TabsTrigger>
          <TabsTrigger value="reasoning">Reasoning Flow</TabsTrigger>
          <TabsTrigger value="signals">Signals</TabsTrigger>
          <TabsTrigger value="states">States</TabsTrigger>
          <TabsTrigger value="patterns">Patterns</TabsTrigger>
          <TabsTrigger value="portfolio">Portfolio</TabsTrigger>
        </TabsList>

        <TabsContent value="graph" className="space-y-4">
          {/* Navigation Breadcrumb */}
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <span className="text-sm text-muted-foreground">Navigate:</span>
                  {breadcrumb.map((crumb, index) => (
                    <div key={crumb.level} className="flex items-center">
                      {index > 0 && <span className="mx-2 text-muted-foreground">/</span>}
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => handleBreadcrumbClick(crumb.level, crumb.id)}
                        className="text-sm hover:bg-muted"
                      >
                        {crumb.name}
                      </Button>
                    </div>
                  ))}
                </div>
                <div className="flex items-center space-x-2">
                  <Badge variant="outline">Level: {currentLevel.replace('-', ' ')}</Badge>
                  <Badge variant="secondary">
                    {currentLevel === 'overview' ? 'Business Units' :
                     currentLevel === 'business-unit' ? 'Applications' :
                     currentLevel === 'application' ? 'Services' : 'Optimizations'}
                  </Badge>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Network className="h-5 w-5" />
                Progressive Drill-Down Visualization
                <Badge variant="outline" className="ml-2">Double-click to drill down, Single-click for details</Badge>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="h-[600px] border rounded-lg overflow-hidden">
                <ReactFlow
                  nodes={nodes}
                  edges={edges}
                  onNodesChange={onNodesChange}
                  onEdgesChange={onEdgesChange}
                  onNodeClick={onNodeClick}
                  onNodeDoubleClick={onNodeDoubleClick}
                  nodeTypes={nodeTypes}
                  fitView
                  className="bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-900 dark:to-slate-800"
                  key={currentLevel} // Force re-render on level change for smooth transitions
                >
                  <Controls className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700" />
                  <MiniMap 
                    className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700"
                    nodeColor="#8b5cf6"
                    maskColor="rgba(0, 0, 0, 0.1)"
                  />
                  <Background gap={20} size={1} className="opacity-30" />
                </ReactFlow>
              </div>
              
              {/* Level-specific instructions and legend */}
              <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-4">
                <Card className="p-4">
                  <h4 className="font-semibold mb-2">Current Level Instructions</h4>
                  <p className="text-sm text-muted-foreground">
                    {currentLevel === 'overview' && "Double-click any Business Unit to see its Applications"}
                    {currentLevel === 'business-unit' && "Double-click any Application to see its Services"}
                    {currentLevel === 'application' && "Double-click any Service to see Optimization Opportunities"}
                    {currentLevel === 'service' && "Single-click any Optimization to see details"}
                  </p>
                </Card>
                
                <Card className="p-4">
                  <div className="flex items-center gap-6 text-sm">
                    {currentLevel === 'overview' && (
                      <div className="flex items-center gap-2">
                        <div className="w-4 h-4 bg-gradient-to-br from-blue-500 to-blue-600 rounded"></div>
                        <span>Business Units ({businessUnits.length})</span>
                      </div>
                    )}
                    {currentLevel === 'business-unit' && (
                      <div className="flex items-center gap-2">
                        <div className="w-4 h-4 bg-gradient-to-br from-purple-500 to-purple-600 rounded"></div>
                        <span>Applications ({applications.filter(a => a.business_unit_id === selectedBusinessUnit).length})</span>
                      </div>
                    )}
                    {currentLevel === 'application' && (
                      <div className="flex items-center gap-2">
                        <div className="w-4 h-4 bg-gradient-to-br from-green-500 to-green-600 rounded"></div>
                        <span>Services ({services.filter(s => s.application_id === selectedApplication).length})</span>
                      </div>
                    )}
                    {currentLevel === 'service' && (
                      <div className="flex items-center gap-2">
                        <div className="w-4 h-4 bg-gradient-to-br from-emerald-500 to-emerald-600 rounded"></div>
                        <span>Optimizations</span>
                      </div>
                    )}
                  </div>
                </Card>
              </div>
            </CardContent>
          </Card>

      {/* Node Detail Popup */}
      <NodeDetailPopup 
        node={selectedNode} 
        open={showNodeDetail} 
        onClose={() => setShowNodeDetail(false)}
        optimization={optimization}
        signals={signals}
        states={states}
        patterns={patterns}
        opportunities={opportunities}
      />
        </TabsContent>

        {/* Other tabs remain the same */}
        <TabsContent value="reasoning" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <GitBranch className="h-5 w-5" />
                Graph-Driven Reasoning Pipeline
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                <div className="text-center space-y-2">
                  <div className="mx-auto w-12 h-12 bg-blue-100 dark:bg-blue-900 rounded-full flex items-center justify-center">
                    <Activity className="h-6 w-6 text-blue-600" />
                  </div>
                  <h3 className="font-semibold">Signal Collection</h3>
                  <p className="text-sm text-muted-foreground">
                    Raw metrics from cloud resources: CPU, memory, network, storage access patterns
                  </p>
                  <Badge variant="outline">{signals.length} Active</Badge>
                </div>
                
                <div className="text-center space-y-2">
                  <div className="mx-auto w-12 h-12 bg-purple-100 dark:bg-purple-900 rounded-full flex items-center justify-center">
                    <Brain className="h-6 w-6 text-purple-600" />
                  </div>
                  <h3 className="font-semibold">Probabilistic States</h3>
                  <p className="text-sm text-muted-foreground">
                    AI-inferred resource states with confidence scores: idle, oversized, underutilized
                  </p>
                  <Badge variant="outline">{states.length} Identified</Badge>
                </div>
                
                <div className="text-center space-y-2">
                  <div className="mx-auto w-12 h-12 bg-green-100 dark:bg-green-900 rounded-full flex items-center justify-center">
                    <Network className="h-6 w-6 text-green-600" />
                  </div>
                  <h3 className="font-semibold">Archetypal Patterns</h3>
                  <p className="text-sm text-muted-foreground">
                    Cross-resource patterns: cluster waste, oversizing families, temporal inefficiencies
                  </p>
                  <Badge variant="outline">{patterns.length} Detected</Badge>
                </div>
                
                <div className="text-center space-y-2">
                  <div className="mx-auto w-12 h-12 bg-emerald-100 dark:bg-emerald-900 rounded-full flex items-center justify-center">
                    <Target className="h-6 w-6 text-emerald-600" />
                  </div>
                  <h3 className="font-semibold">Portfolio Optimization</h3>
                  <p className="text-sm text-muted-foreground">
                    Governed sequencing of actions to maximize NPV while minimizing risk
                  </p>
                  <Badge variant="outline">{opportunities.length} Opportunities</Badge>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="signals" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Real-time Signal Collection</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {signals.map((signal) => (
                  <div key={signal.id} className="flex items-center justify-between p-3 border rounded-lg">
                    <div className="flex items-center space-x-3">
                      <Activity className="h-4 w-4 text-blue-500" />
                      <div>
                        <p className="font-medium">{signal.resource_id}</p>
                        <p className="text-sm text-muted-foreground">
                          {signal.signal_type} - {signal.resource_type}
                        </p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="font-bold">{signal.value} {signal.unit}</p>
                      <p className="text-xs text-muted-foreground">
                        {new Date(signal.timestamp).toLocaleTimeString()}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="states" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Probabilistic Resource States</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {states.map((state) => (
                  <div key={state.id} className="p-4 border rounded-lg space-y-3">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-2">
                        {getStateIcon(state.state_type)}
                        <span className="font-medium">{state.resource_id}</span>
                      </div>
                      <Badge variant="secondary">{state.state_type}</Badge>
                    </div>
                    <div className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span>Confidence</span>
                        <span>{(state.confidence * 100).toFixed(1)}%</span>
                      </div>
                      <Progress value={state.confidence * 100} className="h-2" />
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="patterns" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Archetypal Cost Patterns</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {patterns.map((pattern) => (
                  <div key={pattern.id} className="p-4 border rounded-lg space-y-3">
                    <div className="flex items-center justify-between">
                      <div>
                        <h3 className="font-semibold">{pattern.pattern_name}</h3>
                        <p className="text-sm text-muted-foreground">{pattern.pattern_type}</p>
                      </div>
                      <div className="text-right">
                        <p className="font-bold text-green-600">
                          ${pattern.potential_savings.toLocaleString()}
                        </p>
                        <p className="text-xs text-muted-foreground">Potential Savings</p>
                      </div>
                    </div>
                    <div className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span>Pattern Confidence</span>
                        <span>{(pattern.confidence * 100).toFixed(1)}%</span>
                      </div>
                      <Progress value={pattern.confidence * 100} className="h-2" />
                    </div>
                    <div className="flex flex-wrap gap-1">
                      {pattern.affected_resources.map((resource, index) => (
                        <Badge key={index} variant="outline" className="text-xs">
                          {resource}
                        </Badge>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="portfolio" className="space-y-4">
          {optimization && (
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <div className="lg:col-span-2 space-y-4">
                <Card>
                  <CardHeader>
                    <CardTitle>Optimized Action Portfolio</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {opportunities.slice(0, 10).map((opportunity) => (
                        <div key={opportunity.id} className="p-4 border rounded-lg">
                          <div className="flex items-center justify-between mb-3">
                            <div className="flex items-center space-x-3">
                              <div className={`w-2 h-2 rounded-full ${getRiskColor(opportunity.risk_level)}`} />
                              <span className="font-medium">{opportunity.opportunity_type}</span>
                              {opportunity.governance_approval_required && (
                                <Shield className="h-4 w-4 text-orange-500" />
                              )}
                            </div>
                            <div className="text-right">
                              <p className="font-bold text-green-600">
                                ${opportunity.estimated_savings.toLocaleString()}
                              </p>
                              <Badge variant="outline" className="text-xs">
                                {opportunity.risk_level} risk
                              </Badge>
                            </div>
                          </div>
                          <div className="flex flex-wrap gap-1">
                            {opportunity.target_resources.map((resource, resourceIndex) => (
                              <Badge key={resourceIndex} variant="secondary" className="text-xs">
                                {resource}
                              </Badge>
                            ))}
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>

                {/* Rationale */}
                <Card className="animate-fade-in">
                  <CardHeader>
                    <CardTitle>Why this portfolio? (8-step rationale)</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    {/* Step 1 */}
                    <section>
                      <div className="flex items-center gap-2 mb-2">
                        <div className="w-6 h-6 bg-blue-500 text-white rounded-full flex items-center justify-center text-sm font-bold">1</div>
                        <h3 className="font-semibold text-blue-600">Sensing (Collecting clues)</h3>
                      </div>
                      <p className="text-sm text-muted-foreground mb-2">We collect simple facts (signals) across your estate:</p>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                        {signals.slice(0, 4).map((s, i) => (
                          <div key={i} className="bg-muted/50 p-2 rounded text-xs">
                            <span className="font-medium">{s.resource_type}:</span> {s.signal_type} = {s.value} {s.unit}
                          </div>
                        ))}
                      </div>
                      <p className="text-xs text-muted-foreground mt-2">Total signals analyzed: {signals.length}</p>
                    </section>

                    {/* Step 2 */}
                    <section>
                      <div className="flex items-center gap-2 mb-2">
                        <div className="w-6 h-6 bg-purple-500 text-white rounded-full flex items-center justify-center text-sm font-bold">2</div>
                        <h3 className="font-semibold text-purple-600">Understanding (States)</h3>
                      </div>
                      <p className="text-sm text-muted-foreground mb-2">We bundle clues together to label each thing with a state:</p>
                      <div className="flex flex-wrap gap-2">
                        {Array.from(new Set(states.map(s => s.state_type))).map((type, idx) => (
                          <Badge key={idx} variant="outline" className="text-xs">
                            {String(type).replace('_', ' ')}: {states.filter(s => s.state_type === type).length}
                          </Badge>
                        ))}
                      </div>
                      <p className="text-xs text-muted-foreground mt-2">Like saying: "Not just one quiet minute—these {states.filter(s => s.state_type === 'idle').length} resources have been idle all week."</p>
                    </section>

                    {/* Step 3 */}
                    <section>
                      <div className="flex items-center gap-2 mb-2">
                        <div className="w-6 h-6 bg-orange-500 text-white rounded-full flex items-center justify-center text-sm font-bold">3</div>
                        <h3 className="font-semibold text-orange-600">Spotting Patterns</h3>
                      </div>
                      <p className="text-sm text-muted-foreground mb-2">We look for bigger patterns across many things:</p>
                      <div className="space-y-2">
                        {patterns.slice(0, 3).map((p, i) => (
                          <div key={i} className="bg-muted/50 p-2 rounded text-xs">
                            <div className="flex justify-between items-center">
                              <span className="font-medium">{p.pattern_name}</span>
                              <Badge variant="secondary" className="text-xs">${p.potential_savings.toLocaleString()}</Badge>
                            </div>
                            <p className="text-muted-foreground mt-1">Affects {p.affected_resources.length} resources • {(p.confidence * 100).toFixed(0)}% confidence</p>
                          </div>
                        ))}
                      </div>
                      <p className="text-xs text-muted-foreground mt-2">Total patterns identified: {patterns.length}</p>
                    </section>

                    {/* Step 4 */}
                    <section>
                      <div className="flex items-center gap-2 mb-2">
                        <div className="w-6 h-6 bg-green-500 text-white rounded-full flex items-center justify-center text-sm font-bold">4</div>
                        <h3 className="font-semibold text-green-600">Creating Options (Opportunities)</h3>
                      </div>
                      <p className="text-sm text-muted-foreground mb-2">For each pattern we don't jump to just one action. We list choices:</p>
                      <div className="space-y-2">
                        {opportunities.slice(0, 3).map((opp, i) => (
                          <div key={i} className="bg-muted/50 p-2 rounded text-xs">
                            <div className="flex justify-between items-center">
                              <span className="font-medium">{opp.opportunity_type}</span>
                              <div className="flex gap-1">
                                <Badge variant="secondary" className="text-xs">${opp.estimated_savings.toLocaleString()}</Badge>
                                <Badge variant={opp.risk_level === 'low' ? 'default' : opp.risk_level === 'medium' ? 'secondary' : 'destructive'} className="text-xs">{opp.risk_level} risk</Badge>
                              </div>
                            </div>
                            <p className="text-muted-foreground mt-1">Targets {opp.target_resources.length} resources</p>
                          </div>
                        ))}
                      </div>
                      <p className="text-xs text-muted-foreground mt-2">Like deciding: Do we shrink, turn off at night, or combine resources?</p>
                    </section>

                    {/* Step 5 */}
                    <section>
                      <div className="flex items-center gap-2 mb-2">
                        <div className="w-6 h-6 bg-indigo-500 text-white rounded-full flex items-center justify-center text-sm font-bold">5</div>
                        <h3 className="font-semibold text-indigo-600">Picking the Best Mix (Portfolio)</h3>
                      </div>
                      <p className="text-sm text-muted-foreground mb-2">We rank all choices by multiple criteria:</p>
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <h4 className="font-medium text-sm mb-2">Selection Criteria:</h4>
                          <ul className="text-xs text-muted-foreground space-y-1">
                            <li>💰 Financial impact: ${optimization?.total_estimated_savings?.toLocaleString() || '0'}</li>
                            <li>⚠️ Risk assessment: {((optimization?.risk_score || 0) * 100).toFixed(0)}%</li>
                            <li>⏱️ Implementation time: varies by opportunity</li>
                            <li>🔄 Dependencies: checked for conflicts</li>
                          </ul>
                        </div>
                        <div>
                          <h4 className="font-medium text-sm mb-2">Portfolio Composition:</h4>
                          <div className="space-y-1">
                            {Array.from(new Set(opportunities.filter(opp => optimization?.selected_opportunities?.includes(opp.id)).map(opp => opp.opportunity_type))).map((type, i) => (
                              <div key={i} className="text-xs flex justify-between">
                                <span>{type}</span>
                                <span>{opportunities.filter(opp => opp.opportunity_type === type && optimization?.selected_opportunities?.includes(opp.id)).length}</span>
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>
                    </section>

                    {/* Step 6 */}
                    <section>
                      <div className="flex items-center gap-2 mb-2">
                        <div className="w-6 h-6 bg-red-500 text-white rounded-full flex items-center justify-center text-sm font-bold">6</div>
                        <h3 className="font-semibold text-red-600">Following the Rules (Governance)</h3>
                      </div>
                      <p className="text-sm text-muted-foreground mb-2">We have safety rules to protect critical operations:</p>
                      <div className="space-y-2">
                        <div className="flex items-center gap-2 text-xs">
                          <Shield className="h-3 w-3 text-orange-500" />
                          <span>Approval required for {opportunities.filter(opp => opp.governance_approval_required).length} high-impact changes</span>
                        </div>
                        <div className="flex items-center gap-2 text-xs">
                          <AlertTriangle className="h-3 w-3 text-yellow-500" />
                          <span>Production workloads protected with additional safeguards</span>
                        </div>
                        <div className="flex items-center gap-2 text-xs">
                          <CheckCircle className="h-3 w-3 text-green-500" />
                          <span>Data retention policies automatically enforced</span>
                        </div>
                      </div>
                      <p className="text-xs text-muted-foreground mt-2">Like needing a teacher's signature before moving a finals exam room.</p>
                    </section>

                    {/* Step 7 */}
                    <section>
                      <div className="flex items-center gap-2 mb-2">
                        <div className="w-6 h-6 bg-teal-500 text-white rounded-full flex items-center justify-center text-sm font-bold">7</div>
                        <h3 className="font-semibold text-teal-600">Careful Execution</h3>
                      </div>
                      <p className="text-sm text-muted-foreground mb-2">Our execution process:</p>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-2 text-xs">
                        <div className="space-y-1">
                          <div className="flex items-center gap-2"><div className="w-2 h-2 bg-blue-500 rounded-full"></div><span>Take system snapshot</span></div>
                          <div className="flex items-center gap-2"><div className="w-2 h-2 bg-blue-500 rounded-full"></div><span>Implement change gradually</span></div>
                        </div>
                        <div className="space-y-1">
                          <div className="flex items-center gap-2"><div className="w-2 h-2 bg-blue-500 rounded-full"></div><span>Monitor performance impact</span></div>
                          <div className="flex items-center gap-2"><div className="w-2 h-2 bg-blue-500 rounded-full"></div><span>Automatic rollback if issues</span></div>
                        </div>
                      </div>
                      <p className="text-xs text-muted-foreground mt-2">This avoids "we trashed the lab and can't put it back."</p>
                    </section>

                    {/* Step 8 */}
                    <section>
                      <div className="flex items-center gap-2 mb-2">
                        <div className="w-6 h-6 bg-gray-500 text-white rounded-full flex items-center justify-center text-sm font-bold">8</div>
                        <h3 className="font-semibold text-gray-600">Learning & Improving</h3>
                      </div>
                      <p className="text-sm text-muted-foreground mb-2">After each change we check and adjust future decisions:</p>
                      <div className="grid grid-cols-3 gap-2 text-xs">
                        <div className="text-center p-2 bg-muted/50 rounded">
                          <p className="font-medium">Accuracy</p>
                          <p className="text-muted-foreground">Did we save as expected?</p>
                        </div>
                        <div className="text-center p-2 bg-muted/50 rounded">
                          <p className="font-medium">Impact</p>
                          <p className="text-muted-foreground">Any issues caused?</p>
                        </div>
                        <div className="text-center p-2 bg-muted/50 rounded">
                          <p className="font-medium">Tuning</p>
                          <p className="text-muted-foreground">Adjust future models</p>
                        </div>
                      </div>
                      <p className="text-xs text-muted-foreground mt-2">We adjust our future decisions—like a sports team reviewing game footage.</p>
                    </section>
                  </CardContent>
                </Card>
              </div>
              
              <div className="space-y-4">
                <Card>
                  <CardHeader>
                    <CardTitle>Portfolio Metrics</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div>
                      <p className="text-sm text-muted-foreground">Total Estimated Savings</p>
                      <p className="text-2xl font-bold text-green-600">
                        ${optimization.total_estimated_savings.toLocaleString()}
                      </p>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Net Present Value</p>
                      <p className="text-2xl font-bold">
                        ${optimization.net_present_value.toLocaleString()}
                      </p>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Risk Score</p>
                      <div className="flex items-center space-x-2">
                        <Progress value={optimization.risk_score * 100} className="flex-1 h-2" />
                        <span className="text-sm">{(optimization.risk_score * 100).toFixed(0)}%</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>
                
                <Card>
                  <CardHeader>
                    <CardTitle>Governance & Learning</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <div className="flex items-center space-x-2">
                      <CheckCircle className="h-4 w-4 text-green-500" />
                      <span className="text-sm">Auditability Enabled</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Shield className="h-4 w-4 text-blue-500" />
                      <span className="text-sm">Governance Constraints Applied</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Brain className="h-4 w-4 text-purple-500" />
                      <span className="text-sm">Continuous Learning Active</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <AlertTriangle className="h-4 w-4 text-orange-500" />
                      <span className="text-sm">Conflict Resolution Enabled</span>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          )}
        </TabsContent>
      </Tabs>
    </div>
  );
};

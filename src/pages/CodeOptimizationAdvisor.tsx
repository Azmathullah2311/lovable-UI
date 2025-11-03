import { MainLayout } from "@/components/Layout/MainLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Code, Search, Filter, ExternalLink, GitPullRequest, AlertTriangle, Brain, Zap } from "lucide-react";
import { useState } from "react";
import { useToast } from "@/hooks/use-toast";
import { CodeAnalysisModal } from "@/components/CodeOptimization/CodeAnalysisModal";

const CodeOptimizationAdvisor = () => {
  const { toast } = useToast();
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedSeverity, setSelectedSeverity] = useState("all");
  const [showAnalysisModal, setShowAnalysisModal] = useState(false);

  const codeIssues = [
    {
      id: "aws-opt-001",
      service: "data-processor-lambda",
      issue: "N+1 DynamoDB writes in batch processing",
      timeToFix: "2-3 days",
      severity: "High",
      impact: "$1,200/mo",
      confidence: "95%",
      description: "Individual put_item calls instead of batch_write_item causing excessive WCU consumption",
      file: "lambda/data_processor.py:134-142",
      status: "open",
      codeSnippet: "for record in data['records']: table.put_item(Item=record)"
    },
    {
      id: "aws-opt-002",
      service: "analytics-service",
      issue: "Inefficient S3 list operations without pagination",
      timeToFix: "1-2 days",
      severity: "High", 
      impact: "$850/mo",
      confidence: "92%",
      description: "list_objects_v2 called without pagination causing timeout and memory issues",
      file: "services/analytics.py:67-75",
      status: "open",
      codeSnippet: "response = self.s3.list_objects_v2(Bucket=bucket_name, Prefix=prefix)"
    },
    {
      id: "aws-opt-003",
      service: "notification-handler",
      issue: "Individual Lambda invocations instead of batching",
      timeToFix: "3-5 days",
      severity: "High",
      impact: "$2,100/mo",
      confidence: "98%",
      description: "Triggering separate Lambda functions for each record causing cold start costs",
      file: "handlers/notification.py:156-168",
      status: "in-progress",
      codeSnippet: "for result in results: lambda_client.invoke(FunctionName='handler', Payload=data)"
    },
    {
      id: "aws-opt-004",
      service: "ec2-monitor",
      issue: "Individual CloudWatch metric requests",
      timeToFix: "1-2 days",
      severity: "Medium",
      impact: "$420/mo",
      confidence: "88%",
      description: "get_metric_statistics called per instance instead of batch requests",
      file: "monitoring/ec2_monitor.py:89-97",
      status: "open",
      codeSnippet: "cloudwatch.get_metric_statistics(InstanceId=instance_id, MetricName='CPUUtilization')"
    },
    {
      id: "aws-opt-005", 
      service: "cost-analyzer",
      issue: "Synchronous Athena query execution blocking Lambda",
      timeToFix: "5-7 days",
      severity: "High",
      impact: "$1,800/mo",
      confidence: "94%",
      description: "Athena queries executed synchronously causing Lambda timeout and cost escalation",
      file: "analytics/cost_analyzer.py:234-256",
      status: "open",
      codeSnippet: "while True: status = athena.get_query_execution(); time.sleep(1)"
    },
    {
      id: "aws-opt-006",
      service: "s3-optimizer",
      issue: "Missing S3 Transfer Acceleration for large files",
      timeToFix: "0.5-1 day", 
      severity: "Medium",
      impact: "$380/mo",
      confidence: "85%",
      description: "Large file uploads without transfer acceleration causing bandwidth costs",
      file: "storage/s3_optimizer.py:145-152",
      status: "open",
      codeSnippet: "s3.put_object(Bucket=bucket, Key=key, Body=data)"
    },
    {
      id: "aws-opt-007",
      service: "stream-processor",
      issue: "Kinesis records processed individually instead of batching",
      timeToFix: "2-3 days",
      severity: "High",
      impact: "$950/mo", 
      confidence: "91%",
      description: "Processing Kinesis stream records one by one instead of batch processing",
      file: "streams/processor.py:78-89",
      status: "open",
      codeSnippet: "for record in event['Records']: process_single_record(record)"
    },
    {
      id: "aws-opt-008",
      service: "security-scanner",
      issue: "Dangerous eval() usage creating security vulnerabilities",
      timeToFix: "1-2 days",
      severity: "Critical",
      impact: "$0/mo (Security Risk)",
      confidence: "100%",
      description: "Using eval() for dynamic expression evaluation poses injection risks",
      file: "utils/expression_parser.py:45-48",
      status: "open",
      codeSnippet: "result = eval(field['expression'])"
    },
    {
      id: "aws-opt-009",
      service: "db-cleaner",
      issue: "DynamoDB scan operation without pagination",
      timeToFix: "2-3 days",
      severity: "Medium",
      impact: "$290/mo",
      confidence: "87%",
      description: "Full table scan for cleanup instead of query with GSI causing RCU spike",
      file: "cleanup/db_cleaner.py:112-125",
      status: "resolved",
      codeSnippet: "response = table.scan(); items = response['Items']"
    },
    {
      id: "aws-opt-010",
      service: "log-analyzer",
      issue: "CloudWatch Logs inefficient pattern matching",
      timeToFix: "1-2 days",
      severity: "Medium",
      impact: "$340/mo",
      confidence: "83%",
      description: "Fetching all log events for analysis instead of using CloudWatch Insights",
      file: "monitoring/log_analyzer.py:89-104",
      status: "open",
      codeSnippet: "for event in events['events']: if 'error' in message.lower()"
    },
    {
      id: "aws-opt-011",
      service: "cost-reporter",
      issue: "Cost Explorer API called without caching",
      timeToFix: "0.5-1 day",
      severity: "Low",
      impact: "$180/mo",
      confidence: "79%",
      description: "Repeated Cost Explorer calls for same data causing API throttling",
      file: "reporting/cost_reporter.py:67-72",
      status: "open",
      codeSnippet: "cost_data = ce.get_cost_and_usage(TimePeriod=period)"
    },
    {
      id: "aws-opt-012",
      service: "s3-lifecycle",
      issue: "Missing S3 Intelligent Tiering configuration",
      timeToFix: "0.5 day", 
      severity: "Low", 
      impact: "$520/mo",
      confidence: "90%",
      description: "Standard storage class used for all objects without lifecycle policies",
      file: "storage/s3_lifecycle.py:23-34",
      status: "open",
      codeSnippet: "StorageClass='STANDARD' # Should use Intelligent Tiering"
    }
  ];

  const filteredIssues = codeIssues.filter(issue => 
    issue.service.toLowerCase().includes(searchTerm.toLowerCase()) &&
    (selectedSeverity === "all" || issue.severity.toLowerCase() === selectedSeverity.toLowerCase())
  );

  const handleViewDetails = (id: string) => {
    toast({
      title: "Opening Code Analysis",
      description: `Viewing detailed code analysis for ${id}`,
    });
  };

  const handleCreatePR = (issue: any) => {
    toast({
      title: "Creating Code Fix PR",
      description: `Creating pull request for ${issue.service}: ${issue.issue}`,
    });
  };

  const handleStartFix = (id: string) => {
    toast({
      title: "Starting Fix",
      description: `AI agent is analyzing and creating a fix for issue ${id}`,
    });
  };

  const totalImpact = filteredIssues.reduce((sum, issue) => 
    sum + parseInt(issue.impact.replace(/[$,/mo]/g, '')), 0
  );

  return (
    <MainLayout>
      <div className="space-y-6">
        <div className="mb-6">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
              <Code className="w-5 h-5 text-primary" />
            </div>
            <h1 className="text-3xl font-bold">Code Optimization Advisor</h1>
          </div>
          <p className="text-muted-foreground">AI-powered code analysis to identify performance bottlenecks and cost optimizations</p>
        </div>

        {/* AI Code Analysis Section */}
        <Card className="bg-gradient-to-r from-violet-50 to-indigo-50 border-violet-200">
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle className="flex items-center gap-2">
                  <Brain className="h-5 w-5 text-violet-600" />
                  AI Code Optimization Analysis
                </CardTitle>
                <p className="text-sm text-muted-foreground mt-1">
                  Deploy 4 specialized AI agents to analyze Python code for AWS optimization opportunities
                </p>
              </div>
              <Button 
                onClick={() => setShowAnalysisModal(true)}
                className="bg-violet-600 hover:bg-violet-700"
              >
                <Zap className="h-4 w-4 mr-2" />
                Analyze Code
              </Button>
            </div>
          </CardHeader>
        </Card>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Code Issues</p>
                  <p className="text-2xl font-bold">{filteredIssues.length}</p>
                </div>
                <Code className="w-8 h-8 text-primary" />
              </div>
            </CardContent>
          </Card>
          
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Cost Impact</p>
                  <p className="text-2xl font-bold text-orange-600">${totalImpact.toLocaleString()}/mo</p>
                </div>
                <Badge className="bg-orange-500/10 text-orange-600">Inefficiency</Badge>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Critical & High Severity</p>
                  <p className="text-2xl font-bold">{filteredIssues.filter(i => ['Critical', 'High'].includes(i.severity)).length}</p>
                </div>
                <AlertTriangle className="w-8 h-8 text-red-500" />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Avg Confidence</p>
                  <p className="text-2xl font-bold">83%</p>
                </div>
                <Badge variant="outline">AI Analyzed</Badge>
              </div>
            </CardContent>
          </Card>
        </div>

        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle>Code Optimization Issues</CardTitle>
              <div className="flex items-center gap-2">
                <div className="relative">
                  <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
                  <Input
                    placeholder="Search services..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-8 w-64"
                  />
                </div>
                <Select value={selectedSeverity} onValueChange={setSelectedSeverity}>
                  <SelectTrigger className="w-32">
                    <Filter className="w-4 h-4 mr-2" />
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All</SelectItem>
                    <SelectItem value="critical">Critical</SelectItem>
                    <SelectItem value="high">High</SelectItem>
                    <SelectItem value="medium">Medium</SelectItem>
                    <SelectItem value="low">Low</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Service</TableHead>
                  <TableHead>Issue</TableHead>
                  <TableHead>Time to Fix</TableHead>
                  <TableHead>Severity</TableHead>
                  <TableHead>Cost Impact</TableHead>
                  <TableHead>Confidence</TableHead>
                  <TableHead>File</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredIssues.map((issue) => (
                  <TableRow key={issue.id}>
                    <TableCell className="font-medium">{issue.service}</TableCell>
                    <TableCell>
                      <div className="max-w-xs">
                        <div className="font-medium">{issue.issue}</div>
                        <div className="text-xs text-muted-foreground mt-1">{issue.description}</div>
                        {issue.codeSnippet && (
                          <div className="text-xs bg-muted p-2 rounded mt-2 font-mono">
                            {issue.codeSnippet}
                          </div>
                        )}
                      </div>
                    </TableCell>
                    <TableCell>
                      <Badge variant="outline">{issue.timeToFix}</Badge>
                    </TableCell>
                    <TableCell>
                      <Badge 
                        variant={
                          issue.severity === 'Critical' ? 'destructive' : 
                          issue.severity === 'High' ? 'destructive' : 
                          issue.severity === 'Medium' ? 'default' : 'secondary'
                        }
                      >
                        {issue.severity}
                      </Badge>
                    </TableCell>
                    <TableCell className="font-medium text-orange-600">{issue.impact}</TableCell>
                    <TableCell>{issue.confidence}</TableCell>
                    <TableCell className="text-xs text-muted-foreground">{issue.file}</TableCell>
                    <TableCell>
                      <Badge 
                        variant={issue.status === 'resolved' ? 'default' : issue.status === 'in-progress' ? 'secondary' : 'outline'}
                      >
                        {issue.status}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center gap-1">
                        <Button 
                          size="sm" 
                          variant="ghost"
                          onClick={() => handleViewDetails(issue.id)}
                        >
                          <ExternalLink className="w-4 h-4" />
                        </Button>
                        {issue.status === 'open' && (
                          <>
                            <Button 
                              size="sm" 
                              variant="outline"
                              onClick={() => handleStartFix(issue.id)}
                            >
                              Start Fix
                            </Button>
                            <Button 
                              size="sm"
                              onClick={() => handleCreatePR(issue)}
                            >
                              <GitPullRequest className="w-4 h-4 mr-1" />
                              PR
                            </Button>
                          </>
                        )}
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>

        {/* Code Analysis Modal */}
        <CodeAnalysisModal 
          isOpen={showAnalysisModal}
          onClose={() => setShowAnalysisModal(false)}
        />
      </div>
    </MainLayout>
  );
};

export default CodeOptimizationAdvisor;
import { useState, useEffect } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Card, CardContent } from "@/components/ui/card";
import { Brain, Code, Database, Cloud, CheckCircle, AlertTriangle, Zap, FileText } from "lucide-react";

interface CodeAnalysisModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const agents = [
  { name: "Performance Agent", icon: Zap, color: "text-blue-500", bg: "bg-blue-500/10" },
  { name: "Database Agent", icon: Database, color: "text-green-500", bg: "bg-green-500/10" },
  { name: "AWS Cost Agent", icon: Cloud, color: "text-orange-500", bg: "bg-orange-500/10" },
  { name: "Security Agent", icon: AlertTriangle, color: "text-red-500", bg: "bg-red-500/10" }
];

const pythonCodeLines = [
  "import boto3",
  "import json",
  "import asyncio",
  "import logging",
  "from typing import List, Dict, Optional, Any",
  "from botocore.exceptions import ClientError, NoCredentialsError",
  "from datetime import datetime, timedelta",
  "import pandas as pd",
  "import numpy as np",
  "from concurrent.futures import ThreadPoolExecutor, as_completed",
  "import threading",
  "import time",
  "import os",
  "import hashlib",
  "import base64",
  "from decimal import Decimal",
  "",
  "# AWS Service Clients - Global initialization (ANTI-PATTERN)",
  "s3_client = boto3.client('s3')",
  "dynamodb = boto3.resource('dynamodb')",
  "lambda_client = boto3.client('lambda')",
  "ec2_client = boto3.client('ec2')",
  "cloudwatch = boto3.client('cloudwatch')",
  "sqs_client = boto3.client('sqs')",
  "sns_client = boto3.client('sns')",
  "rds_client = boto3.client('rds')",
  "",
  "# Configuration Constants",
  "BUCKET_NAME = 'data-processing-bucket'",
  "TABLE_NAME = 'ProcessedData'",
  "QUEUE_URL = 'https://sqs.us-east-1.amazonaws.com/123456789/data-queue'",
  "TOPIC_ARN = 'arn:aws:sns:us-east-1:123456789:notifications'",
  "",
  "class LegacyDataProcessor:",
  "    def __init__(self):",
  "        # INEFFICIENT: Creating new clients in constructor",
  "        self.s3 = boto3.client('s3')",
  "        self.dynamodb = boto3.resource('dynamodb')",
  "        self.lambda_client = boto3.client('lambda')",
  "        self.processing_errors = []",
  "        self.batch_size = 1  # INEFFICIENT: Single item processing",
  "        self.retry_count = 0",
  "        self.max_retries = 3",
  "",
  "    def list_s3_objects(self, bucket_name: str, prefix: str = '') -> List[str]:",
  "        \"\"\"List all objects in S3 bucket - INEFFICIENT pagination\"\"\"",
  "        objects = []",
  "        try:",
  "            # INEFFICIENT: Not using pagination properly",
  "            response = self.s3.list_objects_v2(Bucket=bucket_name, Prefix=prefix)",
  "            if 'Contents' in response:",
  "                for obj in response['Contents']:",
  "                    objects.append(obj['Key'])",
  "            return objects",
  "        except ClientError as e:",
  "            # POOR ERROR HANDLING: Generic exception handling",
  "            print(f'Error listing objects: {e}')",
  "            return []",
  "",
  "    def download_file_from_s3(self, bucket: str, key: str) -> Optional[Dict]:",
  "        \"\"\"Download and parse JSON file from S3\"\"\"",
  "        try:",
  "            # INEFFICIENT: No connection reuse",
  "            response = self.s3.get_object(Bucket=bucket, Key=key)",
  "            content = response['Body'].read().decode('utf-8')",
  "            # SECURITY RISK: No input validation",
  "            return json.loads(content)",
  "        except ClientError as e:",
  "            if e.response['Error']['Code'] == 'NoSuchKey':",
  "                logging.error(f'File {key} not found in bucket {bucket}')",
  "            else:",
  "                logging.error(f'Error downloading {key}: {e}')",
  "            return None",
  "",
  "    def upload_file_to_s3(self, bucket: str, key: str, data: Any) -> bool:",
  "        \"\"\"Upload data to S3 as JSON\"\"\"",
  "        try:",
  "            # INEFFICIENT: Converting to string every time",
  "            json_data = json.dumps(data, default=str)",
  "            self.s3.put_object(",
  "                Bucket=bucket,",
  "                Key=key,",
  "                Body=json_data,",
  "                ContentType='application/json'",
  "            )",
  "            return True",
  "        except Exception as e:",
  "            logging.error(f'Failed to upload {key}: {e}')",
  "            return False",
  "",
  "    def process_large_dataset(self, file_keys: List[str]) -> List[Dict]:",
  "        \"\"\"Process multiple files - INEFFICIENT implementation\"\"\"",
  "        results = []",
  "        for file_key in file_keys:",
  "            # INEFFICIENT: Sequential processing",
  "            data = self.download_file_from_s3(BUCKET_NAME, file_key)",
  "            if data:",
  "                # MEMORY ISSUE: Loading entire dataset into memory",
  "                processed_data = self.transform_dataset(data)",
  "                results.append(processed_data)",
  "                ",
  "                # INEFFICIENT: Individual database writes",
  "                self.store_in_dynamodb(processed_data)",
  "                ",
  "                # COST ISSUE: Individual Lambda invocations",
  "                self.trigger_downstream_processing(processed_data)",
  "        return results",
  "",
  "    def transform_dataset(self, data: Dict) -> Dict:",
  "        \"\"\"Transform raw data - CPU intensive operations\"\"\"",
  "        transformed = {",
  "            'id': data.get('id'),",
  "            'timestamp': datetime.now().isoformat(),",
  "            'processed_records': []",
  "        }",
  "        ",
  "        # INEFFICIENT: Nested loops without optimization",
  "        for record in data.get('records', []):",
  "            for field in record.get('fields', []):",
  "                # SECURITY RISK: Using eval",
  "                if 'expression' in field:",
  "                    try:",
  "                        result = eval(field['expression'])",
  "                        field['computed_value'] = result",
  "                    except:",
  "                        field['computed_value'] = None",
  "                ",
  "                # INEFFICIENT: String operations in loop",
  "                field['hash'] = hashlib.md5(",
  "                    str(field).encode('utf-8')",
  "                ).hexdigest()",
  "            ",
  "            transformed['processed_records'].append(record)",
  "        ",
  "        return transformed",
  "",
  "    def store_in_dynamodb(self, data: Dict) -> bool:",
  "        \"\"\"Store processed data in DynamoDB\"\"\"",
  "        try:",
  "            table = self.dynamodb.Table(TABLE_NAME)",
  "            ",
  "            # INEFFICIENT: Individual put_item calls",
  "            for record in data['processed_records']:",
  "                # COST ISSUE: Each write costs money",
  "                table.put_item(Item={",
  "                    'id': record.get('id', ''),",
  "                    'data': json.dumps(record),",
  "                    'timestamp': data['timestamp'],",
  "                    'ttl': int(time.time()) + 86400  # 24 hours",
  "                })",
  "            ",
  "            return True",
  "        except ClientError as e:",
  "            logging.error(f'DynamoDB error: {e}')",
  "            return False",
  "",
  "    def trigger_downstream_processing(self, data: Dict) -> None:",
  "        \"\"\"Trigger Lambda functions for further processing\"\"\"",
  "        # COST ISSUE: Multiple Lambda invocations",
  "        functions = [",
  "            'data-validator',",
  "            'data-enricher',",
  "            'notification-sender',",
  "            'metrics-collector'",
  "        ]",
  "        ",
  "        for function_name in functions:",
  "            try:",
  "                # INEFFICIENT: Synchronous invocation",
  "                response = self.lambda_client.invoke(",
  "                    FunctionName=function_name,",
  "                    InvocationType='RequestResponse',",
  "                    Payload=json.dumps(data)",
  "                )",
  "                ",
  "                # MEMORY LEAK: Not reading response",
  "                result = response['Payload'].read()",
  "            except Exception as e:",
  "                logging.error(f'Lambda invocation failed for {function_name}: {e}')",
  "",
  "    def batch_process_sqs_messages(self) -> None:",
  "        \"\"\"Process messages from SQS queue\"\"\"",
  "        while True:",
  "            try:",
  "                # INEFFICIENT: Polling without delay",
  "                response = sqs_client.receive_message(",
  "                    QueueUrl=QUEUE_URL,",
  "                    MaxNumberOfMessages=1,  # INEFFICIENT: Single message",
  "                    WaitTimeSeconds=0  # INEFFICIENT: No long polling",
  "                )",
  "                ",
  "                if 'Messages' in response:",
  "                    for message in response['Messages']:",
  "                        # BLOCKING: Synchronous processing",
  "                        self.process_sqs_message(message)",
  "                        ",
  "                        # INEFFICIENT: Individual delete",
  "                        sqs_client.delete_message(",
  "                            QueueUrl=QUEUE_URL,",
  "                            ReceiptHandle=message['ReceiptHandle']",
  "                        )",
  "                else:",
  "                    # INEFFICIENT: Busy waiting",
  "                    time.sleep(0.1)",
  "            except Exception as e:",
  "                logging.error(f'SQS processing error: {e}')",
  "                break",
  "",
  "    def process_sqs_message(self, message: Dict) -> None:",
  "        \"\"\"Process individual SQS message\"\"\"",
  "        try:",
  "            body = json.loads(message['Body'])",
  "            ",
  "            # INEFFICIENT: Database call for each message",
  "            existing_data = self.get_existing_data(body.get('id'))",
  "            ",
  "            if existing_data:",
  "                # INEFFICIENT: Full data reload",
  "                merged_data = self.merge_data(existing_data, body)",
  "                self.store_in_dynamodb(merged_data)",
  "            else:",
  "                # INEFFICIENT: Individual record processing",
  "                self.store_in_dynamodb(body)",
  "                ",
  "            # COST ISSUE: SNS notification for each message",
  "            self.send_notification(f'Processed message {body.get(\"id\")}')",
  "            ",
  "        except json.JSONDecodeError:",
  "            logging.error(f'Invalid JSON in message: {message[\"Body\"]}')",
  "        except Exception as e:",
  "            logging.error(f'Message processing error: {e}')",
  "",
  "    def get_existing_data(self, record_id: str) -> Optional[Dict]:",
  "        \"\"\"Retrieve existing data from DynamoDB\"\"\"",
  "        try:",
  "            table = self.dynamodb.Table(TABLE_NAME)",
  "            response = table.get_item(Key={'id': record_id})",
  "            return response.get('Item')",
  "        except ClientError as e:",
  "            logging.error(f'DynamoDB get_item error: {e}')",
  "            return None",
  "",
  "    def merge_data(self, existing: Dict, new_data: Dict) -> Dict:",
  "        \"\"\"Merge existing and new data\"\"\"",
  "        # INEFFICIENT: Deep copy operations",
  "        merged = existing.copy()",
  "        ",
  "        for key, value in new_data.items():",
  "            if key in merged:",
  "                if isinstance(value, list):",
  "                    # INEFFICIENT: List concatenation",
  "                    merged[key] = merged[key] + value",
  "                elif isinstance(value, dict):",
  "                    # RECURSIVE: Potential stack overflow",
  "                    merged[key] = self.merge_data(merged[key], value)",
  "                else:",
  "                    merged[key] = value",
  "            else:",
  "                merged[key] = value",
  "        ",
  "        return merged",
  "",
  "    def send_notification(self, message: str) -> None:",
  "        \"\"\"Send SNS notification\"\"\"",
  "        try:",
  "            # COST ISSUE: Individual SNS messages",
  "            sns_client.publish(",
  "                TopicArn=TOPIC_ARN,",
  "                Message=message,",
  "                Subject='Data Processing Update'",
  "            )",
  "        except Exception as e:",
  "            logging.error(f'SNS notification failed: {e}')",
  "",
  "    def cleanup_old_data(self) -> None:",
  "        \"\"\"Clean up old data from DynamoDB\"\"\"",
  "        try:",
  "            table = self.dynamodb.Table(TABLE_NAME)",
  "            ",
  "            # INEFFICIENT: Scan entire table",
  "            response = table.scan()",
  "            items = response['Items']",
  "            ",
  "            # INEFFICIENT: Check each item individually",
  "            for item in items:",
  "                timestamp = datetime.fromisoformat(item['timestamp'])",
  "                if datetime.now() - timestamp > timedelta(days=7):",
  "                    # INEFFICIENT: Individual deletes",
  "                    table.delete_item(Key={'id': item['id']})",
  "                    ",
  "        except Exception as e:",
  "            logging.error(f'Cleanup error: {e}')",
  "",
  "class EC2Manager:",
  "    def __init__(self):",
  "        self.ec2 = boto3.client('ec2')",
  "        self.cloudwatch = boto3.client('cloudwatch')",
  "",
  "    def get_underutilized_instances(self) -> List[Dict]:",
  "        \"\"\"Find underutilized EC2 instances\"\"\"",
  "        try:",
  "            # INEFFICIENT: Describe all instances",
  "            response = self.ec2.describe_instances()",
  "            underutilized = []",
  "            ",
  "            for reservation in response['Reservations']:",
  "                for instance in reservation['Instances']:",
  "                    if instance['State']['Name'] == 'running':",
  "                        # INEFFICIENT: Individual CloudWatch calls",
  "                        cpu_util = self.get_cpu_utilization(instance['InstanceId'])",
  "                        ",
  "                        if cpu_util < 10:  # Less than 10% CPU",
  "                            underutilized.append({",
  "                                'instance_id': instance['InstanceId'],",
  "                                'instance_type': instance['InstanceType'],",
  "                                'cpu_utilization': cpu_util,",
  "                                'launch_time': instance['LaunchTime']",
  "                            })",
  "            ",
  "            return underutilized",
  "            ",
  "        except Exception as e:",
  "            logging.error(f'Error getting underutilized instances: {e}')",
  "            return []",
  "",
  "    def get_cpu_utilization(self, instance_id: str) -> float:",
  "        \"\"\"Get average CPU utilization for instance\"\"\"",
  "        try:",
  "            # INEFFICIENT: Individual metric requests",
  "            response = self.cloudwatch.get_metric_statistics(",
  "                Namespace='AWS/EC2',",
  "                MetricName='CPUUtilization',",
  "                Dimensions=[",
  "                    {'Name': 'InstanceId', 'Value': instance_id}",
  "                ],",
  "                StartTime=datetime.now() - timedelta(days=7),",
  "                EndTime=datetime.now(),",
  "                Period=3600,  # 1 hour periods",
  "                Statistics=['Average']",
  "            )",
  "            ",
  "            if response['Datapoints']:",
  "                # INEFFICIENT: Simple average calculation",
  "                avg_cpu = sum(dp['Average'] for dp in response['Datapoints'])",
  "                return avg_cpu / len(response['Datapoints'])",
  "            else:",
  "                return 0.0",
  "                ",
  "        except Exception as e:",
  "            logging.error(f'Error getting CPU metrics for {instance_id}: {e}')",
  "            return 0.0",
  "",
  "# Global instances (ANTI-PATTERN)",
  "data_processor = LegacyDataProcessor()",
  "ec2_manager = EC2Manager()",
  "",
  "def lambda_handler(event, context):",
  "    \"\"\"Main Lambda function handler\"\"\"",
  "    try:",
  "        # NO INPUT VALIDATION",
  "        operation = event.get('operation')",
  "        ",
  "        if operation == 'process_data':",
  "            # INEFFICIENT: Synchronous processing",
  "            file_keys = event.get('file_keys', [])",
  "            results = data_processor.process_large_dataset(file_keys)",
  "            ",
  "            # MEMORY ISSUE: Returning large datasets",
  "            return {",
  "                'statusCode': 200,",
  "                'body': json.dumps(results, default=str)",
  "            }",
  "        else:",
  "            # POOR ERROR HANDLING",
  "            return {",
  "                'statusCode': 400,",
  "                'body': json.dumps({'error': 'Invalid operation'})",
  "            }",
  "            ",
  "    except Exception as e:",
  "        # POOR ERROR HANDLING: Generic exception",
  "        logging.error(f'Lambda execution error: {e}')",
  "        return {",
  "            'statusCode': 500,",
  "            'body': json.dumps({'error': 'Internal server error'})",
  "        }",
  "",
  "# End of 300-line AWS Python code with optimization opportunities"
];

const optimizationSuggestions = [
  {
    agent: "Performance Agent",
    icon: Zap,
    color: "text-blue-500",
    suggestions: [
      "Replace synchronous processing with async/await pattern",
      "Implement connection pooling for database operations", 
      "Use batch operations instead of individual S3 calls",
      "Add memory cleanup and garbage collection hints"
    ]
  },
  {
    agent: "Database Agent", 
    icon: Database,
    color: "text-green-500",
    suggestions: [
      "Replace N+1 writes with DynamoDB batch_write_item",
      "Implement read replicas for heavy read workloads",
      "Add database connection caching and reuse",
      "Use DynamoDB auto-scaling for variable workloads"
    ]
  },
  {
    agent: "AWS Cost Agent",
    icon: Cloud, 
    color: "text-orange-500",
    suggestions: [
      "Batch Lambda invocations to reduce cold starts",
      "Use S3 Transfer Acceleration for large files",
      "Implement Lambda provisioned concurrency for steady workloads",
      "Switch to S3 Intelligent Tiering for automatic cost optimization"
    ]
  },
  {
    agent: "Security Agent",
    icon: AlertTriangle,
    color: "text-red-500", 
    suggestions: [
      "Replace eval() with safe JSON parsing",
      "Add input validation and sanitization",
      "Implement IAM least privilege policies",
      "Add encryption at rest and in transit"
    ]
  }
];

export const CodeAnalysisModal = ({ isOpen, onClose }: CodeAnalysisModalProps) => {
  const [currentAgent, setCurrentAgent] = useState(0);
  const [currentLine, setCurrentLine] = useState(0);
  const [scrollPosition, setScrollPosition] = useState(0);
  const [isAnalyzing, setIsAnalyzing] = useState(true);
  const [analysisComplete, setAnalysisComplete] = useState(false);
  const [issuesFound, setIssuesFound] = useState<string[]>([]);

  useEffect(() => {
    if (isOpen) {
      setCurrentAgent(0);
      setCurrentLine(0);
      setScrollPosition(0);
      setIsAnalyzing(true);
      setAnalysisComplete(false);
      setIssuesFound([]);
    }
  }, [isOpen]);

  useEffect(() => {
    if (!isAnalyzing || !isOpen) return;

    const interval = setInterval(() => {
      setCurrentLine(prev => {
        const newLine = prev + 1;
        
        // Update scroll position to follow the current line
        setScrollPosition(newLine * 20); // 20px per line
        
        if (newLine >= pythonCodeLines.length) {
          if (currentAgent < agents.length - 1) {
            setCurrentAgent(c => c + 1);
            setScrollPosition(0);
            return 0;
          } else {
            setIsAnalyzing(false);
            setTimeout(() => setAnalysisComplete(true), 1000);
            return prev;
          }
        }
        return newLine;
      });

      // Randomly add issues found
      if (Math.random() > 0.85) {
        const issueTypes = [
          "Performance bottleneck detected",
          "Memory leak identified", 
          "Security vulnerability found",
          "Cost optimization opportunity",
          "Database inefficiency detected",
          "AWS service misconfiguration"
        ];
        const randomIssue = issueTypes[Math.floor(Math.random() * issueTypes.length)];
        setIssuesFound(prev => [...prev, randomIssue]);
      }
    }, 40); // Adjusted for 300 lines

    return () => clearInterval(interval);
  }, [isAnalyzing, currentAgent, isOpen]);

  const progress = ((currentAgent * pythonCodeLines.length + currentLine) / (agents.length * pythonCodeLines.length)) * 100;

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-6xl h-[80vh] flex flex-col">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Brain className="h-5 w-5 text-primary" />
            AI Code Optimization Analysis
          </DialogTitle>
        </DialogHeader>

        <div className="flex-1 grid grid-cols-1 lg:grid-cols-2 gap-4">
          {/* Left Panel - Code Analysis */}
          <div className="space-y-4">
            <Card>
              <CardContent className="p-4">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="font-semibold">Code Analysis Progress</h3>
                  <Badge variant="outline">
                    {isAnalyzing ? "Analyzing..." : analysisComplete ? "Complete" : "Initializing"}
                  </Badge>
                </div>
                
                <Progress value={progress} className="mb-2" />
                <p className="text-sm text-muted-foreground">
                  {Math.round(progress)}% - Processing {pythonCodeLines.length} lines with {agents.length} AI agents
                </p>
              </CardContent>
            </Card>

            {/* Active Agents */}
            <Card>
              <CardContent className="p-4">
                <h3 className="font-semibold mb-3">Active Agents</h3>
                <div className="grid grid-cols-2 gap-2">
                  {agents.map((agent, index) => {
                    const IconComponent = agent.icon;
                    const isActive = index === currentAgent && isAnalyzing;
                    const isComplete = index < currentAgent || (!isAnalyzing && !analysisComplete);
                    
                    return (
                      <div
                        key={agent.name}
                        className={`flex items-center gap-2 p-2 rounded-lg border transition-all ${
                          isActive ? 'bg-primary/10 border-primary animate-pulse' : 
                          isComplete ? 'bg-green-500/10 border-green-500' : 'bg-muted'
                        }`}
                      >
                        <div className={`p-1 rounded ${agent.bg}`}>
                          <IconComponent className={`h-4 w-4 ${agent.color}`} />
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-medium truncate">{agent.name}</p>
                        </div>
                        {isComplete && <CheckCircle className="h-4 w-4 text-green-500" />}
                      </div>
                    );
                  })}
                </div>
              </CardContent>
            </Card>

            {/* Issues Found */}
            <Card>
              <CardContent className="p-4">
                <h3 className="font-semibold mb-3">Issues Detected ({issuesFound.length})</h3>
                <ScrollArea className="h-32">
                  <div className="space-y-1">
                    {issuesFound.map((issue, index) => (
                      <div key={index} className="flex items-center gap-2 text-sm">
                        <AlertTriangle className="h-3 w-3 text-orange-500" />
                        <span>{issue}</span>
                      </div>
                    ))}
                    {issuesFound.length === 0 && (
                      <p className="text-sm text-muted-foreground">Scanning for issues...</p>
                    )}
                  </div>
                </ScrollArea>
              </CardContent>
            </Card>
          </div>

          {/* Right Panel - Code Preview & Suggestions */}
          <div className="space-y-4">
            {/* Code Preview */}
            <Card>
              <CardContent className="p-4">
                <h3 className="font-semibold mb-3 flex items-center gap-2">
                  <Code className="h-4 w-4" />
                  Python Code Analysis
                </h3>
                <div className="relative h-64 bg-slate-900 rounded overflow-hidden">
                  <ScrollArea className="h-full">
                    <div 
                      className="font-mono text-sm transition-transform duration-75 ease-linear"
                      style={{ 
                        transform: `translateY(-${scrollPosition}px)`,
                        minHeight: `${pythonCodeLines.length * 20}px`
                      }}
                    >
                      {pythonCodeLines.map((line, index) => (
                        <div
                          key={index}
                          className={`py-0.5 px-2 h-5 flex items-center transition-all duration-200 ${
                            isAnalyzing && index === currentLine && currentAgent < agents.length
                              ? 'bg-blue-500/30 border-l-4 border-blue-400 shadow-lg'
                              : index < currentLine && currentAgent < agents.length
                              ? 'text-green-400 bg-green-500/10'
                              : 'text-gray-300'
                          }`}
                        >
                          <span className="text-gray-500 mr-3 select-none w-6 text-right">
                            {(index + 1).toString().padStart(2, '0')}
                          </span>
                          <span className="flex-1">{line}</span>
                          {isAnalyzing && index === currentLine && (
                            <div className="ml-2 flex items-center">
                              <div className="w-2 h-2 bg-blue-400 rounded-full animate-pulse"></div>
                              <span className="ml-1 text-xs text-blue-400">Analyzing</span>
                            </div>
                          )}
                        </div>
                      ))}
                    </div>
                  </ScrollArea>
                  {/* Scanning line overlay */}
                  {isAnalyzing && (
                    <div 
                      className="absolute left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-blue-400 to-transparent opacity-80 transition-all duration-75 ease-linear"
                      style={{ 
                        top: `${(currentLine * 20) - scrollPosition + 10}px`
                      }}
                    ></div>
                  )}
                </div>
              </CardContent>
            </Card>

            {/* Optimization Suggestions */}
            {analysisComplete && (
              <Card>
                <CardContent className="p-4">
                  <h3 className="font-semibold mb-3">AWS Optimization Recommendations</h3>
                  <ScrollArea className="h-64">
                    <div className="space-y-3">
                      {optimizationSuggestions.map((suggestion, index) => {
                        const IconComponent = suggestion.icon;
                        return (
                          <div key={index} className="border rounded-lg p-3">
                            <div className="flex items-center gap-2 mb-2">
                              <IconComponent className={`h-4 w-4 ${suggestion.color}`} />
                              <span className="font-medium">{suggestion.agent}</span>
                            </div>
                            <ul className="space-y-1">
                              {suggestion.suggestions.map((item, itemIndex) => (
                                <li key={itemIndex} className="text-sm text-muted-foreground flex items-start gap-2">
                                  <span className="text-primary">•</span>
                                  <span>{item}</span>
                                </li>
                              ))}
                            </ul>
                          </div>
                        );
                      })}
                    </div>
                  </ScrollArea>
                </CardContent>
              </Card>
            )}
          </div>
        </div>

        <div className="flex justify-end gap-2 pt-4 border-t">
          {analysisComplete && (
            <Button variant="outline">
              <FileText className="h-4 w-4 mr-2" />
              Export Report
            </Button>
          )}
          <Button onClick={onClose}>
            {analysisComplete ? "Close" : "Cancel"}
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
};
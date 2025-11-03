-- Create tables for Graph-Driven FinOps Reasoning System

-- Table for collecting signals (raw data points)
CREATE TABLE finops_signals (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  resource_id TEXT NOT NULL,
  resource_type TEXT NOT NULL, -- e.g., 'compute', 'database', 'storage'
  signal_type TEXT NOT NULL, -- e.g., 'cpu_utilization', 'memory_usage', 'network_io'
  value NUMERIC NOT NULL,
  unit TEXT NOT NULL, -- e.g., 'percentage', 'bytes', 'requests_per_second'
  timestamp TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  metadata JSONB DEFAULT '{}',
  created_at TIMESTAMP WITH TIME ZONE DEFAULT now()
);

-- Table for probabilistic states derived from signals
CREATE TABLE finops_states (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  resource_id TEXT NOT NULL,
  state_type TEXT NOT NULL, -- e.g., 'idle', 'oversized', 'underutilized', 'off_hours_candidate'
  confidence NUMERIC NOT NULL CHECK (confidence >= 0 AND confidence <= 1),
  evidence JSONB NOT NULL DEFAULT '[]', -- Array of signal IDs that support this state
  valid_from TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  valid_until TIMESTAMP WITH TIME ZONE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT now()
);

-- Table for archetypal patterns identified across resources
CREATE TABLE finops_patterns (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  pattern_name TEXT NOT NULL,
  pattern_type TEXT NOT NULL, -- e.g., 'cluster_idle', 'oversized_family', 'temporal_waste'
  affected_resources TEXT[] NOT NULL,
  confidence NUMERIC NOT NULL CHECK (confidence >= 0 AND confidence <= 1),
  potential_savings NUMERIC NOT NULL,
  pattern_metadata JSONB DEFAULT '{}',
  identified_at TIMESTAMP WITH TIME ZONE DEFAULT now(),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT now()
);

-- Table for optimization opportunities
CREATE TABLE finops_opportunities (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  pattern_id UUID REFERENCES finops_patterns(id),
  opportunity_type TEXT NOT NULL, -- e.g., 'terminate', 'rightsize', 'schedule', 'consolidate'
  target_resources TEXT[] NOT NULL,
  estimated_savings NUMERIC NOT NULL,
  implementation_cost NUMERIC DEFAULT 0,
  risk_level TEXT NOT NULL CHECK (risk_level IN ('low', 'medium', 'high')),
  execution_time_days INTEGER DEFAULT 1,
  prerequisites TEXT[] DEFAULT '{}',
  conflicts_with UUID[], -- Array of opportunity IDs that conflict
  governance_approval_required BOOLEAN DEFAULT false,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT now()
);

-- Table for portfolio optimization results
CREATE TABLE finops_portfolio_optimizations (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  optimization_run_id TEXT NOT NULL,
  selected_opportunities UUID[] NOT NULL,
  total_estimated_savings NUMERIC NOT NULL,
  total_implementation_cost NUMERIC NOT NULL,
  net_present_value NUMERIC NOT NULL,
  risk_score NUMERIC NOT NULL,
  execution_sequence JSONB NOT NULL, -- Ordered list of opportunity executions
  governance_constraints JSONB DEFAULT '{}',
  optimization_timestamp TIMESTAMP WITH TIME ZONE DEFAULT now(),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT now()
);

-- Table for tracking execution results and learning
CREATE TABLE finops_execution_results (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  opportunity_id UUID REFERENCES finops_opportunities(id),
  portfolio_optimization_id UUID REFERENCES finops_portfolio_optimizations(id),
  executed_at TIMESTAMP WITH TIME ZONE DEFAULT now(),
  actual_savings NUMERIC,
  actual_cost NUMERIC,
  success_status TEXT NOT NULL CHECK (success_status IN ('successful', 'partial', 'failed', 'rolled_back')),
  performance_impact JSONB DEFAULT '{}',
  lessons_learned TEXT,
  rollback_reason TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT now()
);

-- Enable RLS on all tables
ALTER TABLE finops_signals ENABLE ROW LEVEL SECURITY;
ALTER TABLE finops_states ENABLE ROW LEVEL SECURITY;
ALTER TABLE finops_patterns ENABLE ROW LEVEL SECURITY;
ALTER TABLE finops_opportunities ENABLE ROW LEVEL SECURITY;
ALTER TABLE finops_portfolio_optimizations ENABLE ROW LEVEL SECURITY;
ALTER TABLE finops_execution_results ENABLE ROW LEVEL SECURITY;

-- Create RLS policies for authenticated users
CREATE POLICY "Authenticated users can view finops_signals" ON finops_signals FOR SELECT USING (auth.uid() IS NOT NULL);
CREATE POLICY "Authenticated users can insert finops_signals" ON finops_signals FOR INSERT WITH CHECK (auth.uid() IS NOT NULL);
CREATE POLICY "Authenticated users can update finops_signals" ON finops_signals FOR UPDATE USING (auth.uid() IS NOT NULL);
CREATE POLICY "Authenticated users can delete finops_signals" ON finops_signals FOR DELETE USING (auth.uid() IS NOT NULL);

CREATE POLICY "Authenticated users can view finops_states" ON finops_states FOR SELECT USING (auth.uid() IS NOT NULL);
CREATE POLICY "Authenticated users can insert finops_states" ON finops_states FOR INSERT WITH CHECK (auth.uid() IS NOT NULL);
CREATE POLICY "Authenticated users can update finops_states" ON finops_states FOR UPDATE USING (auth.uid() IS NOT NULL);
CREATE POLICY "Authenticated users can delete finops_states" ON finops_states FOR DELETE USING (auth.uid() IS NOT NULL);

CREATE POLICY "Authenticated users can view finops_patterns" ON finops_patterns FOR SELECT USING (auth.uid() IS NOT NULL);
CREATE POLICY "Authenticated users can insert finops_patterns" ON finops_patterns FOR INSERT WITH CHECK (auth.uid() IS NOT NULL);
CREATE POLICY "Authenticated users can update finops_patterns" ON finops_patterns FOR UPDATE USING (auth.uid() IS NOT NULL);
CREATE POLICY "Authenticated users can delete finops_patterns" ON finops_patterns FOR DELETE USING (auth.uid() IS NOT NULL);

CREATE POLICY "Authenticated users can view finops_opportunities" ON finops_opportunities FOR SELECT USING (auth.uid() IS NOT NULL);
CREATE POLICY "Authenticated users can insert finops_opportunities" ON finops_opportunities FOR INSERT WITH CHECK (auth.uid() IS NOT NULL);
CREATE POLICY "Authenticated users can update finops_opportunities" ON finops_opportunities FOR UPDATE USING (auth.uid() IS NOT NULL);
CREATE POLICY "Authenticated users can delete finops_opportunities" ON finops_opportunities FOR DELETE USING (auth.uid() IS NOT NULL);

CREATE POLICY "Authenticated users can view finops_portfolio_optimizations" ON finops_portfolio_optimizations FOR SELECT USING (auth.uid() IS NOT NULL);
CREATE POLICY "Authenticated users can insert finops_portfolio_optimizations" ON finops_portfolio_optimizations FOR INSERT WITH CHECK (auth.uid() IS NOT NULL);
CREATE POLICY "Authenticated users can update finops_portfolio_optimizations" ON finops_portfolio_optimizations FOR UPDATE USING (auth.uid() IS NOT NULL);
CREATE POLICY "Authenticated users can delete finops_portfolio_optimizations" ON finops_portfolio_optimizations FOR DELETE USING (auth.uid() IS NOT NULL);

CREATE POLICY "Authenticated users can view finops_execution_results" ON finops_execution_results FOR SELECT USING (auth.uid() IS NOT NULL);
CREATE POLICY "Authenticated users can insert finops_execution_results" ON finops_execution_results FOR INSERT WITH CHECK (auth.uid() IS NOT NULL);
CREATE POLICY "Authenticated users can update finops_execution_results" ON finops_execution_results FOR UPDATE USING (auth.uid() IS NOT NULL);
CREATE POLICY "Authenticated users can delete finops_execution_results" ON finops_execution_results FOR DELETE USING (auth.uid() IS NOT NULL);

-- Create indexes for better performance
CREATE INDEX idx_finops_signals_resource_id ON finops_signals(resource_id);
CREATE INDEX idx_finops_signals_timestamp ON finops_signals(timestamp);
CREATE INDEX idx_finops_states_resource_id ON finops_states(resource_id);
CREATE INDEX idx_finops_patterns_pattern_type ON finops_patterns(pattern_type);
CREATE INDEX idx_finops_opportunities_pattern_id ON finops_opportunities(pattern_id);

-- Create function to update timestamps
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Create triggers for automatic timestamp updates
CREATE TRIGGER update_finops_states_updated_at
  BEFORE UPDATE ON finops_states
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_finops_opportunities_updated_at
  BEFORE UPDATE ON finops_opportunities
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();
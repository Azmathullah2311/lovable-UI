export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  // Allows to automatically instantiate createClient with right options
  // instead of createClient<Database, { PostgrestVersion: 'XX' }>(URL, KEY)
  __InternalSupabase: {
    PostgrestVersion: "13.0.4"
  }
  public: {
    Tables: {
      audit_entries: {
        Row: {
          case_id: string
          completed_at: string | null
          created_at: string | null
          customer: string
          duration: number | null
          errors: number | null
          id: string
          retries: number | null
          started_at: string | null
          status: string
          steps_completed: number | null
          summary: string | null
          total_steps: number | null
        }
        Insert: {
          case_id: string
          completed_at?: string | null
          created_at?: string | null
          customer: string
          duration?: number | null
          errors?: number | null
          id: string
          retries?: number | null
          started_at?: string | null
          status: string
          steps_completed?: number | null
          summary?: string | null
          total_steps?: number | null
        }
        Update: {
          case_id?: string
          completed_at?: string | null
          created_at?: string | null
          customer?: string
          duration?: number | null
          errors?: number | null
          id?: string
          retries?: number | null
          started_at?: string | null
          status?: string
          steps_completed?: number | null
          summary?: string | null
          total_steps?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "audit_entries_case_id_fkey"
            columns: ["case_id"]
            isOneToOne: false
            referencedRelation: "cases"
            referencedColumns: ["id"]
          },
        ]
      }
      batch_run_results: {
        Row: {
          batch_run_id: string
          case_id: string
          completed_at: string | null
          created_at: string | null
          duration: number | null
          error_message: string | null
          human_actions: number | null
          id: string
          result_summary: Json | null
          started_at: string | null
          status: string | null
          steps_completed: number | null
          total_steps: number | null
          updated_at: string | null
        }
        Insert: {
          batch_run_id: string
          case_id: string
          completed_at?: string | null
          created_at?: string | null
          duration?: number | null
          error_message?: string | null
          human_actions?: number | null
          id: string
          result_summary?: Json | null
          started_at?: string | null
          status?: string | null
          steps_completed?: number | null
          total_steps?: number | null
          updated_at?: string | null
        }
        Update: {
          batch_run_id?: string
          case_id?: string
          completed_at?: string | null
          created_at?: string | null
          duration?: number | null
          error_message?: string | null
          human_actions?: number | null
          id?: string
          result_summary?: Json | null
          started_at?: string | null
          status?: string | null
          steps_completed?: number | null
          total_steps?: number | null
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "batch_run_results_batch_run_id_fkey"
            columns: ["batch_run_id"]
            isOneToOne: false
            referencedRelation: "batch_runs"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "batch_run_results_case_id_fkey"
            columns: ["case_id"]
            isOneToOne: false
            referencedRelation: "cases"
            referencedColumns: ["id"]
          },
        ]
      }
      batch_runs: {
        Row: {
          case_ids: string[]
          completed_at: string | null
          completed_cases: number | null
          created_at: string | null
          created_by: string | null
          failed_cases: number | null
          id: string
          name: string
          progress: number | null
          started_at: string | null
          status: string | null
          total_cases: number
          updated_at: string | null
        }
        Insert: {
          case_ids: string[]
          completed_at?: string | null
          completed_cases?: number | null
          created_at?: string | null
          created_by?: string | null
          failed_cases?: number | null
          id: string
          name: string
          progress?: number | null
          started_at?: string | null
          status?: string | null
          total_cases: number
          updated_at?: string | null
        }
        Update: {
          case_ids?: string[]
          completed_at?: string | null
          completed_cases?: number | null
          created_at?: string | null
          created_by?: string | null
          failed_cases?: number | null
          id?: string
          name?: string
          progress?: number | null
          started_at?: string | null
          status?: string | null
          total_cases?: number
          updated_at?: string | null
        }
        Relationships: []
      }
      cases: {
        Row: {
          aging: string
          case_context: Json | null
          country: string
          created_at: string | null
          current_step: string | null
          customer: string
          exception_type: string
          id: string
          language: string
          payment_amount: number
          prevention_enabled: boolean | null
          receipt_number: string
          region: string
          requires_human: boolean | null
          risk_level: string
          run_status: string | null
          sla_status: string
          updated_at: string | null
        }
        Insert: {
          aging: string
          case_context?: Json | null
          country: string
          created_at?: string | null
          current_step?: string | null
          customer: string
          exception_type: string
          id: string
          language: string
          payment_amount: number
          prevention_enabled?: boolean | null
          receipt_number: string
          region: string
          requires_human?: boolean | null
          risk_level: string
          run_status?: string | null
          sla_status: string
          updated_at?: string | null
        }
        Update: {
          aging?: string
          case_context?: Json | null
          country?: string
          created_at?: string | null
          current_step?: string | null
          customer?: string
          exception_type?: string
          id?: string
          language?: string
          payment_amount?: number
          prevention_enabled?: boolean | null
          receipt_number?: string
          region?: string
          requires_human?: boolean | null
          risk_level?: string
          run_status?: string | null
          sla_status?: string
          updated_at?: string | null
        }
        Relationships: []
      }
      finops_applications: {
        Row: {
          business_unit_id: string | null
          created_at: string | null
          criticality: string
          description: string | null
          environment: string
          id: string
          name: string
        }
        Insert: {
          business_unit_id?: string | null
          created_at?: string | null
          criticality: string
          description?: string | null
          environment: string
          id?: string
          name: string
        }
        Update: {
          business_unit_id?: string | null
          created_at?: string | null
          criticality?: string
          description?: string | null
          environment?: string
          id?: string
          name?: string
        }
        Relationships: [
          {
            foreignKeyName: "finops_applications_business_unit_id_fkey"
            columns: ["business_unit_id"]
            isOneToOne: false
            referencedRelation: "finops_business_units"
            referencedColumns: ["id"]
          },
        ]
      }
      finops_business_units: {
        Row: {
          budget: number | null
          created_at: string | null
          description: string | null
          id: string
          name: string
          owner: string | null
        }
        Insert: {
          budget?: number | null
          created_at?: string | null
          description?: string | null
          id?: string
          name: string
          owner?: string | null
        }
        Update: {
          budget?: number | null
          created_at?: string | null
          description?: string | null
          id?: string
          name?: string
          owner?: string | null
        }
        Relationships: []
      }
      finops_execution_results: {
        Row: {
          actual_cost: number | null
          actual_savings: number | null
          created_at: string | null
          executed_at: string | null
          id: string
          lessons_learned: string | null
          opportunity_id: string | null
          performance_impact: Json | null
          portfolio_optimization_id: string | null
          rollback_reason: string | null
          success_status: string
        }
        Insert: {
          actual_cost?: number | null
          actual_savings?: number | null
          created_at?: string | null
          executed_at?: string | null
          id?: string
          lessons_learned?: string | null
          opportunity_id?: string | null
          performance_impact?: Json | null
          portfolio_optimization_id?: string | null
          rollback_reason?: string | null
          success_status: string
        }
        Update: {
          actual_cost?: number | null
          actual_savings?: number | null
          created_at?: string | null
          executed_at?: string | null
          id?: string
          lessons_learned?: string | null
          opportunity_id?: string | null
          performance_impact?: Json | null
          portfolio_optimization_id?: string | null
          rollback_reason?: string | null
          success_status?: string
        }
        Relationships: [
          {
            foreignKeyName: "finops_execution_results_opportunity_id_fkey"
            columns: ["opportunity_id"]
            isOneToOne: false
            referencedRelation: "finops_opportunities"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "finops_execution_results_portfolio_optimization_id_fkey"
            columns: ["portfolio_optimization_id"]
            isOneToOne: false
            referencedRelation: "finops_portfolio_optimizations"
            referencedColumns: ["id"]
          },
        ]
      }
      finops_opportunities: {
        Row: {
          conflicts_with: string[] | null
          created_at: string | null
          estimated_savings: number
          execution_time_days: number | null
          governance_approval_required: boolean | null
          id: string
          implementation_cost: number | null
          opportunity_type: string
          pattern_id: string | null
          prerequisites: string[] | null
          risk_level: string
          target_resources: string[]
          updated_at: string | null
        }
        Insert: {
          conflicts_with?: string[] | null
          created_at?: string | null
          estimated_savings: number
          execution_time_days?: number | null
          governance_approval_required?: boolean | null
          id?: string
          implementation_cost?: number | null
          opportunity_type: string
          pattern_id?: string | null
          prerequisites?: string[] | null
          risk_level: string
          target_resources: string[]
          updated_at?: string | null
        }
        Update: {
          conflicts_with?: string[] | null
          created_at?: string | null
          estimated_savings?: number
          execution_time_days?: number | null
          governance_approval_required?: boolean | null
          id?: string
          implementation_cost?: number | null
          opportunity_type?: string
          pattern_id?: string | null
          prerequisites?: string[] | null
          risk_level?: string
          target_resources?: string[]
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "finops_opportunities_pattern_id_fkey"
            columns: ["pattern_id"]
            isOneToOne: false
            referencedRelation: "finops_patterns"
            referencedColumns: ["id"]
          },
        ]
      }
      finops_patterns: {
        Row: {
          affected_resources: string[]
          confidence: number
          created_at: string | null
          id: string
          identified_at: string | null
          pattern_metadata: Json | null
          pattern_name: string
          pattern_type: string
          potential_savings: number
        }
        Insert: {
          affected_resources: string[]
          confidence: number
          created_at?: string | null
          id?: string
          identified_at?: string | null
          pattern_metadata?: Json | null
          pattern_name: string
          pattern_type: string
          potential_savings: number
        }
        Update: {
          affected_resources?: string[]
          confidence?: number
          created_at?: string | null
          id?: string
          identified_at?: string | null
          pattern_metadata?: Json | null
          pattern_name?: string
          pattern_type?: string
          potential_savings?: number
        }
        Relationships: []
      }
      finops_portfolio_optimizations: {
        Row: {
          created_at: string | null
          execution_sequence: Json
          governance_constraints: Json | null
          id: string
          net_present_value: number
          optimization_run_id: string
          optimization_timestamp: string | null
          risk_score: number
          selected_opportunities: string[]
          total_estimated_savings: number
          total_implementation_cost: number
        }
        Insert: {
          created_at?: string | null
          execution_sequence: Json
          governance_constraints?: Json | null
          id?: string
          net_present_value: number
          optimization_run_id: string
          optimization_timestamp?: string | null
          risk_score: number
          selected_opportunities: string[]
          total_estimated_savings: number
          total_implementation_cost: number
        }
        Update: {
          created_at?: string | null
          execution_sequence?: Json
          governance_constraints?: Json | null
          id?: string
          net_present_value?: number
          optimization_run_id?: string
          optimization_timestamp?: string | null
          risk_score?: number
          selected_opportunities?: string[]
          total_estimated_savings?: number
          total_implementation_cost?: number
        }
        Relationships: []
      }
      finops_services: {
        Row: {
          application_id: string | null
          created_at: string | null
          id: string
          monthly_cost: number | null
          name: string
          provider: string
          region: string | null
          service_type: string
        }
        Insert: {
          application_id?: string | null
          created_at?: string | null
          id?: string
          monthly_cost?: number | null
          name: string
          provider: string
          region?: string | null
          service_type: string
        }
        Update: {
          application_id?: string | null
          created_at?: string | null
          id?: string
          monthly_cost?: number | null
          name?: string
          provider?: string
          region?: string | null
          service_type?: string
        }
        Relationships: [
          {
            foreignKeyName: "finops_services_application_id_fkey"
            columns: ["application_id"]
            isOneToOne: false
            referencedRelation: "finops_applications"
            referencedColumns: ["id"]
          },
        ]
      }
      finops_signals: {
        Row: {
          created_at: string | null
          id: string
          metadata: Json | null
          resource_id: string
          resource_type: string
          service_id: string | null
          signal_type: string
          timestamp: string
          unit: string
          value: number
        }
        Insert: {
          created_at?: string | null
          id?: string
          metadata?: Json | null
          resource_id: string
          resource_type: string
          service_id?: string | null
          signal_type: string
          timestamp?: string
          unit: string
          value: number
        }
        Update: {
          created_at?: string | null
          id?: string
          metadata?: Json | null
          resource_id?: string
          resource_type?: string
          service_id?: string | null
          signal_type?: string
          timestamp?: string
          unit?: string
          value?: number
        }
        Relationships: [
          {
            foreignKeyName: "finops_signals_service_id_fkey"
            columns: ["service_id"]
            isOneToOne: false
            referencedRelation: "finops_services"
            referencedColumns: ["id"]
          },
        ]
      }
      finops_states: {
        Row: {
          confidence: number
          created_at: string | null
          evidence: Json
          id: string
          resource_id: string
          service_id: string | null
          state_type: string
          updated_at: string | null
          valid_from: string
          valid_until: string | null
        }
        Insert: {
          confidence: number
          created_at?: string | null
          evidence?: Json
          id?: string
          resource_id: string
          service_id?: string | null
          state_type: string
          updated_at?: string | null
          valid_from?: string
          valid_until?: string | null
        }
        Update: {
          confidence?: number
          created_at?: string | null
          evidence?: Json
          id?: string
          resource_id?: string
          service_id?: string | null
          state_type?: string
          updated_at?: string | null
          valid_from?: string
          valid_until?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "finops_states_service_id_fkey"
            columns: ["service_id"]
            isOneToOne: false
            referencedRelation: "finops_services"
            referencedColumns: ["id"]
          },
        ]
      }
      trace_entries: {
        Row: {
          agent: string
          artifacts: Json | null
          case_id: string
          created_at: string | null
          duration_ms: number | null
          ended_at: string | null
          error_message: string | null
          handoff_to: string | null
          id: string
          input_data: Json | null
          output_data: Json | null
          retry_count: number | null
          started_at: string | null
          status: string
          step_id: string
          sub_steps: Json | null
        }
        Insert: {
          agent: string
          artifacts?: Json | null
          case_id: string
          created_at?: string | null
          duration_ms?: number | null
          ended_at?: string | null
          error_message?: string | null
          handoff_to?: string | null
          id: string
          input_data?: Json | null
          output_data?: Json | null
          retry_count?: number | null
          started_at?: string | null
          status: string
          step_id: string
          sub_steps?: Json | null
        }
        Update: {
          agent?: string
          artifacts?: Json | null
          case_id?: string
          created_at?: string | null
          duration_ms?: number | null
          ended_at?: string | null
          error_message?: string | null
          handoff_to?: string | null
          id?: string
          input_data?: Json | null
          output_data?: Json | null
          retry_count?: number | null
          started_at?: string | null
          status?: string
          step_id?: string
          sub_steps?: Json | null
        }
        Relationships: [
          {
            foreignKeyName: "trace_entries_case_id_fkey"
            columns: ["case_id"]
            isOneToOne: false
            referencedRelation: "cases"
            referencedColumns: ["id"]
          },
        ]
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      [_ in never]: never
    }
    Enums: {
      [_ in never]: never
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}

type DatabaseWithoutInternals = Omit<Database, "__InternalSupabase">

type DefaultSchema = DatabaseWithoutInternals[Extract<keyof Database, "public">]

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
      DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])[TableName] extends {
      Row: infer R
    }
    ? R
    : never
  : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema["Tables"] &
        DefaultSchema["Views"])
    ? (DefaultSchema["Tables"] &
        DefaultSchema["Views"])[DefaultSchemaTableNameOrOptions] extends {
        Row: infer R
      }
      ? R
      : never
    : never

export type TablesInsert<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Insert: infer I
    }
    ? I
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Insert: infer I
      }
      ? I
      : never
    : never

export type TablesUpdate<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Update: infer U
    }
    ? U
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Update: infer U
      }
      ? U
      : never
    : never

export type Enums<
  DefaultSchemaEnumNameOrOptions extends
    | keyof DefaultSchema["Enums"]
    | { schema: keyof DatabaseWithoutInternals },
  EnumName extends DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never = never,
> = DefaultSchemaEnumNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema["Enums"]
    ? DefaultSchema["Enums"][DefaultSchemaEnumNameOrOptions]
    : never

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    | keyof DefaultSchema["CompositeTypes"]
    | { schema: keyof DatabaseWithoutInternals },
  CompositeTypeName extends PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never

export const Constants = {
  public: {
    Enums: {},
  },
} as const

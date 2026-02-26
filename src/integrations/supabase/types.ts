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
    PostgrestVersion: "14.1"
  }
  public: {
    Tables: {
      ai_conversations: {
        Row: {
          created_at: string
          id: string
          messages: Json
          project_id: string
          updated_at: string
          user_id: string
        }
        Insert: {
          created_at?: string
          id?: string
          messages?: Json
          project_id: string
          updated_at?: string
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          messages?: Json
          project_id?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "ai_conversations_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "projects"
            referencedColumns: ["id"]
          },
        ]
      }
      projects: {
        Row: {
          client_email: string
          client_name: string
          contact_person_name: string | null
          contact_phone: string | null
          created_at: string
          drive_folder_id: string | null
          drive_folder_url: string | null
          ga_property_id: string | null
          google_access_token: string | null
          google_refresh_token: string | null
          google_token_expiry: string | null
          gsc_property: string | null
          id: string
          last_audit_date: string | null
          monthly_report_enabled: boolean
          report_email: string | null
          report_send_day: number
          target_keywords: Json | null
          user_id: string
          website_url: string
        }
        Insert: {
          client_email: string
          client_name: string
          contact_person_name?: string | null
          contact_phone?: string | null
          created_at?: string
          drive_folder_id?: string | null
          drive_folder_url?: string | null
          ga_property_id?: string | null
          google_access_token?: string | null
          google_refresh_token?: string | null
          google_token_expiry?: string | null
          gsc_property?: string | null
          id?: string
          last_audit_date?: string | null
          monthly_report_enabled?: boolean
          report_email?: string | null
          report_send_day?: number
          target_keywords?: Json | null
          user_id: string
          website_url: string
        }
        Update: {
          client_email?: string
          client_name?: string
          contact_person_name?: string | null
          contact_phone?: string | null
          created_at?: string
          drive_folder_id?: string | null
          drive_folder_url?: string | null
          ga_property_id?: string | null
          google_access_token?: string | null
          google_refresh_token?: string | null
          google_token_expiry?: string | null
          gsc_property?: string | null
          id?: string
          last_audit_date?: string | null
          monthly_report_enabled?: boolean
          report_email?: string | null
          report_send_day?: number
          target_keywords?: Json | null
          user_id?: string
          website_url?: string
        }
        Relationships: []
      }
      reports: {
        Row: {
          ai_narrative: string | null
          created_at: string
          date_from: string
          date_to: string
          delivery_status: Database["public"]["Enums"]["delivery_status"]
          drive_file_id: string | null
          id: string
          pdf_url: string | null
          project_id: string
          resend_message_id: string | null
          sent_at: string | null
          sent_to_client: boolean
          type: Database["public"]["Enums"]["report_type"]
          user_id: string
        }
        Insert: {
          ai_narrative?: string | null
          created_at?: string
          date_from: string
          date_to: string
          delivery_status?: Database["public"]["Enums"]["delivery_status"]
          drive_file_id?: string | null
          id?: string
          pdf_url?: string | null
          project_id: string
          resend_message_id?: string | null
          sent_at?: string | null
          sent_to_client?: boolean
          type: Database["public"]["Enums"]["report_type"]
          user_id: string
        }
        Update: {
          ai_narrative?: string | null
          created_at?: string
          date_from?: string
          date_to?: string
          delivery_status?: Database["public"]["Enums"]["delivery_status"]
          drive_file_id?: string | null
          id?: string
          pdf_url?: string | null
          project_id?: string
          resend_message_id?: string | null
          sent_at?: string | null
          sent_to_client?: boolean
          type?: Database["public"]["Enums"]["report_type"]
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "reports_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "projects"
            referencedColumns: ["id"]
          },
        ]
      }
      tasks: {
        Row: {
          audit_issue_ref: string | null
          created_at: string
          due_date: string | null
          id: string
          notes: string | null
          project_id: string
          source: Database["public"]["Enums"]["task_source"]
          status: Database["public"]["Enums"]["task_status"]
          title: string
          user_id: string
        }
        Insert: {
          audit_issue_ref?: string | null
          created_at?: string
          due_date?: string | null
          id?: string
          notes?: string | null
          project_id: string
          source?: Database["public"]["Enums"]["task_source"]
          status?: Database["public"]["Enums"]["task_status"]
          title: string
          user_id: string
        }
        Update: {
          audit_issue_ref?: string | null
          created_at?: string
          due_date?: string | null
          id?: string
          notes?: string | null
          project_id?: string
          source?: Database["public"]["Enums"]["task_source"]
          status?: Database["public"]["Enums"]["task_status"]
          title?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "tasks_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "projects"
            referencedColumns: ["id"]
          },
        ]
      }
      users: {
        Row: {
          addon_packs: number
          created_at: string
          full_name: string | null
          id: string
          ls_customer_id: string | null
          notification_preferences: Json | null
          onboarding_complete: boolean
          plan: Database["public"]["Enums"]["user_plan"]
        }
        Insert: {
          addon_packs?: number
          created_at?: string
          full_name?: string | null
          id: string
          ls_customer_id?: string | null
          notification_preferences?: Json | null
          onboarding_complete?: boolean
          plan?: Database["public"]["Enums"]["user_plan"]
        }
        Update: {
          addon_packs?: number
          created_at?: string
          full_name?: string | null
          id?: string
          ls_customer_id?: string | null
          notification_preferences?: Json | null
          onboarding_complete?: boolean
          plan?: Database["public"]["Enums"]["user_plan"]
        }
        Relationships: []
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      [_ in never]: never
    }
    Enums: {
      delivery_status: "not_sent" | "delivered" | "opened" | "bounced"
      report_type: "monthly" | "on_demand"
      task_source: "manual" | "audit"
      task_status: "todo" | "in_progress" | "blocked" | "done"
      user_plan: "starter" | "growth" | "pro"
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
    Enums: {
      delivery_status: ["not_sent", "delivered", "opened", "bounced"],
      report_type: ["monthly", "on_demand"],
      task_source: ["manual", "audit"],
      task_status: ["todo", "in_progress", "blocked", "done"],
      user_plan: ["starter", "growth", "pro"],
    },
  },
} as const

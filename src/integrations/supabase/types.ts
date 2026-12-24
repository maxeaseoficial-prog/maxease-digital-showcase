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
    PostgrestVersion: "14.5"
  }
  public: {
    Tables: {
      calendar_items: {
        Row: {
          approval_history: NonNullable<Json>
          approval_token: string | null
          approved_at: string | null
          caption: string | null
          client_id: string
          cover_name: string | null
          cover_path: string | null
          created_at: string
          date: string
          files_deleted_at: string | null
          files_purge_at: string | null
          id: string
          kind: string
          platforms: string[]
          script: string | null
          script_name: string | null
          script_path: string | null
          status: string
          tag_color: string | null
          time: string | null
          title: string
          updated_at: string
          video_name: string | null
          video_path: string | null
          video_type: string | null
        }
        ComputedFields: never
        Insert: {
          approval_history?: NonNullable<Json>
          approval_token?: string | null
          approved_at?: string | null
          caption?: string | null
          client_id: string
          cover_name?: string | null
          cover_path?: string | null
          created_at?: string
          date: string
          files_deleted_at?: string | null
          files_purge_at?: string | null
          id?: string
          kind: string
          platforms?: string[]
          script?: string | null
          script_name?: string | null
          script_path?: string | null
          status?: string
          tag_color?: string | null
          time?: string | null
          title: string
          updated_at?: string
          video_name?: string | null
          video_path?: string | null
          video_type?: string | null
        }
        Update: {
          approval_history?: NonNullable<Json>
          approval_token?: string | null
          approved_at?: string | null
          caption?: string | null
          client_id?: string
          cover_name?: string | null
          cover_path?: string | null
          created_at?: string
          date?: string
          files_deleted_at?: string | null
          files_purge_at?: string | null
          id?: string
          kind?: string
          platforms?: string[]
          script?: string | null
          script_name?: string | null
          script_path?: string | null
          status?: string
          tag_color?: string | null
          time?: string | null
          title?: string
          updated_at?: string
          video_name?: string | null
          video_path?: string | null
          video_type?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "calendar_items_client_id_fkey"
            columns: ["client_id"]
            isOneToOne: false
            referencedRelation: "clients"
            referencedColumns: ["id"]
          },
        ]
      }
      clients: {
        Row: {
          active_project: string | null
          avatar_url: string | null
          company: string | null
          created_at: string
          email: string
          id: string
          name: string
          tenant_id: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          active_project?: string | null
          avatar_url?: string | null
          company?: string | null
          created_at?: string
          email: string
          id: string
          name: string
          tenant_id?: string | null
          updated_at?: string
        }
        Update: {
          active_project?: string | null
          avatar_url?: string | null
          company?: string | null
          created_at?: string
          email?: string
          id?: string
          name?: string
          tenant_id?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "clients_tenant_id_fkey"
            columns: ["tenant_id"]
            isOneToOne: false
            referencedRelation: "tenants"
            referencedColumns: ["id"]
          },
        ]
      }
      custom_pages: {
        Row: {
          active: boolean
          created_at: string
          desktop_file_path: string | null
          id: string
          mobile_file_path: string | null
          name: string
          slug: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          active?: boolean
          created_at?: string
          desktop_file_path?: string | null
          id?: string
          mobile_file_path?: string | null
          name: string
          slug: string
          updated_at?: string
        }
        Update: {
          active?: boolean
          created_at?: string
          desktop_file_path?: string | null
          id?: string
          mobile_file_path?: string | null
          name?: string
          slug?: string
          updated_at?: string
        }
        Relationships: []
      }
      gpt_ads_config: {
        Row: {
          budget_requested_enabled: boolean
          config_code: string | null
          id: string
          lead_form_submitted_enabled: boolean
          pixel_id: string | null
          status: Database["public"]["Enums"]["gpt_ads_status"]
          updated_at: string | null
          updated_by: string | null
          whatsapp_contact_enabled: boolean
          whatsapp_number: string | null
        }
        ComputedFields: never
        Insert: {
          budget_requested_enabled?: boolean
          config_code?: string | null
          id?: string
          lead_form_submitted_enabled?: boolean
          pixel_id?: string | null
          status?: Database["public"]["Enums"]["gpt_ads_status"]
          updated_at?: string | null
          updated_by?: string | null
          whatsapp_contact_enabled?: boolean
          whatsapp_number?: string | null
        }
        Update: {
          budget_requested_enabled?: boolean
          config_code?: string | null
          id?: string
          lead_form_submitted_enabled?: boolean
          pixel_id?: string | null
          status?: Database["public"]["Enums"]["gpt_ads_status"]
          updated_at?: string | null
          updated_by?: string | null
          whatsapp_contact_enabled?: boolean
          whatsapp_number?: string | null
        }
        Relationships: []
      }
      notices: {
        Row: {
          client_id: string
          created_at: string
          id: string
          message: string
          read: boolean
          title: string
        }
        ComputedFields: never
        Insert: {
          client_id: string
          created_at?: string
          id?: string
          message: string
          read?: boolean
          title: string
        }
        Update: {
          client_id?: string
          created_at?: string
          id?: string
          message?: string
          read?: boolean
          title?: string
        }
        Relationships: [
          {
            foreignKeyName: "notices_client_id_fkey"
            columns: ["client_id"]
            isOneToOne: false
            referencedRelation: "clients"
            referencedColumns: ["id"]
          },
        ]
      }
      report_folders: {
        Row: {
          client_id: string
          created_at: string
          id: string
          name: string
        }
        ComputedFields: never
        Insert: {
          client_id: string
          created_at?: string
          id?: string
          name: string
        }
        Update: {
          client_id?: string
          created_at?: string
          id?: string
          name?: string
        }
        Relationships: [
          {
            foreignKeyName: "report_folders_client_id_fkey"
            columns: ["client_id"]
            isOneToOne: false
            referencedRelation: "clients"
            referencedColumns: ["id"]
          },
        ]
      }
      reports: {
        Row: {
          client_id: string
          created_at: string
          folder_id: string | null
          id: string
          pdf_name: string | null
          pdf_path: string
          title: string
        }
        ComputedFields: never
        Insert: {
          client_id: string
          created_at?: string
          folder_id?: string | null
          id?: string
          pdf_name?: string | null
          pdf_path: string
          title: string
        }
        Update: {
          client_id?: string
          created_at?: string
          folder_id?: string | null
          id?: string
          pdf_name?: string | null
          pdf_path?: string
          title?: string
        }
        Relationships: [
          {
            foreignKeyName: "reports_client_id_fkey"
            columns: ["client_id"]
            isOneToOne: false
            referencedRelation: "clients"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "reports_folder_id_fkey"
            columns: ["folder_id"]
            isOneToOne: false
            referencedRelation: "report_folders"
            referencedColumns: ["id"]
          },
        ]
      }
      site_config: {
        Row: {
          data: NonNullable<Json>
          id: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          data?: NonNullable<Json>
          id?: number
          updated_at?: string
        }
        Update: {
          data?: NonNullable<Json>
          id?: number
          updated_at?: string
        }
        Relationships: []
      }
      tenants: {
        Row: {
          created_at: string
          id: string
          name: string
          slug: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          name: string
          slug: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          id?: string
          name?: string
          slug?: string
          updated_at?: string
        }
        Relationships: []
      }
      user_roles: {
        Row: {
          created_at: string
          id: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          role?: Database["public"]["Enums"]["app_role"]
          user_id?: string
        }
        Relationships: []
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      admin_exists: { Args: Record<PropertyKey, never>; Returns: boolean }
      get_public_gpt_ads_config: {
        Args: Record<PropertyKey, never>
        Returns: {
          budget_requested_enabled: boolean
          config_code: string
          lead_form_submitted_enabled: boolean
          pixel_id: string
          status: Database["public"]["Enums"]["gpt_ads_status"]
          whatsapp_contact_enabled: boolean
          whatsapp_number: string
        }[]
      }
      has_role: {
        Args: {
          _role: Database["public"]["Enums"]["app_role"]
          _user_id: string
        }
        Returns: boolean
      }
    }
    Enums: {
      app_role: "admin" | "client" | "operator"
      gpt_ads_status: "active" | "inactive"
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
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never) = never,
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
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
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
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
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
  EnumName extends (DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never) = never,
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
  CompositeTypeName extends (PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never) = never,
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
      app_role: ["admin", "client", "operator"],
      gpt_ads_status: ["active", "inactive"],
    },
  },
} as const

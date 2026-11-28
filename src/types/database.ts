// Generated from the live Proyecto Bondi Supabase schema.
// Regenerate after schema changes; do not edit by hand.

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
    PostgrestVersion: "17.1"
  }
  public: {
    Tables: {
      coupon: {
        Row: {
          code: string
          created_at: string
          discount: string
          id: string
          redeemed_count: number
          sponsorship_id: string
        }
        Insert: {
          code: string
          created_at?: string
          discount: string
          id?: string
          redeemed_count?: number
          sponsorship_id: string
        }
        Update: {
          code?: string
          created_at?: string
          discount?: string
          id?: string
          redeemed_count?: number
          sponsorship_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "coupon_sponsorship_id_fkey"
            columns: ["sponsorship_id"]
            isOneToOne: false
            referencedRelation: "sponsorship"
            referencedColumns: ["id"]
          },
        ]
      }
      gtfs_import: {
        Row: {
          id: string
          imported_at: string
          notes: string | null
          published_at: string | null
          source: string
          source_version: string | null
          status: Database["public"]["Enums"]["gtfs_import_status"]
        }
        Insert: {
          id?: string
          imported_at?: string
          notes?: string | null
          published_at?: string | null
          source?: string
          source_version?: string | null
          status?: Database["public"]["Enums"]["gtfs_import_status"]
        }
        Update: {
          id?: string
          imported_at?: string
          notes?: string | null
          published_at?: string | null
          source?: string
          source_version?: string | null
          status?: Database["public"]["Enums"]["gtfs_import_status"]
        }
        Relationships: []
      }
      membership: {
        Row: {
          created_at: string
          id: string
          municipality_id: string | null
          role: Database["public"]["Enums"]["membership_role"]
          sponsor_id: string | null
          user_id: string
        }
        Insert: {
          created_at?: string
          id?: string
          municipality_id?: string | null
          role: Database["public"]["Enums"]["membership_role"]
          sponsor_id?: string | null
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          municipality_id?: string | null
          role?: Database["public"]["Enums"]["membership_role"]
          sponsor_id?: string | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "membership_municipality_id_fkey"
            columns: ["municipality_id"]
            isOneToOne: false
            referencedRelation: "municipality"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "membership_sponsor_id_fkey"
            columns: ["sponsor_id"]
            isOneToOne: false
            referencedRelation: "sponsor"
            referencedColumns: ["id"]
          },
        ]
      }
      municipality: {
        Row: {
          contact_email: string | null
          contact_name: string | null
          contract_status: Database["public"]["Enums"]["contract_status"]
          created_at: string
          id: string
          name: string
          updated_at: string
        }
        Insert: {
          contact_email?: string | null
          contact_name?: string | null
          contract_status?: Database["public"]["Enums"]["contract_status"]
          created_at?: string
          id?: string
          name: string
          updated_at?: string
        }
        Update: {
          contact_email?: string | null
          contact_name?: string | null
          contract_status?: Database["public"]["Enums"]["contract_status"]
          created_at?: string
          id?: string
          name?: string
          updated_at?: string
        }
        Relationships: []
      }
      observed_headway: {
        Row: {
          hour_bucket: string
          import_id: string
          median_minutes: number
          route_id: string
          samples: number
          stop_id: string
          updated_at: string
        }
        Insert: {
          hour_bucket: string
          import_id: string
          median_minutes: number
          route_id: string
          samples?: number
          stop_id: string
          updated_at?: string
        }
        Update: {
          hour_bucket?: string
          import_id?: string
          median_minutes?: number
          route_id?: string
          samples?: number
          stop_id?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "headway_route_fk"
            columns: ["import_id", "route_id"]
            isOneToOne: false
            referencedRelation: "route"
            referencedColumns: ["import_id", "route_id"]
          },
          {
            foreignKeyName: "headway_stop_fk"
            columns: ["import_id", "stop_id"]
            isOneToOne: false
            referencedRelation: "stop"
            referencedColumns: ["import_id", "stop_id"]
          },
        ]
      }
      profile: {
        Row: {
          created_at: string
          display_name: string | null
          updated_at: string
          user_id: string
        }
        Insert: {
          created_at?: string
          display_name?: string | null
          updated_at?: string
          user_id: string
        }
        Update: {
          created_at?: string
          display_name?: string | null
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      report: {
        Row: {
          device_hash: string | null
          id: string
          import_id: string
          kind: Database["public"]["Enums"]["report_kind"]
          route_id: string | null
          status: Database["public"]["Enums"]["report_status"]
          stop_id: string
          trust_score: number
          ts: string
          value: string
        }
        Insert: {
          device_hash?: string | null
          id?: string
          import_id: string
          kind: Database["public"]["Enums"]["report_kind"]
          route_id?: string | null
          status?: Database["public"]["Enums"]["report_status"]
          stop_id: string
          trust_score?: number
          ts?: string
          value: string
        }
        Update: {
          device_hash?: string | null
          id?: string
          import_id?: string
          kind?: Database["public"]["Enums"]["report_kind"]
          route_id?: string | null
          status?: Database["public"]["Enums"]["report_status"]
          stop_id?: string
          trust_score?: number
          ts?: string
          value?: string
        }
        Relationships: [
          {
            foreignKeyName: "report_route_fk"
            columns: ["import_id", "route_id"]
            isOneToOne: false
            referencedRelation: "route"
            referencedColumns: ["import_id", "route_id"]
          },
          {
            foreignKeyName: "report_stop_fk"
            columns: ["import_id", "stop_id"]
            isOneToOne: false
            referencedRelation: "stop"
            referencedColumns: ["import_id", "stop_id"]
          },
        ]
      }
      route: {
        Row: {
          agency: string | null
          has_live_gps: boolean
          import_id: string
          long_name: string | null
          route_id: string
          short_name: string | null
        }
        Insert: {
          agency?: string | null
          has_live_gps?: boolean
          import_id: string
          long_name?: string | null
          route_id: string
          short_name?: string | null
        }
        Update: {
          agency?: string | null
          has_live_gps?: boolean
          import_id?: string
          long_name?: string | null
          route_id?: string
          short_name?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "route_import_id_fkey"
            columns: ["import_id"]
            isOneToOne: false
            referencedRelation: "gtfs_import"
            referencedColumns: ["id"]
          },
        ]
      }
      scan_event: {
        Row: {
          device_hash: string | null
          id: number
          referrer: string | null
          sign_id: string
          ts: string
        }
        Insert: {
          device_hash?: string | null
          id?: never
          referrer?: string | null
          sign_id: string
          ts?: string
        }
        Update: {
          device_hash?: string | null
          id?: never
          referrer?: string | null
          sign_id?: string
          ts?: string
        }
        Relationships: [
          {
            foreignKeyName: "scan_event_sign_id_fkey"
            columns: ["sign_id"]
            isOneToOne: false
            referencedRelation: "sign"
            referencedColumns: ["sign_id"]
          },
        ]
      }
      sign: {
        Row: {
          created_at: string
          import_id: string
          installed_at: string | null
          permit_ref: string | null
          sign_id: string
          status: Database["public"]["Enums"]["sign_status"]
          stop_id: string
          type: Database["public"]["Enums"]["sign_type"]
        }
        Insert: {
          created_at?: string
          import_id: string
          installed_at?: string | null
          permit_ref?: string | null
          sign_id?: string
          status?: Database["public"]["Enums"]["sign_status"]
          stop_id: string
          type?: Database["public"]["Enums"]["sign_type"]
        }
        Update: {
          created_at?: string
          import_id?: string
          installed_at?: string | null
          permit_ref?: string | null
          sign_id?: string
          status?: Database["public"]["Enums"]["sign_status"]
          stop_id?: string
          type?: Database["public"]["Enums"]["sign_type"]
        }
        Relationships: [
          {
            foreignKeyName: "sign_stop_fk"
            columns: ["import_id", "stop_id"]
            isOneToOne: false
            referencedRelation: "stop"
            referencedColumns: ["import_id", "stop_id"]
          },
        ]
      }
      sponsor: {
        Row: {
          business_name: string
          category: string | null
          contact_email: string | null
          contact_name: string | null
          created_at: string
          id: string
          tier: string
          updated_at: string
        }
        Insert: {
          business_name: string
          category?: string | null
          contact_email?: string | null
          contact_name?: string | null
          created_at?: string
          id?: string
          tier?: string
          updated_at?: string
        }
        Update: {
          business_name?: string
          category?: string | null
          contact_email?: string | null
          contact_name?: string | null
          created_at?: string
          id?: string
          tier?: string
          updated_at?: string
        }
        Relationships: []
      }
      sponsorship: {
        Row: {
          created_at: string
          ends_at: string | null
          id: string
          monthly_price: number
          sign_id: string
          sponsor_id: string
          starts_at: string
          status: Database["public"]["Enums"]["sponsorship_status"]
        }
        Insert: {
          created_at?: string
          ends_at?: string | null
          id?: string
          monthly_price: number
          sign_id: string
          sponsor_id: string
          starts_at: string
          status?: Database["public"]["Enums"]["sponsorship_status"]
        }
        Update: {
          created_at?: string
          ends_at?: string | null
          id?: string
          monthly_price?: number
          sign_id?: string
          sponsor_id?: string
          starts_at?: string
          status?: Database["public"]["Enums"]["sponsorship_status"]
        }
        Relationships: [
          {
            foreignKeyName: "sponsorship_sign_id_fkey"
            columns: ["sign_id"]
            isOneToOne: false
            referencedRelation: "sign"
            referencedColumns: ["sign_id"]
          },
          {
            foreignKeyName: "sponsorship_sponsor_id_fkey"
            columns: ["sponsor_id"]
            isOneToOne: false
            referencedRelation: "sponsor"
            referencedColumns: ["id"]
          },
        ]
      }
      stop: {
        Row: {
          import_id: string
          lat: number | null
          lon: number | null
          municipality_id: string | null
          name: string
          stop_id: string
        }
        Insert: {
          import_id: string
          lat?: number | null
          lon?: number | null
          municipality_id?: string | null
          name: string
          stop_id: string
        }
        Update: {
          import_id?: string
          lat?: number | null
          lon?: number | null
          municipality_id?: string | null
          name?: string
          stop_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "stop_import_id_fkey"
            columns: ["import_id"]
            isOneToOne: false
            referencedRelation: "gtfs_import"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "stop_municipality_id_fkey"
            columns: ["municipality_id"]
            isOneToOne: false
            referencedRelation: "municipality"
            referencedColumns: ["id"]
          },
        ]
      }
      stop_time: {
        Row: {
          arrival_seconds: number | null
          departure_seconds: number | null
          import_id: string
          stop_id: string
          stop_sequence: number
          trip_id: string
        }
        Insert: {
          arrival_seconds?: number | null
          departure_seconds?: number | null
          import_id: string
          stop_id: string
          stop_sequence: number
          trip_id: string
        }
        Update: {
          arrival_seconds?: number | null
          departure_seconds?: number | null
          import_id?: string
          stop_id?: string
          stop_sequence?: number
          trip_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "stop_time_stop_fk"
            columns: ["import_id", "stop_id"]
            isOneToOne: false
            referencedRelation: "stop"
            referencedColumns: ["import_id", "stop_id"]
          },
          {
            foreignKeyName: "stop_time_trip_fk"
            columns: ["import_id", "trip_id"]
            isOneToOne: false
            referencedRelation: "trip"
            referencedColumns: ["import_id", "trip_id"]
          },
        ]
      }
      trip: {
        Row: {
          direction: number | null
          headsign: string | null
          import_id: string
          route_id: string
          trip_id: string
        }
        Insert: {
          direction?: number | null
          headsign?: string | null
          import_id: string
          route_id: string
          trip_id: string
        }
        Update: {
          direction?: number | null
          headsign?: string | null
          import_id?: string
          route_id?: string
          trip_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "trip_route_fk"
            columns: ["import_id", "route_id"]
            isOneToOne: false
            referencedRelation: "route"
            referencedColumns: ["import_id", "route_id"]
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
      contract_status:
        | "prospect"
        | "negotiating"
        | "active"
        | "paused"
        | "ended"
      gtfs_import_status: "draft" | "validated" | "published" | "failed"
      membership_role: "sponsor" | "municipality" | "admin"
      occupancy_level: "empty" | "normal" | "full"
      report_kind: "passed" | "occupancy" | "traffic" | "safety"
      report_status: "pending" | "ok" | "hidden" | "flagged"
      sign_status: "planned" | "active" | "damaged" | "stolen" | "retired"
      sign_type: "qr" | "qr_nfc"
      sponsorship_status: "pending" | "active" | "paused" | "ended"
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
      contract_status: ["prospect", "negotiating", "active", "paused", "ended"],
      gtfs_import_status: ["draft", "validated", "published", "failed"],
      membership_role: ["sponsor", "municipality", "admin"],
      occupancy_level: ["empty", "normal", "full"],
      report_kind: ["passed", "occupancy", "traffic", "safety"],
      report_status: ["pending", "ok", "hidden", "flagged"],
      sign_status: ["planned", "active", "damaged", "stolen", "retired"],
      sign_type: ["qr", "qr_nfc"],
      sponsorship_status: ["pending", "active", "paused", "ended"],
    },
  },
} as const

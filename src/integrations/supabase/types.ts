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
      analytics_pageviews: {
        Row: {
          created_at: string
          id: number
          path: string
          sid: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: never
          path: string
          sid: string
        }
        Update: {
          created_at?: string
          id?: never
          path?: string
          sid?: string
        }
        Relationships: [
          {
            foreignKeyName: "analytics_pageviews_sid_fkey"
            columns: ["sid"]
            isOneToOne: false
            referencedRelation: "analytics_sessions"
            referencedColumns: ["sid"]
          },
        ]
      }
      analytics_sessions: {
        Row: {
          active_seconds: number
          device: string
          landing_path: string
          last_seen_at: string
          pages: number
          sid: string
          source: string
          started_at: string
          vid: string
        }
        ComputedFields: never
        Insert: {
          active_seconds?: number
          device?: string
          landing_path: string
          last_seen_at?: string
          pages?: number
          sid: string
          source?: string
          started_at?: string
          vid: string
        }
        Update: {
          active_seconds?: number
          device?: string
          landing_path?: string
          last_seen_at?: string
          pages?: number
          sid?: string
          source?: string
          started_at?: string
          vid?: string
        }
        Relationships: []
      }
      blog_posts: {
        Row: {
          body: string
          created_at: string
          deal_refs: NonNullable<Json>
          excerpt: string
          id: string
          meta_description: string
          published_at: string
          published_on: string
          slug: string
          tags: NonNullable<Json>
          title: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          body?: string
          created_at?: string
          deal_refs?: NonNullable<Json>
          excerpt?: string
          id?: string
          meta_description?: string
          published_at?: string
          published_on?: string
          slug: string
          tags?: NonNullable<Json>
          title: string
          updated_at?: string
        }
        Update: {
          body?: string
          created_at?: string
          deal_refs?: NonNullable<Json>
          excerpt?: string
          id?: string
          meta_description?: string
          published_at?: string
          published_on?: string
          slug?: string
          tags?: NonNullable<Json>
          title?: string
          updated_at?: string
        }
        Relationships: []
      }
      deal_content: {
        Row: {
          body: string
          created_at: string
          deal_id: string | null
          faq: NonNullable<Json>
          id: string
          meta_description: string
          seo_title: string
          slug: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          body: string
          created_at?: string
          deal_id?: string | null
          faq?: NonNullable<Json>
          id?: string
          meta_description: string
          seo_title: string
          slug: string
          updated_at?: string
        }
        Update: {
          body?: string
          created_at?: string
          deal_id?: string | null
          faq?: NonNullable<Json>
          id?: string
          meta_description?: string
          seo_title?: string
          slug?: string
          updated_at?: string
        }
        Relationships: []
      }
      newsletter_subscribers: {
        Row: {
          confirmed: boolean
          created_at: string
          email: string
          id: string
          source: string | null
        }
        ComputedFields: never
        Insert: {
          confirmed?: boolean
          created_at?: string
          email: string
          id?: string
          source?: string | null
        }
        Update: {
          confirmed?: boolean
          created_at?: string
          email?: string
          id?: string
          source?: string | null
        }
        Relationships: []
      }
      price_history: {
        Row: {
          captured_at: string
          created_at: string
          deal_id: string
          id: string
          price: number
          slug: string | null
        }
        ComputedFields: never
        Insert: {
          captured_at?: string
          created_at?: string
          deal_id: string
          id?: string
          price: number
          slug?: string | null
        }
        Update: {
          captured_at?: string
          created_at?: string
          deal_id?: string
          id?: string
          price?: number
          slug?: string | null
        }
        Relationships: []
      }
      shopee_deals: {
        Row: {
          category: string | null
          discount: number
          id: string
          image: string | null
          itemid: string
          likes: number | null
          link: string
          price: number | null
          rating: number | null
          sale_price: number
          shop_name: string | null
          synced_at: string
          title: string
        }
        ComputedFields: never
        Insert: {
          category?: string | null
          discount?: number
          id?: string
          image?: string | null
          itemid: string
          likes?: number | null
          link: string
          price?: number | null
          rating?: number | null
          sale_price: number
          shop_name?: string | null
          synced_at?: string
          title: string
        }
        Update: {
          category?: string | null
          discount?: number
          id?: string
          image?: string | null
          itemid?: string
          likes?: number | null
          link?: string
          price?: number | null
          rating?: number | null
          sale_price?: number
          shop_name?: string | null
          synced_at?: string
          title?: string
        }
        Relationships: []
      }
      short_links: {
        Row: {
          clicks: number
          code: string
          created_at: string
          id: string
          image: string | null
          page_url: string | null
          price: string | null
          title: string | null
          url: string
        }
        ComputedFields: never
        Insert: {
          clicks?: number
          code: string
          created_at?: string
          id?: string
          image?: string | null
          page_url?: string | null
          price?: string | null
          title?: string | null
          url: string
        }
        Update: {
          clicks?: number
          code?: string
          created_at?: string
          id?: string
          image?: string | null
          page_url?: string | null
          price?: string | null
          title?: string | null
          url?: string
        }
        Relationships: []
      }
      telegram_deals: {
        Row: {
          categoria: string | null
          chat_id: number | null
          created_at: string
          id: string
          imagem: string | null
          link: string
          loja: string | null
          message_id: number
          posted_at: string
          preco: string | null
          raw_text: string | null
          slug: string
          titulo: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          categoria?: string | null
          chat_id?: number | null
          created_at?: string
          id?: string
          imagem?: string | null
          link: string
          loja?: string | null
          message_id: number
          posted_at?: string
          preco?: string | null
          raw_text?: string | null
          slug: string
          titulo: string
          updated_at?: string
        }
        Update: {
          categoria?: string | null
          chat_id?: number | null
          created_at?: string
          id?: string
          imagem?: string | null
          link?: string
          loja?: string | null
          message_id?: number
          posted_at?: string
          preco?: string | null
          raw_text?: string | null
          slug?: string
          titulo?: string
          updated_at?: string
        }
        Relationships: []
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      analytics_ping: {
        Args: { _delta: number; _sid: string }
        Returns: undefined
      }
      analytics_summary: { Args: { _days?: number }; Returns: Json }
      analytics_track: {
        Args: {
          _device: string
          _path: string
          _sid: string
          _source: string
          _vid: string
        }
        Returns: undefined
      }
      increment_short_link_click: {
        Args: { _code: string }
        Returns: undefined
      }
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
    Enums: {},
  },
} as const

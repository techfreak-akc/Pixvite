// lib/supabase/types.ts
// Hand-written Database types matching supabase/schema.sql.
// You can swap this for `supabase gen types typescript ...` output later.

export interface Database {
  public: {
    Tables: {
      parties: {
        Row: {
          id: string
          child_name: string
          age: number | null
          theme: string
          layout: string
          date: string
          time: string
          location: string
          message: string | null
          host_name: string
          host_email: string
          host_phone: string | null
          plan: string
          stripe_paid: boolean
          stripe_session: string | null
          rsvp_count: number | null
          dashboard_expires_at: string | null
          created_at: string
          // legacy alias — same as date
          party_date: string | null
        }
        Insert: {
          id: string
          child_name: string
          age?: number | null
          theme: string
          layout?: string
          date: string
          time: string
          location: string
          message?: string | null
          host_name: string
          host_email: string
          host_phone?: string | null
          plan?: string
          stripe_paid?: boolean
          stripe_session?: string | null
          rsvp_count?: number | null
          dashboard_expires_at?: string | null
          created_at?: string
          party_date?: string | null
        }
        Update: Partial<Database['public']['Tables']['parties']['Insert']>
      }
      rsvps: {
        Row: {
          id: string
          party_id: string
          guest_name: string
          attending: boolean
          guest_count: number
          message: string | null
          guest_email: string | null
          created_at: string
        }
        Insert: {
          id?: string
          party_id: string
          guest_name: string
          attending: boolean
          guest_count?: number
          message?: string | null
          guest_email?: string | null
          created_at?: string
        }
        Update: Partial<Database['public']['Tables']['rsvps']['Insert']>
      }
      photos: {
        Row: {
          id: string
          party_id: string
          uploader_name: string
          storage_path: string
          public_url: string
          is_approved: boolean | null
          is_featured: boolean | null
          flagged: boolean | null
          gdpr_consent_at: string | null
          created_at: string
        }
        Insert: {
          id?: string
          party_id: string
          uploader_name: string
          storage_path: string
          public_url: string
          is_approved?: boolean | null
          is_featured?: boolean | null
          flagged?: boolean | null
          gdpr_consent_at?: string | null
          created_at?: string
        }
        Update: Partial<Database['public']['Tables']['photos']['Insert']>
      }
    }
  }
}

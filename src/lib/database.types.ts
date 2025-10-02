export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export interface Database {
  public: {
    Tables: {
      businesses: {
        Row: {
          id: string
          place_id: string
          name: string
          website: string | null
          phone: string | null
          address: string | null
          category: string | null
          latitude: number | null
          longitude: number | null
          rating: number | null
          user_count: number | null
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          place_id: string
          name: string
          website?: string | null
          phone?: string | null
          address?: string | null
          category?: string | null
          latitude?: number | null
          longitude?: number | null
          rating?: number | null
          user_count?: number | null
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          place_id?: string
          name?: string
          website?: string | null
          phone?: string | null
          address?: string | null
          category?: string | null
          latitude?: number | null
          longitude?: number | null
          rating?: number | null
          user_count?: number | null
          created_at?: string
          updated_at?: string
        }
      }
    }
  }
}

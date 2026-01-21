import { createClient } from '@supabase/supabase-js'

// Development fallback - use env vars in production
const supabaseUrl = import.meta.env.VITE_SUPABASE_URL || 'https://qcfifybkaddcoimjroca.supabase.co'
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY || 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InFjZmlmeWJrYWRkY29pbWpyb2NhIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTk0NzU0MDUsImV4cCI6MjA3NTA1MTQwNX0.glGwHxds0PzVLF1Y8VBGX0jYz3zrLsgE9KAWWwkYms8'

export const supabase = createClient(supabaseUrl, supabaseAnonKey)

export interface InformationalText {
  _id: string
  'Created By': string
  'Created Date': string
  'Desktop copy': string
  'Desktop+ copy': string | null
  'Information Tag-Title': string
  Link: boolean | null
  'Mobile copy': string | null
  'Modified Date': string
  'iPad copy': string | null
  'show more available?': boolean | null
  created_at: string
  updated_at: string
  pending: boolean
  bubble_id: string | null
}

export type InformationalTextInsert = Omit<InformationalText, '_id' | 'Created Date' | 'Modified Date' | 'created_at' | 'updated_at'>

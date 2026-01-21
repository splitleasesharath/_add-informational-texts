import { createClient } from '@supabase/supabase-js'

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY

if (!supabaseUrl || !supabaseAnonKey) {
  throw new Error('Missing Supabase environment variables. Please set VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY')
}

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

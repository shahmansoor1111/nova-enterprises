import { createClient } from '@supabase/supabase-js'

const url = import.meta.env.VITE_SUPABASE_URL
const key = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY

export const ADMIN_EMAIL = import.meta.env.VITE_ADMIN_EMAIL

// null when the settings are missing, so the public website still opens
export const supabase = url && key
  ? createClient(url, key, { auth: { storage: window.sessionStorage } })
  : null
import { createClient } from '@supabase/supabase-js'

const supabaseUrl = 'https://xdvxyigdzzhbsjjmsneg.supabase.co'

// IMPORTANT: Get your anon/public key from Supabase Dashboard:
// 1. Go to https://supabase.com/dashboard/project/xdvxyigdzzhbsjjmsneg/settings/api
// 2. Look for "Project API keys" section
// 3. Copy the "anon public" key (it's a long string starting with 'eyJ...')
// 4. Replace the placeholder below with your actual key
const supabaseAnonKey = 'sb_publishable_pSr62E2uHTFhhsVQfFxehQ_81QuNQWo'

export const supabase = createClient(supabaseUrl, supabaseAnonKey)

export default supabase

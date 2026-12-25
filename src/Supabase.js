import { createClient } from '@supabase/supabase-js'

const supabaseUrl = 'https://dglffwgspfxggalbemas.supabase.co'

const supabaseKey = 'sb_publishable_ABouYYemnLHi0eCEfqINkQ_UW-r9VI3'

export const supabase = createClient(supabaseUrl, supabaseKey)

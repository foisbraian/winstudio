import { createClient } from '@supabase/supabase-js'

const supabaseUrl = 'https://mwqolrubfbsmnkhdzpgc.supabase.co'
const supabaseAnonKey = 'sb_publishable_DB6T_CuDW_AQtdUm3CmTSA_7Hup7veg'

export const supabase = createClient(supabaseUrl, supabaseAnonKey)

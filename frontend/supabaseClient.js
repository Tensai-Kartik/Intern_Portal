
import { createClient } from '@supabase/supabase-js';

const SUPABASE_URL=your_supabase_url_here
const SUPABASE_KEY=your_supabase_anon_key_here

export const supabase = createClient(SUPABASE_URL, SUPABASE_KEY);

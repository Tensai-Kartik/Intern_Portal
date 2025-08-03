require('dotenv').config();
const { createClient } = require('@supabase/supabase-js');

const supabaseUrl = process.env.SUPABASE_URL;
const supabaseAnonKey = process.env.SUPABASE_ANON_KEY;

console.log('Supabase URL:', supabaseUrl);
console.log('Supabase Key (partial):', supabaseAnonKey?.slice(0, 10) + '...');

const supabase = createClient(supabaseUrl, supabaseAnonKey);
module.exports = supabase;

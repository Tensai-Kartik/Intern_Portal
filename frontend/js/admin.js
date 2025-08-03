import { supabase } from './supabaseClient.js';

export async function fetchAllInterns() {
  const { data, error } = await supabase.from('interns').select('*');
  if (error) {
    console.error('Error fetching interns:', error);
    return [];
  }
  return data;
}

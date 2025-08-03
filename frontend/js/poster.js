import { supabase } from './supabaseClient.js';

export async function getInternPoster(userId) {
  const { data, error } = await supabase
    .from('interns')
    .select('name, email, points')
    .eq('id', userId)
    .single();

  if (error) {
    console.error('Error fetching intern poster:', error.message);
    return null;
  }

  return data;
}

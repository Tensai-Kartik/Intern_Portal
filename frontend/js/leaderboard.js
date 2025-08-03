import { supabase } from './supabaseClient.js';

export async function getLeaderboardData() {
  const { data, error } = await supabase
    .from('interns')
    .select('name, points')
    .order('points', { ascending: false });

  if (error) {
    console.error('Error loading leaderboard:', error.message);
    return [];
  }

  return data;
}

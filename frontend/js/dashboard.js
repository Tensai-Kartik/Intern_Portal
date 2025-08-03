import { supabase } from './supabaseClient.js';

async function fetchAndDisplayReferrals() {
  const user = supabase.auth.user(); 
  if (!user) {
    displayMessage("You need to log in first.");
    return;
  }

  const { data: referrals, error } = await supabase
    .from('referrals')
    .select('*')
    .eq('referrer_id', user.id);

  if (error) {
    console.error('Error fetching referrals:', error.message);
    displayMessage("Failed to load referrals.");
    return;
  }

  if (!referrals || referrals.length === 0) {
    displayMessage("No referrals found.");
  } else {
    renderReferralList(referrals);
  }
}

function displayMessage(msg) {
  const container = document.getElementById('referral-container');
  container.innerHTML = `<p>${msg}</p>`;
}

function renderReferralList(referrals) {
  const container = document.getElementById('referral-container');
  container.innerHTML = referrals
    .map(r => `<p>${r.referred_name} - ${r.status}</p>`)
    .join('');
}

fetchAndDisplayReferrals();

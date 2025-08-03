const express = require('express');
const router = express.Router();
const supabase = require('../supabase.js');

router.get('/dashboard-data', async (req, res) => {
  try {
    const email = req.query.email || 'tensai.kartik@gmail.com';

    const { data: interns, error } = await supabase
      .from('interns')
      .select('*')
      .eq('email', email);

    if (error || !interns || interns.length === 0) {
      return res.json({
        name: null,
        email: null,
        referrals: [],
        rewards: [],
        message: 'No intern data found'
      });
    }

    const intern = interns[0];

    res.json({
      name: intern.name,
      email: intern.email,
      referrals: [],
      rewards: [],
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error' });
  }
});

module.exports = router;

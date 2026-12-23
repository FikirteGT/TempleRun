const express = require('express');
const { db } = require('../database');

const router = express.Router();

// GET /api/leaderboard - Return the top 10 players ranked by best score
router.get('/leaderboard', (req, res) => {
  try {
    const rows = db
      .prepare(
        `SELECT username, best_score
         FROM players
         ORDER BY best_score DESC, created_at ASC
         LIMIT 10`
      )
      .all();

    // Add 1-based rank to each entry
    const leaderboard = rows.map((row, index) => ({
      rank: index + 1,
      username: row.username,
      best_score: row.best_score,
    }));

    return res.status(200).json(leaderboard);
  } catch (err) {
    console.error('Error in GET /api/leaderboard:', err);
    return res.status(500).json({ error: 'Database error while loading leaderboard.' });
  }
});

module.exports = router;

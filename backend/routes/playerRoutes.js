const express = require('express');
const { db, validateUsername, getOrCreatePlayer } = require('../database');

const router = express.Router();

// POST /api/players - Create or retrieve a player using a username
router.post('/players', (req, res) => {
  try {
    const username = validateUsername(req.body.username);
    if (!username) {
      return res.status(400).json({
        error: 'Username is required and must be 1 to 20 characters.',
      });
    }

    const player = getOrCreatePlayer(username);
    return res.status(200).json(player);
  } catch (err) {
    console.error('Error in POST /api/players:', err);
    return res.status(500).json({ error: 'Database error while handling player.' });
  }
});

// GET /api/players/:username/best - Retrieve a player's personal best score
router.get('/players/:username/best', (req, res) => {
  try {
    const username = validateUsername(req.params.username);
    if (!username) {
      return res.status(400).json({
        error: 'Username must be 1 to 20 characters.',
      });
    }

    const player = db
      .prepare('SELECT username, best_score FROM players WHERE username = ?')
      .get(username);

    if (!player) {
      return res.status(404).json({
        error: `Player "${username}" does not exist.`,
      });
    }

    return res.status(200).json(player);
  } catch (err) {
    console.error('Error in GET /api/players/:username/best:', err);
    return res.status(500).json({ error: 'Database error while fetching personal best.' });
  }
});

module.exports = router;

const express = require('express');
const { db, validateUsername, getOrCreatePlayer } = require('../database');

const router = express.Router();

// POST /api/scores - Save a completed game and update personal best in a transaction
router.post('/scores', (req, res) => {
  try {
    const username = validateUsername(req.body.username);
    const { score, coins } = req.body;

    if (!username) {
      return res.status(400).json({
        error: 'Username is required and must be 1 to 20 characters.',
      });
    }

    if (!Number.isInteger(score) || score < 0) {
      return res.status(400).json({
        error: 'Score must be a non-negative integer.',
      });
    }

    if (!Number.isInteger(coins) || coins < 0) {
      return res.status(400).json({
        error: 'Coins must be a non-negative integer.',
      });
    }

    let bestScore = 0;
    let isNewBest = false;
    let savedUsername = username;

    // Run score insert and personal best update inside a SQLite transaction
    db.exec('BEGIN TRANSACTION');
    try {
      const player = getOrCreatePlayer(username);
      savedUsername = player.username;

      db.prepare('INSERT INTO game_scores (player_id, score, coins) VALUES (?, ?, ?)')
        .run(player.id, score, coins);

      bestScore = player.best_score;
      if (score > player.best_score) {
        bestScore = score;
        isNewBest = true;
        db.prepare('UPDATE players SET best_score = ? WHERE id = ?')
          .run(bestScore, player.id);
      }

      db.exec('COMMIT');
    } catch (txErr) {
      db.exec('ROLLBACK');
      throw txErr;
    }

    return res.status(201).json({
      message: 'Score saved successfully.',
      username: savedUsername,
      score,
      coins,
      best_score: bestScore,
      isNewBest,
    });
  } catch (err) {
    console.error('Error in POST /api/scores:', err);
    return res.status(500).json({ error: 'Database error while saving score.' });
  }
});

module.exports = router;

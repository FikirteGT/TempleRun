const path = require('path');
const { DatabaseSync } = require('node:sqlite');

// Open (or create) the SQLite database file in the backend folder
const dbPath = path.join(__dirname, 'temple_runner.db');
const db = new DatabaseSync(dbPath);

// Enable foreign key constraints
db.exec('PRAGMA foreign_keys = ON;');

// Automatically create tables if they do not exist
db.exec(`
  CREATE TABLE IF NOT EXISTS players (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    username TEXT UNIQUE NOT NULL,
    best_score INTEGER DEFAULT 0,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
  );

  CREATE TABLE IF NOT EXISTS game_scores (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    player_id INTEGER NOT NULL,
    score INTEGER NOT NULL,
    coins INTEGER NOT NULL,
    played_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (player_id) REFERENCES players(id)
  );
`);

// Helper: Validate and normalize a username
function validateUsername(username) {
  if (typeof username !== 'string') return null;
  const trimmed = username.trim();
  if (trimmed.length === 0 || trimmed.length > 20) return null;
  return trimmed;
}

// Helper: Find an existing player or create a new one
function getOrCreatePlayer(username) {
  const existing = db
    .prepare('SELECT id, username, best_score, created_at FROM players WHERE username = ?')
    .get(username);

  if (existing) {
    return existing;
  }

  const result = db
    .prepare('INSERT INTO players (username, best_score) VALUES (?, 0)')
    .run(username);

  return db
    .prepare('SELECT id, username, best_score, created_at FROM players WHERE id = ?')
    .get(result.lastInsertRowid);
}

module.exports = {
  db,
  validateUsername,
  getOrCreatePlayer,
};

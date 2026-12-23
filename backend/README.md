# Temple Runner Backend

Simple Node.js + Express + SQLite REST API for the **Temple Runner** React Native mobile game.

## Installation & Startup

```bash
cd backend
npm install
npm start
```

The server listens on `http://0.0.0.0:3000` so both your computer and a physical Android phone on the same Wi-Fi network can reach it.  
The SQLite database (`temple_runner.db`) and tables (`players`, `game_scores`) are created automatically on startup.

## Example Requests

### 1. Health Check
```bash
curl http://localhost:3000/api/health
```

### 2. Create or Retrieve Player
```bash
curl -X POST http://localhost:3000/api/players \
  -H "Content-Type: application/json" \
  -d "{\"username\":\"Runner1\"}"
```

### 3. Save Completed Game Score
```bash
curl -X POST http://localhost:3000/api/scores \
  -H "Content-Type: application/json" \
  -d "{\"username\":\"Runner1\",\"score\":1250,\"coins\":35}"
```

### 4. Get Top 10 Leaderboard
```bash
curl http://localhost:3000/api/leaderboard
```

### 5. Get Player's Personal Best
```bash
curl http://localhost:3000/api/players/Runner1/best
```

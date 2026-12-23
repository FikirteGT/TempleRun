# Temple Runner — 3D React Native + Node.js Class Project

A beginner-friendly **3D endless runner Android mobile game** built with **React Native, Expo, Three.js, React Three Fiber, and React Native Gesture Handler**, paired with a **Node.js + Express + SQLite** backend.

## Project Structure

```
d:\Temple_Run\
├── TempleRunner/                 # React Native (Expo) 3D mobile app
│   ├── App.js
│   ├── app.json
│   ├── package.json
│   └── src/
│       ├── constants/gameConfig.js
│       ├── styles/theme.js
│       ├── services/
│       │   ├── api.js            # Configurable backend URL + fetch() helpers
│       │   └── storage.js        # AsyncStorage offline personal best fallback
│       ├── hooks/
│       │   ├── useGameLoop.js    # Frame-independent 3D loop, collisions, coins
│       │   └── useSwipeControls.js
│       ├── components/
│       │   ├── GameScene.js      # Three.js / R3F Canvas + object pooling
│       │   ├── Environment.js    # Endless stone path, pillars, trees, fog
│       │   ├── Player.js         # Low-poly humanoid runner
│       │   ├── Obstacle.js       # Stone block, overhead barrier, pillar
│       │   ├── Coin.js           # Rotating 3D gold coins
│       │   ├── GameHUD.js
│       │   └── PauseOverlay.js
│       └── screens/
│           ├── MainMenuScreen.js
│           ├── GameScreen.js
│           ├── GameOverScreen.js
│           ├── LeaderboardScreen.js
│           └── HowToPlayScreen.js
│
├── backend/                      # Node.js + Express + SQLite API (Port 3000)
│   ├── server.js
│   ├── database.js
│   ├── package.json
│   ├── .gitignore
│   ├── README.md
│   └── routes/
│       ├── playerRoutes.js
│       ├── scoreRoutes.js
│       └── leaderboardRoutes.js
│
└── README.md
```

## 1. Running the Backend

```bash
cd d:\Temple_Run\backend
npm install
npm start
```
- Runs on `http://0.0.0.0:3000` (accessible on your local network).
- Automatically creates `temple_runner.db` with `players` and `game_scores` tables.

## 2. Running the Android App (`TempleRunner`)

```bash
cd d:\Temple_Run\TempleRunner
npm install
npx expo start
```

### Android Emulator vs. Physical Android Phone
1. **Android Emulator**:
   - Press `a` in the Expo terminal to open on the Android Emulator.
   - `src/services/api.js` is already set to `http://10.0.2.2:3000/api`, which maps to `localhost:3000` on your PC.
2. **Physical Android Phone (Same Wi-Fi)**:
   - Find your PC's local IP address by running `ipconfig` in PowerShell (look for **IPv4 Address**, e.g., `192.168.1.15`).
   - Open `TempleRunner/src/services/api.js` and update `API_BASE_URL` to:
     ```js
     export const API_BASE_URL = 'http://192.168.1.15:3000/api';
     ```
   - Ensure Windows Firewall allows Node.js on port `3000`.
   - Scan the QR code with **Expo Go**.  
   *(Note: If your device/SDK version hits a native GL mismatch in Expo Go, create an Expo development build with `npx expo run:android` or `eas build --profile development --platform android`.)*

## Gameplay Controls (Swipe)
- **Swipe Left / Right:** Switch lanes
- **Swipe Up:** Jump over Stone Blocks
- **Swipe Down:** Slide under Low Overhead Barriers
- **Pause:** Tap `⏸` near the top right

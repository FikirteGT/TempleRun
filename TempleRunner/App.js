import React, { useState, useCallback } from 'react';
import { StatusBar } from 'expo-status-bar';
import { View } from 'react-native';

import MainMenuScreen from './src/screens/MainMenuScreen';
import GameScreen from './src/screens/GameScreen';
import GameOverScreen from './src/screens/GameOverScreen';
import LeaderboardScreen from './src/screens/LeaderboardScreen';
import HowToPlayScreen from './src/screens/HowToPlayScreen';
import { registerPlayer } from './src/services/api';

export default function App() {
  // Primary game states: 'menu' | 'playing' | 'paused' | 'gameOver'
  const [gameState, setGameState] = useState('menu');
  // Sub-screens accessible from menu
  const [subScreen, setSubScreen] = useState(null); // null | 'leaderboard' | 'howToPlay'

  const [username, setUsername] = useState('Runner1');
  const [runId, setRunId] = useState(1);
  const [lastResult, setLastResult] = useState({ score: 0, coins: 0 });

  const startNewGame = useCallback(
    async (activeUsername) => {
      const name = (activeUsername || username).trim();
      registerPlayer(name); // Non-blocking player registration
      setRunId((prev) => prev + 1);
      setSubScreen(null);
      setGameState('playing');
    },
    [username]
  );

  const handleGameOver = useCallback((finalScore, collectedCoins) => {
    setLastResult({ score: finalScore, coins: collectedCoins });
    setGameState('gameOver');
  }, []);

  const handleMainMenu = useCallback(() => {
    setSubScreen(null);
    setGameState('menu');
  }, []);

  return (
    <View style={{ flex: 1 }}>
      <StatusBar style="light" />

      {gameState === 'menu' && subScreen === null && (
        <MainMenuScreen
          username={username}
          setUsername={setUsername}
          onPlay={startNewGame}
          onOpenLeaderboard={() => setSubScreen('leaderboard')}
          onOpenHowToPlay={() => setSubScreen('howToPlay')}
        />
      )}

      {gameState === 'menu' && subScreen === 'leaderboard' && (
        <LeaderboardScreen onBack={() => setSubScreen(null)} />
      )}

      {gameState === 'menu' && subScreen === 'howToPlay' && (
        <HowToPlayScreen onBack={() => setSubScreen(null)} />
      )}

      {(gameState === 'playing' || gameState === 'paused') && (
        <GameScreen
          key={runId}
          gameState={gameState}
          onPause={() => setGameState('paused')}
          onResume={() => setGameState('playing')}
          onGameOver={handleGameOver}
          onMainMenu={handleMainMenu}
        />
      )}

      {gameState === 'gameOver' && (
        <GameOverScreen
          username={username}
          finalScore={lastResult.score}
          collectedCoins={lastResult.coins}
          onPlayAgain={() => startNewGame(username)}
          onMainMenu={handleMainMenu}
        />
      )}
    </View>
  );
}

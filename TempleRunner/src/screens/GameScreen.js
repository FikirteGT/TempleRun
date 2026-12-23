import React, { useState, useEffect, useCallback } from 'react';
import { View, AppState, StyleSheet } from 'react-native';
import GameScene from '../components/GameScene';
import GameHUD from '../components/GameHUD';
import PauseOverlay from '../components/PauseOverlay';
import { useGameLoop } from '../hooks/useGameLoop';
import { useSwipeControls } from '../hooks/useSwipeControls';
import { GAME_CONFIG } from '../constants/gameConfig';

export default function GameScreen({
  gameState,
  onPause,
  onResume,
  onGameOver,
  onMainMenu,
}) {
  const [score, setScore] = useState(0);
  const [coins, setCoins] = useState(0);

  const isPlaying = gameState === 'playing';
  const isPaused = gameState === 'paused';

  const handleGameOver = useCallback(
    (finalScore, finalCoins) => {
      onGameOver(finalScore, finalCoins);
    },
    [onGameOver]
  );

  const {
    stateRef,
    resetGame,
    moveLeft,
    moveRight,
    jump,
    slide,
    step,
  } = useGameLoop({
    onScoreUpdate: setScore,
    onCoinUpdate: setCoins,
    onGameOver: handleGameOver,
  });

  // Pause automatically when the app goes into the background
  useEffect(() => {
    const subscription = AppState.addEventListener('change', (nextState) => {
      if (nextState !== 'active' && gameState === 'playing') {
        onPause();
      }
    });
    return () => subscription.remove();
  }, [gameState, onPause]);

  // Swipe controls using built-in PanResponder (disabled when paused or game over)
  const panResponder = useSwipeControls({
    enabled: isPlaying,
    onSwipeLeft: moveLeft,
    onSwipeRight: moveRight,
    onSwipeUp: jump,
    onSwipeDown: slide,
  });

  const handleRestart = () => {
    resetGame();
    onResume();
  };

  const speedMultiplier = stateRef.current.speed / GAME_CONFIG.INITIAL_SPEED;

  return (
    <View style={styles.container} {...panResponder.panHandlers}>
      <GameScene isPlaying={isPlaying} stateRef={stateRef} step={step} />

      <GameHUD
        score={score}
        coins={coins}
        speedMultiplier={speedMultiplier}
        onPause={onPause}
      />

      {isPaused && (
        <PauseOverlay
          onResume={onResume}
          onRestart={handleRestart}
          onMainMenu={onMainMenu}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#87CEEB',
  },
});

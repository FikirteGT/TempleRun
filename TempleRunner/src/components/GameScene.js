import React, { useState, useEffect, useRef } from 'react';
import { View, Dimensions, StyleSheet } from 'react-native';
import Environment from './Environment';
import Player from './Player';
import Obstacle from './Obstacle';
import Coin from './Coin';
import { GAME_CONFIG } from '../constants/gameConfig';

// 2.5D Temple Runner Scene: runs the frame-independent loop and renders Environment, Player, Obstacles, and Coins
export default function GameScene({ isPlaying, stateRef, step }) {
  const [size, setSize] = useState({
    width: Dimensions.get('window').width,
    height: Dimensions.get('window').height,
  });
  const [, setTick] = useState(0);
  const lastTimeRef = useRef(Date.now());

  useEffect(() => {
    if (!isPlaying) return;

    lastTimeRef.current = Date.now();
    let frameId;

    const loop = () => {
      const now = Date.now();
      const delta = Math.min(0.05, (now - lastTimeRef.current) / 1000);
      lastTimeRef.current = now;

      step(delta);
      setTick((t) => (t + 1) % 100000);
      frameId = requestAnimationFrame(loop);
    };

    frameId = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(frameId);
  }, [isPlaying, step]);

  const trackWidth = size.width;
  const trackHeight = size.height;
  const skyHeight = trackHeight * 0.16;
  const sideWidth = trackWidth * 0.11;
  const roadWidth = trackWidth - sideWidth * 2;
  const laneWidth = roadWidth / 3;

  // Map 3D Z [-75 .. 12] to screen Y [skyHeight .. trackHeight]
  // Player sits at z = 0, which maps to ~76% down the screen
  const zToScreenY = (z) => {
    const t = (z - GAME_CONFIG.SPAWN_Z) / (0 - GAME_CONFIG.SPAWN_Z);
    const playerScreenY = trackHeight * 0.76;
    return skyHeight + t * (playerScreenY - skyHeight);
  };

  // Map 3D X [-2.5 .. 2.5] to screen X inside the 3-lane pathway
  const xToScreenX = (x) => {
    const laneProgress = (x + 2.5) / 5; // 0 = left, 0.5 = center, 1 = right
    return sideWidth + laneWidth * 0.5 + laneProgress * (laneWidth * 2);
  };

  const s = stateRef.current;
  const playerScreenX = xToScreenX(s.playerX);
  const playerScreenY = zToScreenY(0);

  return (
    <View
      style={styles.container}
      onLayout={(e) => {
        const { width, height } = e.nativeEvent.layout;
        setSize({ width, height });
      }}
    >
      <Environment
        distance={s.distance}
        trackWidth={trackWidth}
        trackHeight={trackHeight}
      />

      {/* Obstacles */}
      {s.obstacles.map((obs) => {
        const screenY = zToScreenY(obs.z);
        if (screenY < skyHeight - 20 || screenY > trackHeight + 40) return null;
        const screenX = xToScreenX(obs.x);
        return (
          <View
            key={obs.id}
            style={[
              styles.itemWrapper,
              {
                left: screenX - 30,
                top: screenY - 24,
              },
            ]}
          >
            <Obstacle type={obs.type} />
          </View>
        );
      })}

      {/* Coins */}
      {s.coinItems.map((coin) => {
        if (coin.collected) return null;
        const screenY = zToScreenY(coin.z);
        if (screenY < skyHeight - 20 || screenY > trackHeight + 40) return null;
        const screenX = xToScreenX(coin.x);
        return (
          <View
            key={coin.id}
            style={[
              styles.itemWrapper,
              {
                left: screenX - 15,
                top: screenY - 15,
              },
            ]}
          >
            <Coin />
          </View>
        );
      })}

      {/* Explorer Player */}
      <View
        style={[
          styles.itemWrapper,
          {
            left: playerScreenX - 28,
            top: playerScreenY - 34,
          },
        ]}
      >
        <Player
          isJumping={s.isJumping}
          isSliding={s.isSliding}
          runCycle={s.runCycle}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    overflow: 'hidden',
  },
  itemWrapper: {
    position: 'absolute',
  },
});

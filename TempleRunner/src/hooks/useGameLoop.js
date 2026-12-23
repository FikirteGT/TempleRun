import { useRef, useCallback } from 'react';
import { GAME_CONFIG } from '../constants/gameConfig';

const OBSTACLE_TYPES = ['block', 'overhead', 'pillar'];

// Holds mutable gameplay state in refs so 3D animations run smoothly without re-rendering every frame
export function useGameLoop({ onScoreUpdate, onCoinUpdate, onGameOver }) {
  const stateRef = useRef({
    lane: 1, // 0 = left, 1 = center, 2 = right
    playerX: 0,
    playerY: 0,
    isJumping: false,
    jumpTimer: 0,
    isSliding: false,
    slideTimer: 0,
    runCycle: 0,
    speed: GAME_CONFIG.INITIAL_SPEED,
    score: 0,
    lastDisplayedScore: 0,
    coins: 0,
    distance: 0,
    spawnTimer: 0,
    nextId: 1,
    obstacles: [], // { id, type, lane, x, z, minY, maxY, halfWidth, halfDepth }
    coinItems: [], // { id, lane, x, y, z, collected }
  });

  const resetGame = useCallback(() => {
    const s = stateRef.current;
    s.lane = 1;
    s.playerX = GAME_CONFIG.LANE_POSITIONS[1];
    s.playerY = 0;
    s.isJumping = false;
    s.jumpTimer = 0;
    s.isSliding = false;
    s.slideTimer = 0;
    s.runCycle = 0;
    s.speed = GAME_CONFIG.INITIAL_SPEED;
    s.score = 0;
    s.lastDisplayedScore = 0;
    s.coins = 0;
    s.distance = 0;
    s.spawnTimer = 0;
    s.obstacles = [];
    s.coinItems = [];
    onScoreUpdate(0);
    onCoinUpdate(0);
  }, [onScoreUpdate, onCoinUpdate]);

  const moveLeft = useCallback(() => {
    const s = stateRef.current;
    if (s.lane > 0) s.lane -= 1;
  }, []);

  const moveRight = useCallback(() => {
    const s = stateRef.current;
    if (s.lane < 2) s.lane += 1;
  }, []);

  const jump = useCallback(() => {
    const s = stateRef.current;
    if (s.isJumping || s.isSliding) return;
    s.isJumping = true;
    s.jumpTimer = 0;
  }, []);

  const slide = useCallback(() => {
    const s = stateRef.current;
    if (s.isJumping || s.isSliding) return;
    s.isSliding = true;
    s.slideTimer = 0;
  }, []);

  // Spawn a wave of obstacles + coins while always leaving at least 1 safe lane
  const spawnWave = (s) => {
    const laneOrder = [0, 1, 2].sort(() => Math.random() - 0.5);
    const obstacleCount = Math.random() < 0.45 ? 2 : 1;

    for (let i = 0; i < obstacleCount; i++) {
      const lane = laneOrder[i];
      const type = OBSTACLE_TYPES[Math.floor(Math.random() * OBSTACLE_TYPES.length)];
      const x = GAME_CONFIG.LANE_POSITIONS[lane];

      let bounds = { minY: 0, maxY: 3.4, halfWidth: 0.7, halfDepth: 0.7 };
      if (type === 'block') {
        bounds = { minY: 0, maxY: 1.0, halfWidth: 0.85, halfDepth: 0.5 };
      } else if (type === 'overhead') {
        bounds = { minY: 1.2, maxY: 2.3, halfWidth: 0.9, halfDepth: 0.3 };
      }

      s.obstacles.push({
        id: s.nextId++,
        type,
        lane,
        x,
        z: GAME_CONFIG.SPAWN_Z,
        ...bounds,
      });
    }

    // Place a line of 3 golden coins in the guaranteed safe lane
    const safeLane = laneOrder[obstacleCount];
    const safeX = GAME_CONFIG.LANE_POSITIONS[safeLane];
    if (Math.random() < 0.85) {
      for (let i = 0; i < 3; i++) {
        s.coinItems.push({
          id: s.nextId++,
          lane: safeLane,
          x: safeX,
          y: 0.9,
          z: GAME_CONFIG.SPAWN_Z - i * GAME_CONFIG.COIN_SPACING,
          collected: false,
        });
      }
    }
  };

  // Frame-independent update step called from useFrame
  const step = useCallback(
    (delta) => {
      const s = stateRef.current;

      // 1. Speed & distance score
      s.speed = Math.min(
        GAME_CONFIG.MAX_SPEED,
        GAME_CONFIG.INITIAL_SPEED + s.score * GAME_CONFIG.SPEED_INCREMENT
      );
      const moveZ = s.speed * delta;
      s.distance += moveZ;
      s.score += moveZ * 1.2;

      const wholeScore = Math.floor(s.score);
      if (wholeScore !== s.lastDisplayedScore) {
        s.lastDisplayedScore = wholeScore;
        onScoreUpdate(wholeScore);
      }

      // 2. Smooth player lane, jump, slide, and running animation (scales with speed)
      const speedRatio = s.speed / GAME_CONFIG.INITIAL_SPEED;
      const targetX = GAME_CONFIG.LANE_POSITIONS[s.lane];
      s.playerX += (targetX - s.playerX) * Math.min(1, delta * (12 * speedRatio));

      if (s.isJumping) {
        s.jumpTimer += delta * Math.min(1.5, 0.9 + (speedRatio - 1) * 0.35);
        const progress = s.jumpTimer / GAME_CONFIG.JUMP_DURATION;
        if (progress >= 1) {
          s.isJumping = false;
          s.playerY = 0;
        } else {
          s.playerY = Math.sin(progress * Math.PI) * GAME_CONFIG.JUMP_HEIGHT;
        }
      }

      if (s.isSliding) {
        s.slideTimer += delta * Math.min(1.5, 0.9 + (speedRatio - 1) * 0.35);
        if (s.slideTimer >= GAME_CONFIG.SLIDE_DURATION) {
          s.isSliding = false;
        }
      }

      if (!s.isJumping && !s.isSliding) {
        s.runCycle += delta * (13 + (s.speed - GAME_CONFIG.INITIAL_SPEED) * 0.45);
      }

      // 3. Spawn obstacle/coin waves faster as speed increases
      const currentSpacing = Math.max(
        GAME_CONFIG.MIN_OBSTACLE_SPACING,
        GAME_CONFIG.OBSTACLE_SPACING - (s.speed - GAME_CONFIG.INITIAL_SPEED) * 0.025
      );
      s.spawnTimer += delta;
      if (s.spawnTimer >= currentSpacing) {
        s.spawnTimer = 0;
        spawnWave(s);
      }

      // 4. Move obstacles and check collisions
      for (let i = s.obstacles.length - 1; i >= 0; i--) {
        const obs = s.obstacles[i];
        obs.z += moveZ;

        const sameLane = s.lane === obs.lane;
        const inHitZone = Math.abs(obs.z) < 0.65;

        if (sameLane && inHitZone) {
          const clearedBlock = obs.type === 'block' && s.isJumping;
          const clearedOverhead = obs.type === 'overhead' && s.isSliding;

          if (!clearedBlock && !clearedOverhead) {
            onGameOver(Math.floor(s.score), s.coins);
            return;
          }
        }

        if (obs.z > GAME_CONFIG.DESPAWN_Z) {
          s.obstacles.splice(i, 1);
        }
      }

      // 5. Move coins and check collection
      for (let i = s.coinItems.length - 1; i >= 0; i--) {
        const coin = s.coinItems[i];
        coin.z += moveZ;

        const sameLane = s.lane === coin.lane;
        const inCollectZone = Math.abs(coin.z) < 1.1;

        if (!coin.collected && sameLane && inCollectZone) {
          coin.collected = true;
          s.coins += 1;
          onCoinUpdate(s.coins);
          s.coinItems.splice(i, 1);
          continue;
        }

        if (coin.z > GAME_CONFIG.DESPAWN_Z) {
          s.coinItems.splice(i, 1);
        }
      }
    },
    [onScoreUpdate, onCoinUpdate, onGameOver]
  );

  return {
    stateRef,
    resetGame,
    moveLeft,
    moveRight,
    jump,
    slide,
    step,
  };
}

// Central configuration for Temple Runner gameplay and 3D scene

export const GAME_CONFIG = {
  // Three running lanes: left (-2.5), center (0), right (+2.5)
  LANE_POSITIONS: [-2.5, 0, 2.5],

  // Speed settings (units per second)
  INITIAL_SPEED: 24,
  MAX_SPEED: 54,
  SPEED_INCREMENT: 0.03,

  // Jump and slide settings
  JUMP_HEIGHT: 2.1,
  JUMP_DURATION: 0.75,
  SLIDE_DURATION: 0.75,

  // Spawning settings
  OBSTACLE_SPACING: 1.05,     // Starting seconds between obstacle waves
  MIN_OBSTACLE_SPACING: 0.5,  // Fastest spawn interval at high speed
  COIN_SPACING: 2.2,      // Distance between coins in a line
  SPAWN_Z: -75,           // Distance ahead where obstacles/coins appear
  DESPAWN_Z: 12,          // Distance behind camera where objects are removed

  // Endless pathway segments
  SEGMENT_LENGTH: 12,
  SEGMENT_COUNT: 10,
};

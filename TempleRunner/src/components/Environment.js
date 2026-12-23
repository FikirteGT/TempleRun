import React from 'react';
import { View, StyleSheet } from 'react-native';

import { GAME_CONFIG } from '../constants/gameConfig';

// 2.5D Jungle Temple Environment: blue sky horizon, jungle trees, stone pillars, and 3-lane pathway
export default function Environment({ distance, trackWidth, trackHeight }) {
  const skyHeight = trackHeight * 0.16;
  const pixelsPerUnit = (trackHeight * 0.6) / Math.abs(GAME_CONFIG.SPAWN_Z);
  const scrollOffset = (distance * pixelsPerUnit) % 90;
  const sideWidth = trackWidth * 0.11;
  const roadWidth = trackWidth - sideWidth * 2;
  const laneWidth = roadWidth / 3;

  return (
    <View style={StyleSheet.absoluteFill}>
      {/* Blue Sky with warm horizon */}
      <View style={[styles.sky, { height: skyHeight }]}>
        <View style={styles.sun} />
        <View style={styles.horizonFog} />
      </View>

      {/* Jungle Ground & Pathway */}
      <View style={styles.groundArea}>
        {/* Left Jungle & Pillars */}
        <View style={[styles.sideJungle, { width: sideWidth }]}>
          {[0, 1, 2, 3, 4, 5, 6].map((idx) => {
            const topPos = ((idx * 90 + scrollOffset) % (trackHeight + 90)) - 60;
            return (
              <View key={`l-${idx}`} style={[styles.sceneryRow, { top: topPos }]}>
                <View style={styles.treeCanopy} />
                <View style={styles.stonePillar} />
              </View>
            );
          })}
        </View>

        {/* Ancient Stone 3-Lane Pathway */}
        <View style={[styles.pathway, { width: roadWidth }]}>
          {/* Lane Dividers */}
          <View style={[styles.laneDivider, { left: laneWidth }]} />
          <View style={[styles.laneDivider, { left: laneWidth * 2 }]} />

          {/* Scrolling Stone Blocks / Lines */}
          {[0, 1, 2, 3, 4, 5, 6, 7, 8].map((idx) => {
            const topPos = ((idx * 90 + scrollOffset) % (trackHeight + 90)) - 30;
            return <View key={`line-${idx}`} style={[styles.stoneLine, { top: topPos }]} />;
          })}
        </View>

        {/* Right Jungle & Pillars */}
        <View style={[styles.sideJungle, { width: sideWidth }]}>
          {[0, 1, 2, 3, 4, 5, 6].map((idx) => {
            const topPos = ((idx * 90 + scrollOffset) % (trackHeight + 90)) - 60;
            return (
              <View key={`r-${idx}`} style={[styles.sceneryRow, { top: topPos }]}>
                <View style={styles.stonePillar} />
                <View style={styles.treeCanopy} />
              </View>
            );
          })}
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  sky: {
    backgroundColor: '#87CEEB',
    justifyContent: 'flex-end',
    alignItems: 'center',
    overflow: 'hidden',
  },
  sun: {
    position: 'absolute',
    top: 22,
    right: 36,
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: '#FFF3B0',
    opacity: 0.9,
  },
  horizonFog: {
    width: '100%',
    height: 22,
    backgroundColor: 'rgba(200, 230, 210, 0.55)',
  },
  groundArea: {
    flex: 1,
    flexDirection: 'row',
    backgroundColor: '#2E5E2A',
  },
  sideJungle: {
    backgroundColor: '#2E5E2A',
    overflow: 'hidden',
  },
  sceneryRow: {
    position: 'absolute',
    left: 2,
    right: 2,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  treeCanopy: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: '#1E4D1B',
    borderWidth: 2,
    borderColor: '#3B7A37',
  },
  stonePillar: {
    width: 14,
    height: 22,
    backgroundColor: '#7C6A53',
    borderWidth: 1,
    borderColor: '#5C4E3D',
    borderRadius: 2,
  },
  pathway: {
    backgroundColor: '#8B7355',
    borderLeftWidth: 5,
    borderRightWidth: 5,
    borderColor: '#5C4E3D',
    overflow: 'hidden',
  },
  laneDivider: {
    position: 'absolute',
    top: 0,
    bottom: 0,
    width: 2,
    backgroundColor: '#6E5A42',
  },
  stoneLine: {
    position: 'absolute',
    left: 0,
    right: 0,
    height: 3,
    backgroundColor: 'rgba(60, 45, 30, 0.3)',
  },
});

import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { COLORS } from '../styles/theme';

// Minimal native HUD overlaid on top of the 3D gameplay screen
export default function GameHUD({ score, coins, speedMultiplier, onPause }) {
  return (
    <View style={styles.hud} pointerEvents="box-none">
      {/* Top Left: Current Score & Speed */}
      <View style={styles.leftBox} pointerEvents="none">
        <Text style={styles.label}>SCORE</Text>
        <Text style={styles.value}>{score}</Text>
        <Text style={styles.speedBadge}>{speedMultiplier.toFixed(1)}x SPEED</Text>
      </View>

      {/* Top Right: Coin Count + Pause Button */}
      <View style={styles.rightBox}>
        <View style={styles.coinRow} pointerEvents="none">
          <View style={styles.coinIcon}>
            <Text style={styles.coinSymbol}>$</Text>
          </View>
          <Text style={styles.value}>{coins}</Text>
        </View>

        <TouchableOpacity style={styles.pauseBtn} onPress={onPause}>
          <Text style={styles.pauseText}>⏸</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  hud: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    paddingTop: 46,
    paddingHorizontal: 20,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  leftBox: {
    alignItems: 'flex-start',
  },
  rightBox: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
  },
  coinRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  coinIcon: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: COLORS.gold,
    borderWidth: 2,
    borderColor: COLORS.goldDark,
    alignItems: 'center',
    justifyContent: 'center',
  },
  coinSymbol: {
    color: '#2B1A00',
    fontWeight: 'bold',
    fontSize: 13,
  },
  label: {
    color: COLORS.gold,
    fontSize: 11,
    fontWeight: 'bold',
    letterSpacing: 1.2,
    textShadowColor: 'rgba(0,0,0,0.85)',
    textShadowOffset: { width: 1, height: 1 },
    textShadowRadius: 3,
  },
  value: {
    color: COLORS.text,
    fontSize: 26,
    fontWeight: 'bold',
    textShadowColor: 'rgba(0,0,0,0.85)',
    textShadowOffset: { width: 1, height: 1 },
    textShadowRadius: 3,
  },
  pauseBtn: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(28, 21, 14, 0.8)',
    borderWidth: 2,
    borderColor: COLORS.gold,
    alignItems: 'center',
    justifyContent: 'center',
  },
  pauseText: {
    color: COLORS.text,
    fontSize: 16,
  },
  speedBadge: {
    color: COLORS.gold,
    fontSize: 12,
    fontWeight: 'bold',
    marginTop: 2,
    textShadowColor: 'rgba(0,0,0,0.85)',
    textShadowOffset: { width: 1, height: 1 },
    textShadowRadius: 3,
  },
});

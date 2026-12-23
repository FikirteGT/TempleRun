import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { COLORS, SHARED_STYLES } from '../styles/theme';

export default function PauseOverlay({ onResume, onRestart, onMainMenu }) {
  return (
    <View style={styles.overlay}>
      <View style={styles.card}>
        <Text style={styles.title}>GAME PAUSED</Text>

        <TouchableOpacity style={SHARED_STYLES.goldButton} onPress={onResume}>
          <Text style={SHARED_STYLES.goldButtonText}>RESUME</Text>
        </TouchableOpacity>

        <TouchableOpacity style={SHARED_STYLES.stoneButton} onPress={onRestart}>
          <Text style={SHARED_STYLES.stoneButtonText}>RESTART</Text>
        </TouchableOpacity>

        <TouchableOpacity style={SHARED_STYLES.stoneButton} onPress={onMainMenu}>
          <Text style={SHARED_STYLES.stoneButtonText}>MAIN MENU</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  overlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0, 0, 0, 0.72)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 24,
  },
  card: {
    width: '100%',
    maxWidth: 340,
    backgroundColor: COLORS.surface,
    borderRadius: 16,
    borderWidth: 2,
    borderColor: COLORS.goldDark,
    padding: 24,
  },
  title: {
    color: COLORS.gold,
    fontSize: 26,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 20,
    letterSpacing: 1.5,
  },
});

import React, { useEffect, useRef, useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { COLORS, SHARED_STYLES } from '../styles/theme';
import { saveScore } from '../services/api';
import { getLocalBest, saveLocalBest } from '../services/storage';

export default function GameOverScreen({
  username,
  finalScore,
  collectedCoins,
  onPlayAgain,
  onMainMenu,
}) {
  const [personalBest, setPersonalBest] = useState(finalScore);
  const [statusMsg, setStatusMsg] = useState('Saving score...');
  const hasSavedRef = useRef(false);

  // Save score once per completed game
  useEffect(() => {
    if (hasSavedRef.current) return;
    hasSavedRef.current = true;

    let isMounted = true;

    async function submitScore() {
      // Always update local AsyncStorage best as offline fallback
      const localBest = await saveLocalBest(username, finalScore);

      const result = await saveScore(username, finalScore, collectedCoins);
      if (!isMounted) return;

      if (result.ok) {
        const serverBest = result.data.best_score;
        const best = Math.max(localBest, serverBest);
        setPersonalBest(best);
        setStatusMsg(
          result.data.isNewBest
            ? 'New Personal Best saved to server!'
            : 'Score saved to leaderboard!'
        );
      } else {
        const storedBest = await getLocalBest(username);
        if (!isMounted) return;
        setPersonalBest(Math.max(storedBest, finalScore));
        setStatusMsg(result.error);
      }
    }

    submitScore();

    return () => {
      isMounted = false;
    };
  }, [username, finalScore, collectedCoins]);

  return (
    <View style={SHARED_STYLES.screenContainer}>
      <View style={styles.card}>
        <Text style={styles.title}>GAME OVER</Text>
        <Text style={styles.playerTag}>Explorer: {username}</Text>

        <View style={styles.statsBox}>
          <View style={styles.statRow}>
            <Text style={styles.statLabel}>Final Score</Text>
            <Text style={styles.statValue}>{finalScore}</Text>
          </View>
          <View style={styles.statRow}>
            <Text style={styles.statLabel}>Coins Collected</Text>
            <Text style={styles.statValue}>{collectedCoins}</Text>
          </View>
          <View style={styles.statRow}>
            <Text style={styles.statLabel}>Personal Best</Text>
            <Text style={styles.statValue}>{personalBest}</Text>
          </View>
        </View>

        <Text style={styles.statusText}>{statusMsg}</Text>

        <TouchableOpacity style={SHARED_STYLES.goldButton} onPress={onPlayAgain}>
          <Text style={SHARED_STYLES.goldButtonText}>PLAY AGAIN</Text>
        </TouchableOpacity>

        <TouchableOpacity style={SHARED_STYLES.stoneButton} onPress={onMainMenu}>
          <Text style={SHARED_STYLES.stoneButtonText}>MAIN MENU</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: COLORS.surface,
    borderRadius: 18,
    borderWidth: 3,
    borderColor: COLORS.goldDark,
    padding: 24,
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    color: COLORS.danger,
    textAlign: 'center',
    letterSpacing: 2,
    marginBottom: 4,
  },
  playerTag: {
    color: COLORS.textMuted,
    fontSize: 13,
    textAlign: 'center',
    marginBottom: 18,
  },
  statsBox: {
    backgroundColor: COLORS.surfaceDark,
    borderRadius: 12,
    padding: 16,
    marginBottom: 14,
  },
  statRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(255,255,255,0.08)',
  },
  statLabel: {
    color: COLORS.textSand,
    fontSize: 16,
  },
  statValue: {
    color: COLORS.gold,
    fontSize: 18,
    fontWeight: 'bold',
  },
  statusText: {
    color: COLORS.textMuted,
    fontSize: 12,
    textAlign: 'center',
    marginBottom: 18,
    minHeight: 16,
  },
});

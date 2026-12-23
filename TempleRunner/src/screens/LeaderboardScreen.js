import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  ActivityIndicator,
  StyleSheet,
} from 'react-native';
import { COLORS, SHARED_STYLES } from '../styles/theme';
import { getLeaderboard } from '../services/api';

export default function LeaderboardScreen({ onBack }) {
  const [rows, setRows] = useState([]);
  const [loading, setLoading] = useState(true);
  const [errorMsg, setErrorMsg] = useState('');

  useEffect(() => {
    let isMounted = true;

    async function fetchTop10() {
      setLoading(true);
      const result = await getLeaderboard();
      if (!isMounted) return;

      if (result.ok) {
        setRows(result.rows);
        setErrorMsg('');
      } else {
        setRows([]);
        setErrorMsg(result.error);
      }
      setLoading(false);
    }

    fetchTop10();
    return () => {
      isMounted = false;
    };
  }, []);

  const getRankColor = (rank) => {
    if (rank === 1) return COLORS.gold;
    if (rank === 2) return COLORS.silver;
    if (rank === 3) return COLORS.bronze;
    return COLORS.textSand;
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>LEADERBOARD</Text>
      <Text style={styles.subtitle}>Top 10 Temple Runners</Text>

      {loading ? (
        <View style={styles.centerBox}>
          <ActivityIndicator size="large" color={COLORS.gold} />
          <Text style={styles.infoText}>Loading leaderboard...</Text>
        </View>
      ) : errorMsg ? (
        <View style={styles.centerBox}>
          <Text style={styles.errorText}>{errorMsg}</Text>
        </View>
      ) : rows.length === 0 ? (
        <View style={styles.centerBox}>
          <Text style={styles.infoText}>No scores recorded yet. Be the first!</Text>
        </View>
      ) : (
        <FlatList
          data={rows}
          keyExtractor={(item) => `${item.rank}-${item.username}`}
          contentContainerStyle={styles.list}
          renderItem={({ item }) => {
            const rankColor = getRankColor(item.rank);
            return (
              <View
                style={[
                  styles.row,
                  item.rank <= 3 && { borderColor: rankColor },
                ]}
              >
                <Text style={[styles.rank, { color: rankColor }]}>
                  #{item.rank}
                </Text>
                <Text style={styles.username}>{item.username}</Text>
                <Text style={[styles.score, { color: rankColor }]}>
                  {item.best_score}
                </Text>
              </View>
            );
          }}
        />
      )}

      <TouchableOpacity style={SHARED_STYLES.goldButton} onPress={onBack}>
        <Text style={SHARED_STYLES.goldButtonText}>BACK</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
    paddingTop: 56,
    paddingHorizontal: 24,
    paddingBottom: 24,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: COLORS.gold,
    textAlign: 'center',
    letterSpacing: 1.5,
  },
  subtitle: {
    fontSize: 13,
    color: COLORS.textMuted,
    textAlign: 'center',
    marginTop: 4,
    marginBottom: 20,
  },
  centerBox: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 16,
  },
  infoText: {
    color: COLORS.textMuted,
    fontSize: 14,
    marginTop: 12,
    textAlign: 'center',
  },
  errorText: {
    color: COLORS.gold,
    fontSize: 15,
    textAlign: 'center',
    lineHeight: 22,
  },
  list: {
    paddingBottom: 16,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.surface,
    padding: 14,
    borderRadius: 12,
    marginBottom: 10,
    borderWidth: 2,
    borderColor: COLORS.border,
  },
  rank: {
    width: 42,
    fontSize: 18,
    fontWeight: 'bold',
  },
  username: {
    flex: 1,
    color: COLORS.text,
    fontSize: 16,
    fontWeight: '600',
  },
  score: {
    fontSize: 18,
    fontWeight: 'bold',
  },
});

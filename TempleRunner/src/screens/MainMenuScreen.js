import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { COLORS, SHARED_STYLES } from '../styles/theme';

export default function MainMenuScreen({
  username,
  setUsername,
  onPlay,
  onOpenLeaderboard,
  onOpenHowToPlay,
}) {
  const [errorMsg, setErrorMsg] = useState('');

  const handlePlayPress = () => {
    const trimmed = username.trim();
    if (!trimmed) {
      setErrorMsg('Please enter a username before playing.');
      return;
    }
    setErrorMsg('');
    setUsername(trimmed.slice(0, 20));
    onPlay(trimmed.slice(0, 20));
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <View style={styles.card}>
        <Text style={styles.templeBadge}>ANCIENT JUNGLE EXPEDITION</Text>
        <Text style={styles.title}>TEMPLE RUNNER</Text>
        <Text style={styles.subtitle}>
          Outrun the temple ruins, leap over stone blocks, and collect gold!
        </Text>

        {/* Username Input (required before starting) */}
        <View style={styles.inputBox}>
          <Text style={styles.inputLabel}>Explorer Username</Text>
          <TextInput
            style={styles.input}
            value={username}
            onChangeText={(text) => {
              setUsername(text);
              if (errorMsg) setErrorMsg('');
            }}
            placeholder="Enter username (1-20 chars)"
            placeholderTextColor={COLORS.textMuted}
            maxLength={20}
            autoCapitalize="none"
          />
          {errorMsg ? <Text style={styles.errorText}>{errorMsg}</Text> : null}
        </View>

        <TouchableOpacity style={SHARED_STYLES.goldButton} onPress={handlePlayPress}>
          <Text style={SHARED_STYLES.goldButtonText}>PLAY</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={SHARED_STYLES.stoneButton}
          onPress={onOpenLeaderboard}
        >
          <Text style={SHARED_STYLES.stoneButtonText}>LEADERBOARD</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={SHARED_STYLES.stoneButton}
          onPress={onOpenHowToPlay}
        >
          <Text style={SHARED_STYLES.stoneButtonText}>HOW TO PLAY</Text>
        </TouchableOpacity>
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
    justifyContent: 'center',
    padding: 24,
  },
  card: {
    backgroundColor: COLORS.surface,
    borderRadius: 18,
    borderWidth: 3,
    borderColor: COLORS.goldDark,
    padding: 24,
  },
  templeBadge: {
    color: COLORS.jungleGreen,
    backgroundColor: '#132414',
    alignSelf: 'center',
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 12,
    fontSize: 11,
    fontWeight: 'bold',
    letterSpacing: 1.2,
    marginBottom: 10,
    overflow: 'hidden',
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    color: COLORS.gold,
    textAlign: 'center',
    letterSpacing: 2,
    marginBottom: 8,
  },
  subtitle: {
    color: COLORS.textMuted,
    fontSize: 13,
    textAlign: 'center',
    marginBottom: 22,
    lineHeight: 19,
  },
  inputBox: {
    marginBottom: 18,
  },
  inputLabel: {
    color: COLORS.textSand,
    fontSize: 13,
    fontWeight: 'bold',
    marginBottom: 6,
  },
  input: {
    backgroundColor: COLORS.surfaceDark,
    color: COLORS.text,
    borderWidth: 2,
    borderColor: COLORS.border,
    borderRadius: 10,
    paddingHorizontal: 14,
    paddingVertical: 12,
    fontSize: 16,
  },
  errorText: {
    color: COLORS.danger,
    fontSize: 12,
    marginTop: 6,
  },
});

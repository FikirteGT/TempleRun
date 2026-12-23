import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { COLORS, SHARED_STYLES } from '../styles/theme';

const INSTRUCTIONS = [
  'Swipe left or right to change lanes.',
  'Swipe up to jump over stone blocks.',
  'Swipe down to slide under overhead barriers.',
  'Collect golden coins along the path.',
  'Avoid stone pillars by switching lanes.',
  'Run as far as possible to set a high score!',
];

export default function HowToPlayScreen({ onBack }) {
  return (
    <View style={SHARED_STYLES.screenContainer}>
      <View style={styles.card}>
        <Text style={styles.title}>HOW TO PLAY</Text>

        <View style={styles.list}>
          {INSTRUCTIONS.map((line, index) => (
            <View key={index} style={styles.item}>
              <Text style={styles.bullet}>•</Text>
              <Text style={styles.text}>{line}</Text>
            </View>
          ))}
        </View>

        <TouchableOpacity style={SHARED_STYLES.goldButton} onPress={onBack}>
          <Text style={SHARED_STYLES.goldButtonText}>BACK</Text>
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
    fontSize: 26,
    fontWeight: 'bold',
    color: COLORS.gold,
    textAlign: 'center',
    letterSpacing: 1.5,
    marginBottom: 20,
  },
  list: {
    marginBottom: 20,
  },
  item: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 12,
  },
  bullet: {
    color: COLORS.gold,
    fontSize: 18,
    marginRight: 10,
    lineHeight: 22,
  },
  text: {
    flex: 1,
    color: COLORS.textSand,
    fontSize: 15,
    lineHeight: 22,
  },
});

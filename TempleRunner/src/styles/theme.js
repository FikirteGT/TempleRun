import { StyleSheet } from 'react-native';

export const COLORS = {
  background: '#162015',      // Deep jungle night
  surface: '#2C2218',         // Ancient brown stone
  surfaceDark: '#1C150E',     // Dark stone input/card
  border: '#6E563B',          // Carved stone border
  gold: '#FFD700',            // Temple gold
  goldDark: '#B8860B',        // Darker gold
  silver: '#C0C0C0',          // 2nd place silver
  bronze: '#CD7F32',          // 3rd place bronze
  jungleGreen: '#2E7D32',     // Jungle accent
  danger: '#E53935',          // Game over red
  text: '#FFFFFF',
  textSand: '#E8DCC4',
  textMuted: '#B8C4B2',
};

export const SHARED_STYLES = StyleSheet.create({
  screenContainer: {
    flex: 1,
    backgroundColor: COLORS.background,
    padding: 24,
    justifyContent: 'center',
  },
  goldButton: {
    backgroundColor: COLORS.gold,
    paddingVertical: 15,
    borderRadius: 12,
    alignItems: 'center',
    marginBottom: 12,
    borderWidth: 2,
    borderColor: COLORS.goldDark,
  },
  goldButtonText: {
    color: '#2B1A00',
    fontSize: 18,
    fontWeight: 'bold',
    letterSpacing: 1,
  },
  stoneButton: {
    backgroundColor: COLORS.surface,
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: 'center',
    marginBottom: 12,
    borderWidth: 2,
    borderColor: COLORS.border,
  },
  stoneButtonText: {
    color: COLORS.textSand,
    fontSize: 16,
    fontWeight: 'bold',
    letterSpacing: 0.8,
  },
});

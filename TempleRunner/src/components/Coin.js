import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { COLORS } from '../styles/theme';

// Golden 2D Coin
export default function Coin() {
  return (
    <View style={styles.coin}>
      <Text style={styles.symbol}>$</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  coin: {
    width: 30,
    height: 30,
    borderRadius: 15,
    backgroundColor: COLORS.gold,
    borderWidth: 3,
    borderColor: COLORS.goldDark,
    alignItems: 'center',
    justifyContent: 'center',
  },
  symbol: {
    color: '#5C3D00',
    fontWeight: 'bold',
    fontSize: 15,
  },
});

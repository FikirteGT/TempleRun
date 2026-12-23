import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

// Three obstacle types:
// - 'block': Stone block (Jump over)
// - 'overhead': Low overhead barrier (Slide under)
// - 'pillar': Tall stone pillar (Switch lanes)
export default function Obstacle({ type }) {
  if (type === 'block') {
    return (
      <View style={[styles.box, styles.stoneBlock]}>
        <Text style={styles.label}>JUMP</Text>
      </View>
    );
  }

  if (type === 'overhead') {
    return (
      <View style={styles.overheadWrapper}>
        <View style={styles.overheadBar}>
          <Text style={styles.label}>SLIDE</Text>
        </View>
        <View style={styles.postsRow}>
          <View style={styles.post} />
          <View style={styles.post} />
        </View>
      </View>
    );
  }

  return (
    <View style={[styles.box, styles.pillar]}>
      <Text style={styles.label}>DODGE</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  box: {
    width: 60,
    height: 46,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
  },
  stoneBlock: {
    backgroundColor: '#A67C52',
    borderColor: '#D4B08C',
  },
  pillar: {
    height: 64,
    backgroundColor: '#5C4E3D',
    borderColor: '#8B7355',
  },
  overheadWrapper: {
    width: 64,
    height: 48,
    alignItems: 'center',
  },
  overheadBar: {
    width: 64,
    height: 22,
    backgroundColor: '#C44536',
    borderWidth: 2,
    borderColor: '#F59E0B',
    borderRadius: 4,
    alignItems: 'center',
    justifyContent: 'center',
  },
  postsRow: {
    width: 58,
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  post: {
    width: 8,
    height: 24,
    backgroundColor: '#6B4F35',
  },
  label: {
    color: '#FFFFFF',
    fontSize: 10,
    fontWeight: 'bold',
    letterSpacing: 0.5,
  },
});

import React from 'react';
import { View, StyleSheet } from 'react-native';

// 2D Male Explorer character with short hair, brown/orange shirt, dark trousers, and animated limbs
export default function Player({ isJumping, isSliding, runCycle }) {
  const swing = !isJumping && !isSliding ? Math.sin(runCycle) * 7 : 0;

  return (
    <View style={styles.container}>
      {/* Ground Shadow */}
      <View style={[styles.shadow, isJumping && styles.shadowJump]} />

      {/* Explorer Body */}
      <View
        style={[
          styles.bodyWrapper,
          isJumping && styles.jumpPose,
          isSliding && styles.slidePose,
        ]}
      >
        {/* Head + Short Hair */}
        <View style={styles.headWrapper}>
          <View style={styles.hairTop} />
          <View style={styles.head} />
        </View>

        {/* Torso & Arms */}
        <View style={styles.upperRow}>
          <View style={[styles.arm, { transform: [{ translateY: swing }] }]} />
          <View style={styles.torso} />
          <View style={[styles.arm, { transform: [{ translateY: -swing }] }]} />
        </View>

        {/* Legs (Dark Trousers) */}
        <View style={styles.legsRow}>
          <View style={[styles.leg, { transform: [{ translateY: -swing }] }]} />
          <View style={[styles.leg, { transform: [{ translateY: swing }] }]} />
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: 56,
    height: 68,
    alignItems: 'center',
    justifyContent: 'flex-end',
  },
  shadow: {
    position: 'absolute',
    bottom: 2,
    width: 38,
    height: 10,
    borderRadius: 19,
    backgroundColor: 'rgba(0, 0, 0, 0.4)',
  },
  shadowJump: {
    width: 22,
    height: 6,
    opacity: 0.25,
  },
  bodyWrapper: {
    alignItems: 'center',
    marginBottom: 6,
  },
  jumpPose: {
    transform: [{ translateY: -26 }, { scale: 1.15 }],
  },
  slidePose: {
    transform: [{ translateY: 10 }, { scaleY: 0.55 }],
  },
  headWrapper: {
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 2,
  },
  hairTop: {
    position: 'absolute',
    top: -2,
    width: 19,
    height: 8,
    borderTopLeftRadius: 8,
    borderTopRightRadius: 8,
    backgroundColor: '#3B2314',
    zIndex: 2,
  },
  head: {
    width: 18,
    height: 18,
    borderRadius: 9,
    backgroundColor: '#F1C27D',
    borderWidth: 2,
    borderColor: '#5C3A21',
    zIndex: 1,
  },
  upperRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 2,
  },
  torso: {
    width: 24,
    height: 22,
    borderRadius: 4,
    backgroundColor: '#C86428',
    borderWidth: 1,
    borderColor: '#8B3E12',
  },
  arm: {
    width: 7,
    height: 18,
    borderRadius: 3,
    backgroundColor: '#C86428',
  },
  legsRow: {
    flexDirection: 'row',
    gap: 6,
    marginTop: 1,
  },
  leg: {
    width: 8,
    height: 18,
    borderRadius: 3,
    backgroundColor: '#3B2B1D',
  },
});

import { useMemo, useRef } from 'react';
import { PanResponder } from 'react-native';

const MIN_SWIPE_DISTANCE = 25;

// Detects swipe left, right, up, and down using built-in PanResponder (works in Expo Go)
export function useSwipeControls({
  enabled,
  onSwipeLeft,
  onSwipeRight,
  onSwipeUp,
  onSwipeDown,
}) {
  const callbacksRef = useRef({
    enabled,
    onSwipeLeft,
    onSwipeRight,
    onSwipeUp,
    onSwipeDown,
  });
  callbacksRef.current = {
    enabled,
    onSwipeLeft,
    onSwipeRight,
    onSwipeUp,
    onSwipeDown,
  };

  const handledRef = useRef(false);

  return useMemo(() => {
    return PanResponder.create({
      onStartShouldSetPanResponder: () => callbacksRef.current.enabled,
      onMoveShouldSetPanResponder: (_, gesture) =>
        callbacksRef.current.enabled &&
        (Math.abs(gesture.dx) > 10 || Math.abs(gesture.dy) > 10),
      onPanResponderGrant: () => {
        handledRef.current = false;
      },
      onPanResponderMove: (_, gesture) => {
        const { enabled: isEnabled, onSwipeLeft: left, onSwipeRight: right, onSwipeUp: up, onSwipeDown: down } =
          callbacksRef.current;

        if (!isEnabled || handledRef.current) return;

        const { dx, dy } = gesture;
        if (Math.abs(dx) < MIN_SWIPE_DISTANCE && Math.abs(dy) < MIN_SWIPE_DISTANCE) {
          return;
        }

        handledRef.current = true;

        if (Math.abs(dx) > Math.abs(dy)) {
          if (dx > 0) right();
          else left();
        } else {
          if (dy < 0) up();
          else down();
        }
      },
    });
  }, []);
}

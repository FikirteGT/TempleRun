import AsyncStorage from '@react-native-async-storage/async-storage';

const STORAGE_KEY_PREFIX = '@temple_runner_best_';

// Get locally stored personal best when backend is offline
export async function getLocalBest(username) {
  try {
    const raw = await AsyncStorage.getItem(`${STORAGE_KEY_PREFIX}${username}`);
    return raw ? parseInt(raw, 10) || 0 : 0;
  } catch (error) {
    return 0;
  }
}

// Save personal best locally if the new score is higher
export async function saveLocalBest(username, score) {
  try {
    const currentBest = await getLocalBest(username);
    const nextBest = Math.max(currentBest, score);
    await AsyncStorage.setItem(
      `${STORAGE_KEY_PREFIX}${username}`,
      String(nextBest)
    );
    return nextBest;
  } catch (error) {
    return score;
  }
}

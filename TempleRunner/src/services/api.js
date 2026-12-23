// Backend base URL configured in one place.
// - Android Emulator: use http://10.0.2.2:3000/api
// - Physical Android Phone on same Wi-Fi: replace with your PC's local IP, e.g. http://192.168.1.10:3000/api
export const API_BASE_URL = 'http://10.0.2.2:3000/api';

// Check whether the backend is running
export async function checkHealth() {
  try {
    const response = await fetch(`${API_BASE_URL}/health`);
    if (!response.ok) return false;
    const data = await response.json();
    return data.status === 'ok';
  } catch (error) {
    return false;
  }
}

// Create or retrieve a player by username
export async function registerPlayer(username) {
  try {
    const response = await fetch(`${API_BASE_URL}/players`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ username }),
    });
    if (!response.ok) return null;
    return await response.json();
  } catch (error) {
    return null;
  }
}

// Save a completed game score
export async function saveScore(username, score, coins) {
  try {
    const response = await fetch(`${API_BASE_URL}/scores`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ username, score, coins }),
    });
    if (!response.ok) {
      return { ok: false, error: 'Server could not save score.' };
    }
    const data = await response.json();
    return { ok: true, data };
  } catch (error) {
    return {
      ok: false,
      error: 'Backend offline. Personal best saved locally on this device.',
    };
  }
}

// Retrieve the top 10 players
export async function getLeaderboard() {
  try {
    const response = await fetch(`${API_BASE_URL}/leaderboard`);
    if (!response.ok) {
      return { ok: false, rows: [], error: 'Failed to load leaderboard.' };
    }
    const rows = await response.json();
    return { ok: true, rows };
  } catch (error) {
    return {
      ok: false,
      rows: [],
      error: 'Backend is unavailable. Make sure the server is running on port 3000.',
    };
  }
}

// Retrieve a player's personal best score
export async function getPersonalBest(username) {
  try {
    const response = await fetch(
      `${API_BASE_URL}/players/${encodeURIComponent(username)}/best`
    );
    if (!response.ok) return null;
    return await response.json();
  } catch (error) {
    return null;
  }
}

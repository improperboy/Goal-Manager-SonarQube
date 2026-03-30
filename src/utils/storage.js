// LocalStorage utility functions

const STORAGE_KEY = 'goals_manager';
const DARK_MODE_KEY = 'darkMode';

/**
 * Log error with context
 * @param {string} context - Description of the operation that failed
 * @param {Error} error - The error that occurred
 */
const logError = (context, error) => {
  // In production, this could be sent to a logging service
  // For now, we use a custom logger that can be easily replaced
  if (process.env.NODE_ENV !== 'production') {
    // eslint-disable-next-line no-console
    console.error(`Storage Error - ${context}:`, error);
  }
};

export const getGoalsFromStorage = () => {
  try {
    const goals = localStorage.getItem(STORAGE_KEY);
    return goals ? JSON.parse(goals) : [];
  } catch (error) {
    logError('Error reading goals from localStorage', error);
    return [];
  }
};

export const saveGoalsToStorage = (goals) => {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(goals));
  } catch (error) {
    logError('Error writing goals to localStorage', error);
  }
};

export const getDarkModePreference = () => {
  try {
    const darkMode = localStorage.getItem(DARK_MODE_KEY);
    if (darkMode === null) {
      // Check system preference
      return globalThis.matchMedia('(prefers-color-scheme: dark)').matches;
    }
    return darkMode === 'true';
  } catch (error) {
    logError('Error reading dark mode preference', error);
    return false;
  }
};

export const saveDarkModePreference = (isDark) => {
  try {
    localStorage.setItem(DARK_MODE_KEY, String(isDark));
  } catch (error) {
    logError('Error saving dark mode preference', error);
  }
};

export const generateId = () => {
  return crypto.randomUUID();
};

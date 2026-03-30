// LocalStorage utility functions

const STORAGE_KEY = 'goals_manager';

export const getGoalsFromStorage = () => {
  try {
    const goals = localStorage.getItem(STORAGE_KEY);
    return goals ? JSON.parse(goals) : [];
  } catch (error) {
    console.error('Error reading from localStorage:', error);
    return [];
  }
};

export const saveGoalsToStorage = (goals) => {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(goals));
  } catch (error) {
    console.error('Error writing to localStorage:', error);
  }
};

export const getDarkModePreference = () => {
  try {
    const darkMode = localStorage.getItem('darkMode');
    if (darkMode === null) {
      // Check system preference
      return window.matchMedia('(prefers-color-scheme: dark)').matches;
    }
    return darkMode === 'true';
  } catch (error) {
    console.error('Error reading dark mode preference:', error);
    return false;
  }
};

export const saveDarkModePreference = (isDark) => {
  try {
    localStorage.setItem('darkMode', isDark.toString());
  } catch (error) {
    console.error('Error saving dark mode preference:', error);
  }
};

export const generateId = () => {
  return Date.now().toString(36) + Math.random().toString(36).substr(2);
};

import {
  getGoalsFromStorage,
  saveGoalsToStorage,
  getDarkModePreference,
  saveDarkModePreference,
} from '../../utils/storage';

describe('storage utils (TS)', () => {
  test('persists and restores goals', () => {
    // Arrange
    const goals = [{ id: '1', title: 'Type goal', completed: false }];

    // Act
    saveGoalsToStorage(goals);
    const loaded = getGoalsFromStorage();

    // Assert
    expect(window.localStorage.setItem).toHaveBeenCalledWith('goals_manager', JSON.stringify(goals));
    expect(loaded).toEqual(goals);
  });

  test('returns [] for malformed storage payload', () => {
    // Arrange
    window.localStorage.setItem('goals_manager', 'malformed-json');

    // Act
    const loaded = getGoalsFromStorage();

    // Assert
    expect(loaded).toEqual([]);
  });

  test('persists dark mode setting', () => {
    // Arrange + Act
    saveDarkModePreference(false);
    const darkMode = getDarkModePreference();

    // Assert
    expect(window.localStorage.setItem).toHaveBeenCalledWith('darkMode', 'false');
    expect(darkMode).toBe(false);
  });
});

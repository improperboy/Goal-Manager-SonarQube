import {
  getGoalsFromStorage,
  saveGoalsToStorage,
  getDarkModePreference,
  saveDarkModePreference,
  generateId,
} from '../../utils/storage';

describe('storage utils (JS)', () => {
  test('saves and loads goals from localStorage', () => {
    // Arrange
    const goals = [{ id: '1', title: 'Persist me', completed: false }];

    // Act
    saveGoalsToStorage(goals);
    const loaded = getGoalsFromStorage();

    // Assert
    expect(window.localStorage.setItem).toHaveBeenCalledWith('goals_manager', JSON.stringify(goals));
    expect(loaded).toEqual(goals);
  });

  test('returns empty array when localStorage value is invalid', () => {
    // Arrange
    window.localStorage.setItem('goals_manager', 'not-json');

    // Act
    const loaded = getGoalsFromStorage();

    // Assert
    expect(loaded).toEqual([]);
  });

  test('saves and reads dark mode preference', () => {
    // Arrange + Act
    saveDarkModePreference(true);
    const value = getDarkModePreference();

    // Assert
    expect(window.localStorage.setItem).toHaveBeenCalledWith('darkMode', 'true');
    expect(value).toBe(true);
  });

  test('uses matchMedia when dark mode preference is missing', () => {
    // Arrange
    window.localStorage.getItem.mockImplementation((key) => {
      if (key === 'darkMode') return null;
      return null;
    });
    window.matchMedia.mockImplementation(() => ({
      matches: true,
      media: '(prefers-color-scheme: dark)',
      onchange: null,
      addListener: jest.fn(),
      removeListener: jest.fn(),
      addEventListener: jest.fn(),
      removeEventListener: jest.fn(),
      dispatchEvent: jest.fn(),
    }));

    // Act
    const value = getDarkModePreference();

    // Assert
    expect(value).toBe(true);
  });

  test('handles read/write errors gracefully', () => {
    // Arrange
    const consoleSpy = jest.spyOn(console, 'error').mockImplementation(() => {});
    window.localStorage.getItem.mockImplementation(() => {
      throw new Error('read failed');
    });
    window.localStorage.setItem.mockImplementation(() => {
      throw new Error('write failed');
    });

    // Act
    const goals = getGoalsFromStorage();
    const dark = getDarkModePreference();
    saveGoalsToStorage([{ id: 'x' }]);
    saveDarkModePreference(true);

    // Assert
    expect(goals).toEqual([]);
    expect(dark).toBe(false);
    expect(consoleSpy).toHaveBeenCalled();

    consoleSpy.mockRestore();
  });

  test('generates unique-looking ids', () => {
    // Arrange + Act
    const id1 = generateId();
    const id2 = generateId();

    // Assert
    expect(typeof id1).toBe('string');
    expect(id1.length).toBeGreaterThan(5);
    expect(id1).not.toEqual(id2);
  });
});

import userEvent from '@testing-library/user-event';
import App from '../../App';
import { render, screen, within } from '../utils/test-utils';

jest.mock('../../utils/storage', () => ({
  getGoalsFromStorage: jest.fn(),
  saveGoalsToStorage: jest.fn(),
  generateId: jest.fn(),
  getDarkModePreference: jest.fn(),
  saveDarkModePreference: jest.fn(),
}));

import {
  getGoalsFromStorage,
  saveGoalsToStorage,
  generateId,
  getDarkModePreference,
  saveDarkModePreference,
} from '../../utils/storage';

describe('App Integration', () => {
  beforeEach(() => {
    getGoalsFromStorage.mockReturnValue([]);
    getDarkModePreference.mockReturnValue(false);
    generateId.mockReturnValue('generated-id-1');
  });

  const addGoal = async (user, { title, description = '', dueDate = '' }) => {
    await user.click(screen.getByRole('button', { name: /new goal/i }));
    await user.type(screen.getByPlaceholderText(/learn react/i), title);

    if (description) {
      await user.type(screen.getByPlaceholderText(/optional details/i), description);
    }

    if (dueDate) {
      await user.type(screen.getByLabelText(/due date/i), dueDate);
    }

    await user.click(screen.getByRole('button', { name: /^add goal$/i }));
  };

  test('loads initial state and shows empty screen', () => {
    // Arrange + Act
    render(<App />);

    // Assert
    expect(getGoalsFromStorage).toHaveBeenCalledTimes(1);
    expect(screen.getByText(/no goals yet!/i)).toBeInTheDocument();
    expect(saveGoalsToStorage).toHaveBeenCalledWith([]);
  });

  test('full user flow: add, edit, complete, filter, delete', async () => {
    // Arrange
    const user = userEvent.setup();
    render(<App />);

    // Act - Add
    await addGoal(user, {
      title: 'Learn Testing',
      description: 'Master RTL',
      dueDate: '2099-12-31',
    });

    // Assert - Added
    expect(screen.getByText('Learn Testing')).toBeInTheDocument();

    // Act - Edit
    await user.click(screen.getByTitle(/edit goal/i));
    const titleInput = screen.getByPlaceholderText(/learn react/i);
    await user.clear(titleInput);
    await user.type(titleInput, 'Learn Advanced Testing');
    await user.click(screen.getByRole('button', { name: /update goal/i }));

    // Assert - Edited
    expect(screen.getByText('Learn Advanced Testing')).toBeInTheDocument();

    // Act - Mark complete
    const heading = screen.getByRole('heading', { name: /learn advanced testing/i });
    const card = heading.closest('.card');
    const completeButton = within(card).getAllByRole('button')[0];
    await user.click(completeButton);

    // Assert - Completed
    expect(screen.getByText(/^✓ Completed$/i)).toBeInTheDocument();

    // Act - Filter completed
    await user.click(screen.getByRole('button', { name: /completed/i }));

    // Assert - Filter
    expect(screen.getByText('Learn Advanced Testing')).toBeInTheDocument();

    // Act - Delete
    await user.click(screen.getByTitle(/delete goal/i));

    // Assert - Deleted
    expect(screen.queryByText('Learn Advanced Testing')).not.toBeInTheDocument();
  });

  test('allows duplicate goals and handles long text input', async () => {
    // Arrange
    const user = userEvent.setup();
    generateId.mockReturnValueOnce('id-1').mockReturnValueOnce('id-2');
    render(<App />);
    const longTitle = 'A'.repeat(250);

    // Act
    await addGoal(user, { title: longTitle });
    await addGoal(user, { title: longTitle });

    // Assert
    expect(screen.getAllByText(longTitle)).toHaveLength(2);
  });

  test('applies dark mode from persisted preference and toggles theme', async () => {
    // Arrange
    const user = userEvent.setup();
    getDarkModePreference.mockReturnValue(true);
    render(<App />);

    // Assert initial persisted mode
    expect(document.documentElement.classList.contains('dark')).toBe(true);

    // Act
    await user.click(screen.getByTitle(/switch to light mode/i));

    // Assert
    expect(saveDarkModePreference).toHaveBeenCalledWith(false);
    expect(document.documentElement.classList.contains('dark')).toBe(false);
  });

  test('can open form and close it using cancel action', async () => {
    // Arrange
    const user = userEvent.setup();
    render(<App />);

    // Act
    await user.click(screen.getByRole('button', { name: /new goal/i }));
    expect(screen.getByRole('heading', { name: /add new goal/i })).toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: /cancel/i }));

    // Assert
    expect(screen.queryByRole('heading', { name: /add new goal/i })).not.toBeInTheDocument();
  });

  test('clears all goals and resets filter to all', async () => {
    // Arrange
    const user = userEvent.setup();
    generateId.mockReturnValue('clear-id');
    render(<App />);
    await addGoal(user, { title: 'Clear Me' });
    await user.click(screen.getByRole('button', { name: /completed/i }));

    // Act
    await user.click(screen.getByTitle(/clear all goals/i));

    // Assert
    expect(screen.getByText(/no goals yet!/i)).toBeInTheDocument();
    expect(screen.queryByRole('button', { name: /pending/i })).not.toBeInTheDocument();
  });

  test('does not delete goal when confirmation is cancelled', async () => {
    // Arrange
    const user = userEvent.setup();
    global.confirm = jest.fn(() => false);
    render(<App />);
    await addGoal(user, { title: 'Do Not Delete' });

    // Act
    await user.click(screen.getByTitle(/delete goal/i));

    // Assert
    expect(screen.getByText('Do Not Delete')).toBeInTheDocument();
  });

  test('deletes a goal when confirmation is accepted', async () => {
    // Arrange
    const user = userEvent.setup();
    global.confirm = jest.fn(() => true);
    render(<App />);
    await addGoal(user, { title: 'Delete Me' });

    // Act
    await user.click(screen.getByTitle(/delete goal/i));

    // Assert
    expect(screen.queryByText('Delete Me')).not.toBeInTheDocument();
  });

  test('toggles dark mode from light to dark', async () => {
    // Arrange
    const user = userEvent.setup();
    getDarkModePreference.mockReturnValue(false);
    render(<App />);

    // Act
    await user.click(screen.getByTitle(/switch to dark mode/i));

    // Assert
    expect(saveDarkModePreference).toHaveBeenCalledWith(true);
    expect(document.documentElement.classList.contains('dark')).toBe(true);
  });

  test('renders snapshot for no-goals state', () => {
    // Arrange + Act
    const { container } = render(<App />);

    // Assert
    expect(container.firstChild).toMatchSnapshot();
  });
});

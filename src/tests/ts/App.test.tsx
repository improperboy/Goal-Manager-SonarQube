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
} from '../../utils/storage';

describe('App Integration (TypeScript)', () => {
  beforeEach(() => {
    (getGoalsFromStorage as jest.Mock).mockReturnValue([]);
    (getDarkModePreference as jest.Mock).mockReturnValue(false);
    (generateId as jest.Mock).mockReturnValue('generated-id-ts-1');
  });

  const addGoal = async (
    user: ReturnType<typeof userEvent.setup>,
    input: { title: string; description?: string; dueDate?: string },
  ) => {
    await user.click(screen.getByRole('button', { name: /new goal/i }));
    await user.type(screen.getByPlaceholderText(/learn react/i), input.title);

    if (input.description) {
      await user.type(screen.getByPlaceholderText(/optional details/i), input.description);
    }

    if (input.dueDate) {
      await user.type(screen.getByLabelText(/due date/i), input.dueDate);
    }

    await user.click(screen.getByRole('button', { name: /^add goal$/i }));
  };

  test('loads from storage and renders empty state', () => {
    // Arrange + Act
    render(<App />);

    // Assert
    expect(getGoalsFromStorage).toHaveBeenCalledTimes(1);
    expect(screen.getByText(/no goals yet!/i)).toBeInTheDocument();
    expect(saveGoalsToStorage).toHaveBeenCalledWith([]);
  });

  test('supports add, edit, complete, filter, and delete flow', async () => {
    // Arrange
    const user = userEvent.setup();
    render(<App />);

    // Act - Add
    await addGoal(user, {
      title: 'Type-safe Tests',
      description: 'Cover TS path',
      dueDate: '2099-10-10',
    });

    // Assert - Added
    expect(screen.getByText('Type-safe Tests')).toBeInTheDocument();

    // Act - Edit
    await user.click(screen.getByTitle(/edit goal/i));
    const titleInput = screen.getByPlaceholderText(/learn react/i);
    await user.clear(titleInput);
    await user.type(titleInput, 'Type-safe Tests Updated');
    await user.click(screen.getByRole('button', { name: /update goal/i }));

    // Assert - Edited
    expect(screen.getByText('Type-safe Tests Updated')).toBeInTheDocument();

    // Act - Complete
    const heading = screen.getByRole('heading', { name: /type-safe tests updated/i });
    const card = heading.closest('.card');
    expect(card).not.toBeNull();
    const completeButton = within(card as HTMLElement).getAllByRole('button')[0];
    await user.click(completeButton);

    // Assert - Completed
    expect(screen.getByText(/^✓ Completed$/i)).toBeInTheDocument();

    // Act - Filter
    await user.click(screen.getByRole('button', { name: /completed/i }));

    // Assert - Filtered
    expect(screen.getByText('Type-safe Tests Updated')).toBeInTheDocument();

    // Act - Delete
    await user.click(screen.getByTitle(/delete goal/i));

    // Assert - Deleted
    expect(screen.queryByText('Type-safe Tests Updated')).not.toBeInTheDocument();
  });

  test('allows duplicate goals', async () => {
    // Arrange
    const user = userEvent.setup();
    (generateId as jest.Mock).mockReturnValueOnce('ts-id-1').mockReturnValueOnce('ts-id-2');
    render(<App />);

    // Act
    await addGoal(user, { title: 'Duplicate TS Goal' });
    await addGoal(user, { title: 'Duplicate TS Goal' });

    // Assert
    expect(screen.getAllByText('Duplicate TS Goal')).toHaveLength(2);
  });

  test('matches snapshot', () => {
    // Arrange + Act
    const { container } = render(<App />);

    // Assert
    expect(container.firstChild).toMatchSnapshot();
  });
});

import userEvent from '@testing-library/user-event';
import GoalItem from '../../../components/GoalItem';
import { render, screen, within } from '../../utils/test-utils';

describe('GoalItem (TypeScript)', () => {
  const baseGoal = {
    id: 'ts-goal-1',
    title: 'Write TS tests',
    description: 'Ensure type-safe coverage',
    dueDate: '2099-12-30',
    completed: false,
  };

  test('renders goal details', () => {
    // Arrange + Act
    render(
      <GoalItem
        goal={baseGoal}
        onDelete={jest.fn()}
        onToggleComplete={jest.fn()}
        onEdit={jest.fn()}
      />,
    );

    // Assert
    expect(screen.getByRole('heading', { name: /write ts tests/i })).toBeInTheDocument();
    expect(screen.getByText(/ensure type-safe coverage/i)).toBeInTheDocument();
  });

  test('calls handlers on interactions', async () => {
    // Arrange
    const user = userEvent.setup();
    const onDelete = jest.fn();
    const onToggleComplete = jest.fn();
    const onEdit = jest.fn();
    render(
      <GoalItem
        goal={baseGoal}
        onDelete={onDelete}
        onToggleComplete={onToggleComplete}
        onEdit={onEdit}
      />,
    );

    // Act
    const card = screen.getByRole('heading', { name: /write ts tests/i }).closest('.card');
    const completeButton = within(card as HTMLElement).getAllByRole('button')[0];
    await user.click(completeButton);
    await user.click(screen.getByTitle(/edit goal/i));
    await user.click(screen.getByTitle(/delete goal/i));

    // Assert
    expect(onToggleComplete).toHaveBeenCalledWith('ts-goal-1');
    expect(onEdit).toHaveBeenCalledWith(baseGoal);
    expect(onDelete).toHaveBeenCalledWith('ts-goal-1');
  });

  test('disables edit for completed goals', () => {
    // Arrange + Act
    render(
      <GoalItem
        goal={{ ...baseGoal, completed: true }}
        onDelete={jest.fn()}
        onToggleComplete={jest.fn()}
        onEdit={jest.fn()}
      />,
    );

    // Assert
    expect(screen.getByTitle(/edit goal/i)).toBeDisabled();
    expect(screen.getByText(/completed/i)).toBeInTheDocument();
  });

  test('shows overdue indicator', () => {
    // Arrange
    const yesterday = new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString().slice(0, 10);

    // Act
    render(
      <GoalItem
        goal={{ ...baseGoal, dueDate: yesterday }}
        onDelete={jest.fn()}
        onToggleComplete={jest.fn()}
        onEdit={jest.fn()}
      />,
    );

    // Assert
    expect(screen.getByText(/overdue/i)).toBeInTheDocument();
  });

  test('matches snapshot', () => {
    // Arrange + Act
    const { container } = render(
      <GoalItem
        goal={baseGoal}
        onDelete={jest.fn()}
        onToggleComplete={jest.fn()}
        onEdit={jest.fn()}
      />,
    );

    // Assert
    expect(container.firstChild).toMatchSnapshot();
  });
});

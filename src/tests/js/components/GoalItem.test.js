import userEvent from '@testing-library/user-event';
import GoalItem from '../../../components/GoalItem';
import { render, screen, within } from '../../utils/test-utils';

describe('GoalItem', () => {
  const baseGoal = {
    id: 'goal-1',
    title: 'Write tests',
    description: 'Create robust test suite',
    dueDate: '2099-12-30',
    completed: false,
  };

  test('renders goal details and action buttons', () => {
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
    expect(screen.getByRole('heading', { name: /write tests/i })).toBeInTheDocument();
    expect(screen.getByText(/create robust test suite/i)).toBeInTheDocument();
    expect(screen.getByTitle(/edit goal/i)).toBeInTheDocument();
    expect(screen.getByTitle(/delete goal/i)).toBeInTheDocument();
  });

  test('fires complete, edit, and delete handlers', async () => {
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
    const card = screen.getByRole('heading', { name: /write tests/i }).closest('.card');
    const completeButton = within(card).getAllByRole('button')[0];
    await user.click(completeButton);
    await user.click(screen.getByTitle(/edit goal/i));
    await user.click(screen.getByTitle(/delete goal/i));

    // Assert
    expect(onToggleComplete).toHaveBeenCalledWith('goal-1');
    expect(onEdit).toHaveBeenCalledWith(baseGoal);
    expect(onDelete).toHaveBeenCalledWith('goal-1');
  });

  test('disables edit action when completed', () => {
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

  test('shows overdue badge text when due date has passed', () => {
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

import GoalList from '../../../components/GoalList';
import { render, screen } from '../../utils/test-utils';
import { sampleGoals } from '../../helpers/testData';

jest.mock('../../../components/GoalItem', () => ({
  __esModule: true,
  default: ({ goal }) => <div data-testid="goal-item">{goal.title}</div>,
}));

describe('GoalList', () => {
  test('shows empty state when no goals exist', () => {
    // Arrange + Act
    render(
      <GoalList
        goals={[]}
        onDelete={jest.fn()}
        onToggleComplete={jest.fn()}
        onEdit={jest.fn()}
        filter="all"
      />,
    );

    // Assert
    expect(screen.getByText(/no goals yet!/i)).toBeInTheDocument();
  });

  test('renders all goals when filter is all', () => {
    // Arrange + Act
    render(
      <GoalList
        goals={sampleGoals}
        onDelete={jest.fn()}
        onToggleComplete={jest.fn()}
        onEdit={jest.fn()}
        filter="all"
      />,
    );

    // Assert
    expect(screen.getAllByTestId('goal-item')).toHaveLength(2);
  });

  test('renders only pending goals when filter is pending', () => {
    // Arrange + Act
    render(
      <GoalList
        goals={sampleGoals}
        onDelete={jest.fn()}
        onToggleComplete={jest.fn()}
        onEdit={jest.fn()}
        filter="pending"
      />,
    );

    // Assert
    expect(screen.getAllByTestId('goal-item')).toHaveLength(1);
    expect(screen.getByText(/learn react/i)).toBeInTheDocument();
  });

  test('shows no-results state for unmatched filter', () => {
    // Arrange + Act
    render(
      <GoalList
        goals={[{ ...sampleGoals[0], completed: false }]}
        onDelete={jest.fn()}
        onToggleComplete={jest.fn()}
        onEdit={jest.fn()}
        filter="completed"
      />,
    );

    // Assert
    expect(screen.getByText(/no completed goals found/i)).toBeInTheDocument();
  });

  test('matches snapshot', () => {
    // Arrange + Act
    const { container } = render(
      <GoalList
        goals={sampleGoals}
        onDelete={jest.fn()}
        onToggleComplete={jest.fn()}
        onEdit={jest.fn()}
        filter="all"
      />,
    );

    // Assert
    expect(container.firstChild).toMatchSnapshot();
  });
});

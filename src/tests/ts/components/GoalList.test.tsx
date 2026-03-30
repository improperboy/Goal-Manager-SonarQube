import GoalList from '../../../components/GoalList';
import { render, screen } from '../../utils/test-utils';
import { sampleGoals } from '../../helpers/testData';

jest.mock('../../../components/GoalItem', () => ({
  __esModule: true,
  default: ({ goal }: { goal: { title: string } }) => {
    const React = require('react');
    return React.createElement('div', { 'data-testid': 'goal-item' }, goal.title);
  },
}));

describe('GoalList (TypeScript)', () => {
  test('renders empty state for no goals', () => {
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

  test('renders all goals with all filter', () => {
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

  test('renders pending goals only', () => {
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
    expect(screen.getByText(/learn react/i)).toBeInTheDocument();
    expect(screen.queryByText(/ship app/i)).not.toBeInTheDocument();
  });

  test('shows no-result state for completed filter without completed items', () => {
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

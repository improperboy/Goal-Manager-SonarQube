import userEvent from '@testing-library/user-event';
import GoalForm from '../../../components/GoalForm';
import { render, screen } from '../../utils/test-utils';
import { longText } from '../../helpers/testData';

describe('GoalForm (TypeScript)', () => {
  const defaultProps = {
    onAddGoal: jest.fn(),
    onClose: jest.fn(),
    onUpdateGoal: jest.fn(),
  };

  beforeEach(() => {
    jest.clearAllMocks();
  });

  test('renders add mode', () => {
    // Arrange + Act
    render(<GoalForm {...defaultProps} />);

    // Assert
    expect(screen.getByRole('heading', { name: /add new goal/i })).toBeInTheDocument();
  });

  test('blocks empty title submit', async () => {
    // Arrange
    const user = userEvent.setup();
    render(<GoalForm {...defaultProps} />);

    // Act
    await user.click(screen.getByRole('button', { name: /^add goal$/i }));

    // Assert
    expect(screen.getByText(/title must be at least 3 characters/i)).toBeInTheDocument();
    expect(defaultProps.onAddGoal).not.toHaveBeenCalled();
  });

  test('submits valid goal', async () => {
    // Arrange
    const user = userEvent.setup();
    render(<GoalForm {...defaultProps} />);

    // Act
    await user.type(screen.getByPlaceholderText(/learn react/i), 'TS Goal');
    await user.type(screen.getByPlaceholderText(/optional details/i), 'TS description');
    await user.type(screen.getByLabelText(/due date/i), '2099-12-31');
    await user.click(screen.getByRole('button', { name: /^add goal$/i }));

    // Assert
    expect(defaultProps.onAddGoal).toHaveBeenCalledWith({
      title: 'TS Goal',
      description: 'TS description',
      dueDate: '2099-12-31',
    });
  });

  test('supports edit mode', async () => {
    // Arrange
    const user = userEvent.setup();
    const editGoal = {
      id: 'ts-g1',
      title: 'TS Old Goal',
      description: 'Old TS description',
      dueDate: '2099-01-01',
      completed: false,
    };
    render(<GoalForm {...defaultProps} editGoal={editGoal} />);

    // Act
    const titleInput = screen.getByPlaceholderText(/learn react/i);
    await user.clear(titleInput);
    await user.type(titleInput, 'TS Updated Goal');
    await user.click(screen.getByRole('button', { name: /update goal/i }));

    // Assert
    expect(defaultProps.onUpdateGoal).toHaveBeenCalledWith({
      ...editGoal,
      title: 'TS Updated Goal',
      description: 'Old TS description',
      dueDate: '2099-01-01',
    });
  });

  test('accepts long text', async () => {
    // Arrange
    const user = userEvent.setup();
    render(<GoalForm {...defaultProps} />);

    // Act
    await user.type(screen.getByPlaceholderText(/learn react/i), longText);
    await user.click(screen.getByRole('button', { name: /^add goal$/i }));

    // Assert
    expect(defaultProps.onAddGoal).toHaveBeenCalledWith(expect.objectContaining({ title: longText }));
  });

  test('matches snapshot', () => {
    // Arrange + Act
    const { container } = render(<GoalForm {...defaultProps} />);

    // Assert
    expect(container.firstChild).toMatchSnapshot();
  });
});

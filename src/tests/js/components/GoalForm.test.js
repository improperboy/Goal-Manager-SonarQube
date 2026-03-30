import userEvent from '@testing-library/user-event';
import GoalForm from '../../../components/GoalForm';
import { render, screen } from '../../utils/test-utils';
import { longText } from '../../helpers/testData';

describe('GoalForm', () => {
  const defaultProps = {
    onAddGoal: jest.fn(),
    onClose: jest.fn(),
    onUpdateGoal: jest.fn(),
  };

  beforeEach(() => {
    jest.clearAllMocks();
  });

  test('renders add-goal mode by default', () => {
    // Arrange + Act
    render(<GoalForm {...defaultProps} />);

    // Assert
    expect(screen.getByRole('heading', { name: /add new goal/i })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /^add goal$/i })).toBeInTheDocument();
  });

  test('shows validation error for empty submission', async () => {
    // Arrange
    const user = userEvent.setup();
    render(<GoalForm {...defaultProps} />);

    // Act
    await user.click(screen.getByRole('button', { name: /^add goal$/i }));

    // Assert
    expect(screen.getByText(/title must be at least 3 characters/i)).toBeInTheDocument();
    expect(defaultProps.onAddGoal).not.toHaveBeenCalled();
  });

  test('submits new goal with trimmed data', async () => {
    // Arrange
    const user = userEvent.setup();
    render(<GoalForm {...defaultProps} />);

    // Act
    await user.type(screen.getByPlaceholderText(/learn react/i), '  Build Test Suite  ');
    await user.type(screen.getByPlaceholderText(/optional details/i), '  Add coverage  ');
    await user.type(screen.getByLabelText(/due date/i), '2099-12-31');
    await user.click(screen.getByRole('button', { name: /^add goal$/i }));

    // Assert
    expect(defaultProps.onAddGoal).toHaveBeenCalledWith({
      title: 'Build Test Suite',
      description: 'Add coverage',
      dueDate: '2099-12-31',
    });
    expect(defaultProps.onClose).toHaveBeenCalledTimes(1);
  });

  test('prefills and updates in edit mode', async () => {
    // Arrange
    const user = userEvent.setup();
    const editGoal = {
      id: 'g1',
      title: 'Old Goal',
      description: 'Old description',
      dueDate: '2099-01-01',
      completed: false,
    };
    render(<GoalForm {...defaultProps} editGoal={editGoal} />);

    // Assert prefill
    expect(screen.getByDisplayValue('Old Goal')).toBeInTheDocument();

    // Act
    const titleInput = screen.getByPlaceholderText(/learn react/i);
    await user.clear(titleInput);
    await user.type(titleInput, 'Updated Goal');
    await user.click(screen.getByRole('button', { name: /update goal/i }));

    // Assert
    expect(defaultProps.onUpdateGoal).toHaveBeenCalledWith({
      ...editGoal,
      title: 'Updated Goal',
      description: 'Old description',
      dueDate: '2099-01-01',
    });
  });

  test('accepts very long text input', async () => {
    // Arrange
    const user = userEvent.setup();
    render(<GoalForm {...defaultProps} />);

    // Act
    await user.type(screen.getByPlaceholderText(/learn react/i), longText);
    await user.click(screen.getByRole('button', { name: /^add goal$/i }));

    // Assert
    expect(defaultProps.onAddGoal).toHaveBeenCalledWith(
      expect.objectContaining({ title: longText }),
    );
  });

  test('matches snapshot', () => {
    // Arrange + Act
    const { container } = render(<GoalForm {...defaultProps} />);

    // Assert
    expect(container.firstChild).toMatchSnapshot();
  });
});

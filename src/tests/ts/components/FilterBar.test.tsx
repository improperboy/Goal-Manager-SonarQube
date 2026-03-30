import userEvent from '@testing-library/user-event';
import FilterBar from '../../../components/FilterBar';
import { render, screen } from '../../utils/test-utils';

describe('FilterBar (TypeScript)', () => {
  test('renders filters with counts', () => {
    // Arrange + Act
    render(
      <FilterBar
        filter="all"
        onFilterChange={jest.fn()}
        completedCount={3}
        totalCount={10}
      />,
    );

    // Assert
    expect(screen.getByRole('button', { name: /all/i })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /pending/i })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /completed/i })).toBeInTheDocument();
  });

  test('invokes filter change callback', async () => {
    // Arrange
    const user = userEvent.setup();
    const onFilterChange = jest.fn();
    render(
      <FilterBar
        filter="all"
        onFilterChange={onFilterChange}
        completedCount={1}
        totalCount={2}
      />,
    );

    // Act
    await user.click(screen.getByRole('button', { name: /completed/i }));

    // Assert
    expect(onFilterChange).toHaveBeenCalledWith('completed');
  });

  test('applies active style to selected filter', () => {
    // Arrange + Act
    render(
      <FilterBar
        filter="pending"
        onFilterChange={jest.fn()}
        completedCount={2}
        totalCount={6}
      />,
    );

    // Assert
    expect(screen.getByRole('button', { name: /pending/i })).toHaveClass('bg-blue-500');
  });

  test('matches snapshot', () => {
    // Arrange + Act
    const { container } = render(
      <FilterBar
        filter="all"
        onFilterChange={jest.fn()}
        completedCount={2}
        totalCount={5}
      />,
    );

    // Assert
    expect(container.firstChild).toMatchSnapshot();
  });
});

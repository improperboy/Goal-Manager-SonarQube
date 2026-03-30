import userEvent from '@testing-library/user-event';
import FilterBar from '../../../components/FilterBar';
import { render, screen } from '../../utils/test-utils';

describe('FilterBar', () => {
  test('renders all filters with counts', () => {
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
    expect(screen.getByText('10')).toBeInTheDocument();
    expect(screen.getByText('7')).toBeInTheDocument();
    expect(screen.getByText('3')).toBeInTheDocument();
  });

  test('calls onFilterChange when filter is clicked', async () => {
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
    await user.click(screen.getByRole('button', { name: /pending/i }));

    // Assert
    expect(onFilterChange).toHaveBeenCalledWith('pending');
  });

  test('highlights active filter', () => {
    // Arrange + Act
    render(
      <FilterBar
        filter="completed"
        onFilterChange={jest.fn()}
        completedCount={4}
        totalCount={9}
      />,
    );

    // Assert
    expect(screen.getByRole('button', { name: /completed/i })).toHaveClass('bg-blue-500');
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

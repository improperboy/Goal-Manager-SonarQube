import GoalItem from './GoalItem';
import { Target } from 'lucide-react';

const GoalList = ({ goals, onDelete, onToggleComplete, onEdit, filter }) => {
  const filteredGoals = goals.filter(goal => {
    if (filter === 'completed') return goal.completed;
    if (filter === 'pending') return !goal.completed;
    return true;
  });

  if (goals.length === 0) {
    return (
      <div className="text-center py-12">
        <Target size={48} className="mx-auto text-gray-400 dark:text-gray-600 mb-4" />
        <h3 className="text-xl font-semibold text-gray-600 dark:text-gray-400 mb-2">
          No goals yet!
        </h3>
        <p className="text-gray-500 dark:text-gray-500">
          Start by creating your first goal to achieve greatness.
        </p>
      </div>
    );
  }

  if (filteredGoals.length === 0) {
    return (
      <div className="text-center py-12">
        <p className="text-gray-500 dark:text-gray-400">
          No {filter} goals found. Create one to get started!
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {filteredGoals.map(goal => (
        <GoalItem
          key={goal.id}
          goal={goal}
          onDelete={onDelete}
          onToggleComplete={onToggleComplete}
          onEdit={onEdit}
        />
      ))}
    </div>
  );
};

export default GoalList;

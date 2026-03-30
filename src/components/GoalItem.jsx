import { CheckCircle, Trash2, Edit2, Circle } from 'lucide-react';

const GoalItem = ({ goal, onDelete, onToggleComplete, onEdit }) => {
  const isOverdue = goal.dueDate && new Date(goal.dueDate) < new Date() && !goal.completed;
  const daysUntilDue = goal.dueDate
    ? Math.ceil((new Date(goal.dueDate) - new Date()) / (1000 * 60 * 60 * 24))
    : null;

  const formatDate = (dateString) => {
    if (!dateString) return null;
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { 
      year: 'numeric', 
      month: 'short', 
      day: 'numeric' 
    });
  };

  return (
    <div
      className={`card p-5 transition-all ${
        goal.completed ? 'opacity-75' : 'hover:shadow-lg'
      }`}
    >
      <div className="flex items-start gap-4">
        <button
          onClick={() => onToggleComplete(goal.id)}
          className={`flex-shrink-0 mt-1 transition-colors ${
            goal.completed
              ? 'text-green-500 hover:text-green-600'
              : 'text-gray-400 hover:text-blue-500 dark:hover:text-blue-400'
          }`}
        >
          {goal.completed ? (
            <CheckCircle size={24} />
          ) : (
            <Circle size={24} />
          )}
        </button>

        <div className="flex-1 min-w-0">
          <h3
            className={`text-lg font-semibold transition-all ${
              goal.completed
                ? 'line-through text-gray-500 dark:text-gray-400'
                : 'text-gray-900 dark:text-white'
            }`}
          >
            {goal.title}
          </h3>

          {goal.description && (
            <p className={`text-sm mt-2 ${
              goal.completed
                ? 'text-gray-400 dark:text-gray-500'
                : 'text-gray-600 dark:text-gray-400'
            }`}>
              {goal.description}
            </p>
          )}

          <div className="flex flex-wrap items-center gap-3 mt-3">
            {goal.dueDate && (
              <div
                className={`text-xs font-medium px-3 py-1 rounded-full ${
                  isOverdue && !goal.completed
                    ? 'bg-red-100 dark:bg-red-900 text-red-800 dark:text-red-200'
                    : goal.completed
                    ? 'bg-green-100 dark:bg-green-900 text-green-800 dark:text-green-200'
                    : daysUntilDue <= 3
                    ? 'bg-yellow-100 dark:bg-yellow-900 text-yellow-800 dark:text-yellow-200'
                    : 'bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200'
                }`}
              >
                📅 {formatDate(goal.dueDate)}
                {daysUntilDue !== null && !goal.completed && (
                  <span className="ml-2">
                    {isOverdue
                      ? `${Math.abs(daysUntilDue)} days overdue`
                      : `${daysUntilDue} days left`}
                  </span>
                )}
              </div>
            )}
            {goal.completed && (
              <div className="text-xs font-medium px-3 py-1 rounded-full bg-green-100 dark:bg-green-900 text-green-800 dark:text-green-200">
                ✓ Completed
              </div>
            )}
          </div>
        </div>

        <div className="flex gap-2 flex-shrink-0">
          <button
            onClick={() => onEdit(goal)}
            disabled={goal.completed}
            className={`p-2 rounded-lg transition-colors ${
              goal.completed
                ? 'text-gray-400 cursor-not-allowed'
                : 'text-blue-500 hover:bg-blue-100 dark:hover:bg-blue-900 hover:text-blue-700 dark:text-blue-400 dark:hover:text-blue-300'
            }`}
            title="Edit goal"
          >
            <Edit2 size={18} />
          </button>
          <button
            onClick={() => onDelete(goal.id)}
            className="p-2 text-red-500 hover:bg-red-100 dark:hover:bg-red-900 hover:text-red-700 dark:text-red-400 dark:hover:text-red-300 rounded-lg transition-colors"
            title="Delete goal"
          >
            <Trash2 size={18} />
          </button>
        </div>
      </div>
    </div>
  );
};

export default GoalItem;

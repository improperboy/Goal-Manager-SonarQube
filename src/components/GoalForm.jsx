import { useState, useEffect } from 'react';
import { Plus, X } from 'lucide-react';

/**
 * @typedef {Object} Goal
 * @property {string} id
 * @property {string} title
 * @property {string} [description]
 * @property {string} [dueDate]
 * @property {boolean} [completed]
 */

/**
 * @typedef {Object} GoalFormProps
 * @property {(goal: {title: string, description: string, dueDate: string}) => void} onAddGoal
 * @property {() => void} onClose
 * @property {Goal | null} [editGoal]
 * @property {(goal: Goal) => void} [onUpdateGoal]
 */

/**
 * @param {GoalFormProps} props
 */
const GoalForm = ({ onAddGoal, onClose, editGoal = null, onUpdateGoal = null }) => {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [dueDate, setDueDate] = useState('');
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (editGoal) {
      setTitle(editGoal.title);
      setDescription(editGoal.description || '');
      setDueDate(editGoal.dueDate || '');
    }
  }, [editGoal]);

  const validateForm = () => {
    const newErrors = {};
    if (!title.trim()) {
      newErrors.title = 'Title is required';
    } else if (title.trim().length < 3) {
      newErrors.title = 'Title must be at least 3 characters';
    }
    return newErrors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const newErrors = validateForm();

    if (Object.keys(newErrors).length === 0) {
      const goalData = {
        title: title.trim(),
        description: description.trim(),
        dueDate,
      };

      if (editGoal) {
        onUpdateGoal({ ...editGoal, ...goalData });
      } else {
        onAddGoal(goalData);
      }

      setTitle('');
      setDescription('');
      setDueDate('');
      setErrors({});
      onClose();
    } else {
      setErrors(newErrors);
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="card w-full max-w-md">
        <div className="flex justify-between items-center p-6 border-b border-gray-200 dark:border-gray-700">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
            {editGoal ? 'Edit Goal' : 'Add New Goal'}
          </h2>
          <button
            onClick={onClose}
            className="text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200 transition-colors"
          >
            <X size={24} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          <div>
            <label htmlFor="goal-title" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Goal Title *
            </label>
            <input
              id="goal-title"
              type="text"
              value={title}
              onChange={(e) => {
                setTitle(e.target.value);
                if (errors.title) setErrors({ ...errors, title: '' });
              }}
              placeholder="e.g., Learn React"
              className={`input-field ${errors.title ? 'border-red-500 focus:ring-red-500' : ''}`}
            />
            {errors.title && <p className="text-red-500 text-sm mt-1">{errors.title}</p>}
          </div>

          <div>
            <label htmlFor="goal-description" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Description
            </label>
            <textarea
              id="goal-description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Add optional details about your goal..."
              rows="3"
              className="input-field resize-none"
            ></textarea>
          </div>

          <div>
            <label htmlFor="goal-due-date" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Due Date
            </label>
            <input
              id="goal-due-date"
              type="date"
              value={dueDate}
              onChange={(e) => setDueDate(e.target.value)}
              className="input-field"
            />
          </div>

          <div className="flex gap-3 pt-4 border-t border-gray-200 dark:border-gray-700">
            <button
              type="button"
              onClick={onClose}
              className="btn-secondary flex-1"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="btn-primary flex-1 flex items-center justify-center gap-2"
            >
              <Plus size={20} />
              {editGoal ? 'Update Goal' : 'Add Goal'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default GoalForm;

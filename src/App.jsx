import { useState, useEffect } from 'react';
import { Plus, Moon, Sun, RotateCcw } from 'lucide-react';
import GoalForm from './components/GoalForm';
import GoalList from './components/GoalList';
import FilterBar from './components/FilterBar';
import { getGoalsFromStorage, saveGoalsToStorage, generateId, getDarkModePreference, saveDarkModePreference } from './utils/storage';

function App() {
  const [goals, setGoals] = useState([]);
  const [filter, setFilter] = useState('all');
  const [showForm, setShowForm] = useState(false);
  const [darkMode, setDarkMode] = useState(false);
  const [editGoal, setEditGoal] = useState(null);

  // Load goals from localStorage on mount
  useEffect(() => {
    const savedGoals = getGoalsFromStorage();
    setGoals(savedGoals);

    const savedDarkMode = getDarkModePreference();
    setDarkMode(savedDarkMode);
    if (savedDarkMode) {
      document.documentElement.classList.add('dark');
    }
  }, []);

  // Save goals to localStorage whenever they change
  useEffect(() => {
    saveGoalsToStorage(goals);
  }, [goals]);

  const handleAddGoal = (goalData) => {
    const newGoal = {
      id: generateId(),
      ...goalData,
      completed: false,
      createdAt: new Date().toISOString(),
    };
    setGoals([newGoal, ...goals]);
    setShowForm(false);
  };

  const handleUpdateGoal = (updatedGoal) => {
    setGoals(goals.map(goal => goal.id === updatedGoal.id ? updatedGoal : goal));
    setEditGoal(null);
    setShowForm(false);
  };

  const handleDeleteGoal = (id) => {
    if (confirm('Are you sure you want to delete this goal?')) {
      setGoals(goals.filter(goal => goal.id !== id));
    }
  };

  const handleToggleComplete = (id) => {
    setGoals(goals.map(goal =>
      goal.id === id ? { ...goal, completed: !goal.completed } : goal
    ));
  };

  const handleEditGoal = (goal) => {
    setEditGoal(goal);
    setShowForm(true);
  };

  const handleToggleDarkMode = () => {
    const newDarkMode = !darkMode;
    setDarkMode(newDarkMode);
    saveDarkModePreference(newDarkMode);

    if (newDarkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  };

  const handleCloseForm = () => {
    setShowForm(false);
    setEditGoal(null);
  };

  const completedCount = goals.filter(goal => goal.completed).length;
  const progressPercentage = goals.length > 0 ? Math.round((completedCount / goals.length) * 100) : 0;

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-800 transition-colors">
      {/* Header */}
      <header className="bg-white dark:bg-gray-800 shadow-md">
        <div className="max-w-6xl mx-auto px-4 py-6 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between gap-4 flex-wrap">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center">
                <span className="text-white text-lg font-bold">🎯</span>
              </div>
              <div>
                <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white">
                  Goal Manager
                </h1>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  Achieve your dreams, one goal at a time
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <button
                onClick={handleToggleDarkMode}
                className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
                title={darkMode ? 'Switch to light mode' : 'Switch to dark mode'}
              >
                {darkMode ? (
                  <Sun size={24} className="text-yellow-500" />
                ) : (
                  <Moon size={24} className="text-gray-600" />
                )}
              </button>

              <button
                onClick={() => {
                  setGoals([]);
                  setFilter('all');
                }}
                className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors text-red-500 hover:text-red-700 dark:text-red-400 dark:hover:text-red-300"
                title="Clear all goals"
              >
                <RotateCcw size={24} />
              </button>

              <button
                onClick={() => {
                  setEditGoal(null);
                  setShowForm(true);
                }}
                className="btn-primary flex items-center gap-2 whitespace-nowrap"
              >
                <Plus size={20} />
                <span className="hidden sm:inline">New Goal</span>
                <span className="sm:hidden">Add</span>
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-6xl mx-auto px-4 py-8 sm:px-6 lg:px-8">
        {/* Progress Section */}
        {goals.length > 0 && (
          <div className="mb-8">
            <div className="card p-6 bg-gradient-to-r from-blue-50 to-purple-50 dark:from-gray-800 dark:to-gray-700">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-lg font-semibold text-gray-900 dark:text-white">
                  Your Progress
                </h2>
                <span className="text-2xl font-bold text-blue-600 dark:text-blue-400">
                  {completedCount}/{goals.length}
                </span>
              </div>

              <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-3 overflow-hidden">
                <div
                  className="bg-gradient-to-r from-blue-500 to-purple-600 h-full transition-all duration-500 ease-out"
                  style={{ width: `${progressPercentage}%` }}
                ></div>
              </div>

              <p className="text-sm text-gray-600 dark:text-gray-400 mt-3">
                {progressPercentage}% Complete • {completedCount} goals completed
              </p>
            </div>
          </div>
        )}

        {/* Filter Bar */}
        {goals.length > 0 && (
          <div className="mb-8">
            <FilterBar
              filter={filter}
              onFilterChange={setFilter}
              completedCount={completedCount}
              totalCount={goals.length}
            />
          </div>
        )}

        {/* Goals List */}
        <GoalList
          goals={goals}
          onDelete={handleDeleteGoal}
          onToggleComplete={handleToggleComplete}
          onEdit={handleEditGoal}
          filter={filter}
        />
      </main>

      {/* Goal Form Modal */}
      {showForm && (
        <GoalForm
          onAddGoal={handleAddGoal}
          onUpdateGoal={handleUpdateGoal}
          onClose={handleCloseForm}
          editGoal={editGoal}
        />
      )}

      {/* Footer */}
      <footer className="bg-white dark:bg-gray-800 border-t border-gray-200 dark:border-gray-700 mt-12">
        <div className="max-w-6xl mx-auto px-4 py-6 sm:px-6 lg:px-8 text-center text-gray-600 dark:text-gray-400">
          <p>Made with ❤️ • Keep pushing your limits!</p>
        </div>
      </footer>
    </div>
  );
}

export default App;

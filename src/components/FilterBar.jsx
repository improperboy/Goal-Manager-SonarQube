const FilterBar = ({ filter, onFilterChange, completedCount, totalCount }) => {
  const pendingCount = totalCount - completedCount;

  const filters = [
    { value: 'all', label: 'All', count: totalCount },
    { value: 'pending', label: 'Pending', count: pendingCount },
    { value: 'completed', label: 'Completed', count: completedCount },
  ];

  return (
    <div className="flex flex-wrap gap-2 p-4 bg-gray-50 dark:bg-gray-900 rounded-lg border border-gray-200 dark:border-gray-700">
      {filters.map(f => (
        <button
          key={f.value}
          onClick={() => onFilterChange(f.value)}
          className={`px-4 py-2 rounded-full font-medium transition-colors flex items-center gap-2 ${
            filter === f.value
              ? 'bg-blue-500 text-white'
              : 'bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300 border border-gray-300 dark:border-gray-600 hover:bg-gray-100 dark:hover:bg-gray-700'
          }`}
        >
          <span>{f.label}</span>
          <span className={`text-sm font-semibold px-2 py-0.5 rounded-full ${
            filter === f.value
              ? 'bg-blue-600'
              : 'bg-gray-200 dark:bg-gray-700'
          }`}>
            {f.count}
          </span>
        </button>
      ))}
    </div>
  );
};

export default FilterBar;

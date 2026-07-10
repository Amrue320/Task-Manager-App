const TaskFilter = ({ status, setStatus, search, setSearch }) => {
  return (
    <div className="task-filter">
      <div className="filter-tabs">
        {['all', 'pending', 'completed'].map((s) => (
          <button
            key={s}
            className={`filter-tab ${status === s ? 'active' : ''}`}
            onClick={() => setStatus(s)}
          >
            {s.charAt(0).toUpperCase() + s.slice(1)}
          </button>
        ))}
      </div>
      <input
        type="text"
        className="search-input"
        placeholder="Search tasks..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />
    </div>
  );
};

export default TaskFilter;

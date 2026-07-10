const priorityColors = {
  Low: '#4caf50',
  Medium: '#ff9800',
  High: '#e53935',
};

const TaskItem = ({ task, onToggleComplete, onEdit, onDelete }) => {
  const formattedDate = task.dueDate
    ? new Date(task.dueDate).toLocaleDateString(undefined, {
        year: 'numeric',
        month: 'short',
        day: 'numeric',
      })
    : null;

  return (
    <div className={`task-card ${task.completed ? 'completed' : ''}`}>
      <div className="task-card-left">
        <input
          type="checkbox"
          checked={task.completed}
          onChange={() => onToggleComplete(task)}
          className="task-checkbox"
        />
        <div>
          <h3 className="task-title">{task.title}</h3>
          {task.description && <p className="task-description">{task.description}</p>}
          <div className="task-meta">
            <span
              className="priority-badge"
              style={{ backgroundColor: priorityColors[task.priority] }}
            >
              {task.priority}
            </span>
            {formattedDate && <span className="due-date">Due {formattedDate}</span>}
          </div>
        </div>
      </div>
      <div className="task-card-actions">
        <button className="icon-btn" onClick={() => onEdit(task)} title="Edit">
          Edit
        </button>
        <button className="icon-btn delete" onClick={() => onDelete(task._id)} title="Delete">
          Delete
        </button>
      </div>
    </div>
  );
};

export default TaskItem;

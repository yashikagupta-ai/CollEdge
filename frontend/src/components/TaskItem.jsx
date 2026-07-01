import React from 'react';

const TaskItem = ({ task, onEdit, onDelete, onToggleStatus }) => {
  const isCompleted = task.status === 'completed';
  
  // Format due date to a readable string (e.g. "Jul 1, 2026")
  const formatDate = (dateStr) => {
    if (!dateStr) return '';
    const date = new Date(dateStr);
    return date.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric'
    });
  };

  // Check if task is overdue (dueDate in past & status is not completed)
  const isOverdue = () => {
    if (!task.dueDate || isCompleted) return false;
    
    // Set hours to 0 to compare days rather than exact times
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const due = new Date(task.dueDate);
    due.setHours(0, 0, 0, 0);
    
    return due < today;
  };

  const handleCheckboxClick = () => {
    const nextStatus = isCompleted ? 'pending' : 'completed';
    onToggleStatus(task._id, nextStatus);
  };

  return (
    <article 
      className={`task-card priority-${task.priority} ${isCompleted ? 'completed' : ''}`}
      aria-label={`Task: ${task.title}`}
    >
      <div className="task-header">
        <div className="task-title-area">
          {/* Custom Checkbox Toggle */}
          <button 
            type="button"
            className={`checkbox-custom ${isCompleted ? 'checked' : ''}`}
            onClick={handleCheckboxClick}
            aria-label={isCompleted ? "Mark task incomplete" : "Mark task complete"}
            title={isCompleted ? "Mark as Incomplete" : "Mark as Completed"}
          >
            {isCompleted && (
              <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="20 6 9 17 4 12"/>
              </svg>
            )}
          </button>

          <h3 className="task-title">{task.title}</h3>
        </div>
      </div>

      <div className="task-badges">
        {/* Priority Badge */}
        <span className={`badge badge-priority-${task.priority}`}>
          {task.priority}
        </span>

        {/* Status Badge */}
        <span className={`badge badge-status-${task.status}`}>
          {task.status.replace('-', ' ')}
        </span>

        {/* Category Badge */}
        <span className="badge badge-category">
          {task.category}
        </span>
      </div>

      {task.description && (
        <p className="task-desc" title={task.description}>
          {task.description}
        </p>
      )}

      <div className="task-footer">
        {/* Due Date Indicator */}
        <div className={`task-date ${isOverdue() ? 'overdue' : ''}`}>
          <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <rect width="18" height="18" x="3" y="4" rx="2" ry="2"/>
            <line x1="16" x2="16" y1="2" y2="6"/>
            <line x1="8" x2="8" y1="2" y2="6"/>
            <line x1="3" x2="21" y1="10" y2="10"/>
          </svg>
          {task.dueDate ? (
            <span>
              {formatDate(task.dueDate)} {isOverdue() && '(Overdue)'}
            </span>
          ) : (
            <span>No due date</span>
          )}
        </div>

        {/* Card Actions */}
        <div className="task-actions">
          {/* Edit Button */}
          <button 
            className="action-btn edit" 
            onClick={() => onEdit(task)}
            title="Edit Task"
            aria-label="Edit Task"
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M12 20h9"/>
              <path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4Z"/>
            </svg>
          </button>

          {/* Delete Button */}
          <button 
            className="action-btn delete" 
            onClick={() => onDelete(task._id)}
            title="Delete Task"
            aria-label="Delete Task"
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M3 6h18"/>
              <path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"/>
              <path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/>
            </svg>
          </button>
        </div>
      </div>
    </article>
  );
};

export default TaskItem;

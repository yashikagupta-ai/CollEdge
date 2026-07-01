import React from 'react';
import TaskItem from './TaskItem';

const TaskList = ({ 
  tasks, 
  filters, 
  onFilterChange, 
  onEdit, 
  onDelete, 
  onToggleStatus 
}) => {
  
  const handleSearchChange = (e) => {
    onFilterChange('search', e.target.value);
  };

  const handleSelectChange = (name, value) => {
    onFilterChange(name, value);
  };

  return (
    <div>
      {/* Search & Filters Controls */}
      <section className="filters-bar" aria-label="Search and Filter Controls">
        {/* Search */}
        <div className="search-box">
          <svg className="search-icon" xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="11" cy="11" r="8"/>
            <path d="m21 21-4.3-4.3"/>
          </svg>
          <input
            type="text"
            placeholder="Search tasks..."
            value={filters.search}
            onChange={handleSearchChange}
            className="form-input"
            aria-label="Search tasks"
          />
        </div>

        {/* Dropdowns */}
        <div className="filter-controls">
          {/* Status Filter */}
          <select
            value={filters.status}
            onChange={(e) => handleSelectChange('status', e.target.value)}
            className="filter-select"
            aria-label="Filter by Status"
          >
            <option value="">All Statuses</option>
            <option value="pending">Pending</option>
            <option value="in-progress">In Progress</option>
            <option value="completed">Completed</option>
          </select>

          {/* Priority Filter */}
          <select
            value={filters.priority}
            onChange={(e) => handleSelectChange('priority', e.target.value)}
            className="filter-select"
            aria-label="Filter by Priority"
          >
            <option value="">All Priorities</option>
            <option value="low">Low</option>
            <option value="medium">Medium</option>
            <option value="high">High</option>
          </select>

          {/* Category Filter */}
          <select
            value={filters.category}
            onChange={(e) => handleSelectChange('category', e.target.value)}
            className="filter-select"
            aria-label="Filter by Category"
          >
            <option value="">All Categories</option>
            <option value="work">Work</option>
            <option value="personal">Personal</option>
            <option value="shopping">Shopping</option>
            <option value="health">Health</option>
            <option value="other">Other</option>
          </select>

          {/* Sorting Field */}
          <select
            value={filters.sortBy}
            onChange={(e) => handleSelectChange('sortBy', e.target.value)}
            className="filter-select"
            aria-label="Sort by Field"
          >
            <option value="createdAt">Date Created</option>
            <option value="dueDate">Due Date</option>
            <option value="title">Alphabetical</option>
          </select>

          {/* Sorting Order */}
          <select
            value={filters.sortOrder}
            onChange={(e) => handleSelectChange('sortOrder', e.target.value)}
            className="filter-select"
            aria-label="Sort Order"
          >
            <option value="desc">Newest / Desc</option>
            <option value="asc">Oldest / Asc</option>
          </select>
        </div>
      </section>

      {/* Tasks Listing */}
      {tasks.length === 0 ? (
        <div className="empty-state">
          <div className="empty-state-icon">
            <svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M12 22c5.523 0 10-4.477 10-10S17.523 2 12 2 2 6.477 2 12s4.477 10 10 10z"/>
              <path d="M12 8v4"/>
              <path d="M12 16h.01"/>
            </svg>
          </div>
          <h3>No tasks found</h3>
          <p>Try refining your search query or filters, or add a new task!</p>
        </div>
      ) : (
        <div className="task-grid">
          {tasks.map(task => (
            <TaskItem
              key={task._id}
              task={task}
              onEdit={onEdit}
              onDelete={onDelete}
              onToggleStatus={onToggleStatus}
            />
          ))}
        </div>
      )}
    </div>
  );
};

export default TaskList;

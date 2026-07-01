import React, { useState, useEffect, useCallback } from 'react';
import Dashboard from './components/Dashboard';
import TaskForm from './components/TaskForm';
import TaskList from './components/TaskList';
import ThemeToggle from './components/ThemeToggle';
import Toast from './components/Toast';
import { getTasks, createTask, updateTask, deleteTask } from './utils/api';

const App = () => {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editingTask, setEditingTask] = useState(null);
  
  // Filter and Sorting state
  const [filters, setFilters] = useState({
    status: '',
    priority: '',
    category: '',
    search: '',
    sortBy: 'createdAt',
    sortOrder: 'desc',
  });

  // Temporary search text to enable quick text input before debouncing
  const [searchText, setSearchText] = useState('');
  
  // Toast notifications state
  const [toasts, setToasts] = useState([]);

  // Toast helper: adds a new toast and schedules its removal
  const showToast = useCallback((message, type = 'info') => {
    const id = Date.now() + Math.random().toString(36).substring(2, 9);
    setToasts(prev => [...prev, { id, message, type }]);
    
    setTimeout(() => {
      removeToast(id);
    }, 4000);
  }, []);

  const removeToast = useCallback((id) => {
    setToasts(prev => prev.filter(t => t.id !== id));
  }, []);

  // Fetch tasks helper
  const loadTasks = useCallback(async (currentFilters) => {
    try {
      setLoading(true);
      const data = await getTasks(currentFilters);
      setTasks(data);
    } catch (error) {
      showToast(error.message || 'Error fetching tasks', 'error');
    } finally {
      setLoading(false);
    }
  }, [showToast]);

  // Debounce search text input
  useEffect(() => {
    const handler = setTimeout(() => {
      setFilters(prev => {
        if (prev.search === searchText) return prev;
        return { ...prev, search: searchText };
      });
    }, 400); // 400ms debounce
    return () => clearTimeout(handler);
  }, [searchText]);

  // Load tasks when filters change
  useEffect(() => {
    loadTasks(filters);
  }, [filters, loadTasks]);

  // Handle changing specific filter/sort options
  const handleFilterChange = (name, value) => {
    if (name === 'search') {
      setSearchText(value);
    } else {
      setFilters(prev => ({
        ...prev,
        [name]: value,
      }));
    }
  };

  // Create or Update task handler
  const handleTaskSubmit = async (taskData) => {
    try {
      if (editingTask) {
        const updated = await updateTask(editingTask._id, taskData);
        showToast(`Task "${updated.title}" updated successfully`, 'success');
        setEditingTask(null);
      } else {
        const created = await createTask(taskData);
        showToast(`Task "${created.title}" created successfully`, 'success');
      }
      loadTasks(filters);
    } catch (error) {
      showToast(error.message || 'Failed to save task', 'error');
    }
  };

  // Delete task handler
  const handleTaskDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this task?')) return;
    try {
      const result = await deleteTask(id);
      showToast(result.message || 'Task deleted successfully', 'success');
      // If we are currently editing the deleted task, cancel the edit mode
      if (editingTask && editingTask._id === id) {
        setEditingTask(null);
      }
      loadTasks(filters);
    } catch (error) {
      showToast(error.message || 'Failed to delete task', 'error');
    }
  };

  // Toggle completion status handler (Checkbox clicked)
  const handleToggleStatus = async (id, nextStatus) => {
    try {
      const taskToToggle = tasks.find(t => t._id === id);
      const updated = await updateTask(id, { status: nextStatus });
      
      const statusLabel = nextStatus === 'completed' ? 'completed' : 'active';
      showToast(`Task marked as ${statusLabel}`, 'success');
      
      // If we are currently editing the task we just toggled, keep the form updated
      if (editingTask && editingTask._id === id) {
        setEditingTask(updated);
      }
      
      loadTasks(filters);
    } catch (error) {
      showToast(error.message || 'Failed to toggle status', 'error');
    }
  };

  const handleEditClick = (task) => {
    setEditingTask(task);
    // Scroll smoothly to form on mobile viewports
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleCancelEdit = () => {
    setEditingTask(null);
  };

  return (
    <div className="app-container">
      {/* Dynamic Background Blobs */}
      <div className="bg-blobs" aria-hidden="true">
        <div className="blob blob-1"></div>
        <div className="blob blob-2"></div>
      </div>

      {/* Header Panel */}
      <header className="glass-header">
        <div className="logo-section">
          <h1>
            <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="var(--primary)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <rect x="3" y="4" width="18" height="18" rx="2" ry="2"/>
              <line x1="16" x2="16" y1="2" y2="6"/>
              <line x1="8" x2="8" y1="2" y2="6"/>
              <line x1="3" x2="21" y1="10" y2="10"/>
              <polyline points="9 16 11 18 15 14"/>
            </svg>
            TaskFlow
          </h1>
          <p>MERN Stack Task Tracker</p>
        </div>
        <div className="actions-section">
          <ThemeToggle />
        </div>
      </header>

      {/* Dashboard Analytics summary */}
      <Dashboard tasks={tasks} />

      {/* Main Layout Grid */}
      <main className="main-layout">
        {/* Left column: Form Panel */}
        <section className="sidebar-panel" aria-label="Task Form Panel">
          <TaskForm 
            onSubmit={handleTaskSubmit} 
            editingTask={editingTask}
            onCancelEdit={handleCancelEdit}
          />
        </section>

        {/* Right column: Task List & Filtering */}
        <section className="list-panel" aria-label="Task List Panel">
          {loading ? (
            <div className="spinner-container" aria-label="Loading tasks">
              <div className="spinner"></div>
            </div>
          ) : (
            <TaskList 
              tasks={tasks}
              filters={{ ...filters, search: searchText }}
              onFilterChange={handleFilterChange}
              onEdit={handleEditClick}
              onDelete={handleTaskDelete}
              onToggleStatus={handleToggleStatus}
            />
          )}
        </section>
      </main>

      {/* Toast Notification Container */}
      <Toast toasts={toasts} onClose={removeToast} />
    </div>
  );
};

export default App;

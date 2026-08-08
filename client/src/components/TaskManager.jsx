import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';

export function TaskManager() {
  const { token, user, openAuthModal } = useAuth();
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  
  // Filter and Search States
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [priorityFilter, setPriorityFilter] = useState('All');
  const [categoryFilter, setCategoryFilter] = useState('All');

  // Modal State for Create / Edit
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingTask, setEditingTask] = useState(null);
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    category: 'Development',
    priority: 'Medium',
    status: 'Pending',
    dueDate: new Date(Date.now() + 86400000 * 3).toISOString().split('T')[0]
  });

  // Action status message for quick user feedback
  const [notification, setNotification] = useState(null);

  const showNotification = (message, type = 'success') => {
    setNotification({ message, type });
    setTimeout(() => setNotification(null), 3500);
  };

  // Fetch tasks from Express API
  const fetchTasks = async () => {
    try {
      setLoading(true);
      const res = await fetch('/api/tasks');
      if (!res.ok) throw new Error('Failed to load tasks from server');
      const data = await res.json();
      setTasks(data);
      setError(null);
    } catch (err) {
      console.error('Task fetch error:', err);
      setError('Could not connect to backend server. Make sure server is running.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  // Handle Form Input Change
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  // Open Modal for Create or Edit
  const openCreateModal = () => {
    setEditingTask(null);
    setFormData({
      title: '',
      description: '',
      category: 'Development',
      priority: 'Medium',
      status: 'Pending',
      dueDate: new Date(Date.now() + 86400000 * 3).toISOString().split('T')[0]
    });
    setIsModalOpen(true);
  };

  const openEditModal = (task) => {
    setEditingTask(task);
    setFormData({
      title: task.title,
      description: task.description || '',
      category: task.category || 'Development',
      priority: task.priority || 'Medium',
      status: task.status || 'Pending',
      dueDate: task.dueDate || new Date().toISOString().split('T')[0]
    });
    setIsModalOpen(true);
  };

  // Submit Task (Create or Update)
  const handleSubmitTask = async (e) => {
    e.preventDefault();
    if (!formData.title.trim()) return;

    try {
      if (editingTask) {
        // Update Task
        const res = await fetch(`/api/tasks/${editingTask.id}`, {
          method: 'PUT',
          headers: {
            'Content-Type': 'application/json',
            ...(token && { 'Authorization': `Bearer ${token}` })
          },
          body: JSON.stringify(formData)
        });

        if (!res.ok) throw new Error('Failed to update task');
        const updated = await res.json();
        setTasks(prev => prev.map(t => t.id === updated.id ? updated : t));
        showNotification('Task updated successfully!');
      } else {
        // Create Task
        const res = await fetch('/api/tasks', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            ...(token && { 'Authorization': `Bearer ${token}` })
          },
          body: JSON.stringify(formData)
        });

        if (!res.ok) throw new Error('Failed to create task');
        const newTask = await res.json();
        setTasks(prev => [newTask, ...prev]);
        showNotification('New task created successfully!');
      }
      setIsModalOpen(false);
    } catch (err) {
      console.error(err);
      showNotification('Error saving task to server', 'error');
    }
  };

  // Toggle Task Completion Status
  const toggleTaskStatus = async (task) => {
    const nextStatus = task.status === 'Completed' ? 'Pending' : 'Completed';
    try {
      // Optimistic update
      setTasks(prev => prev.map(t => t.id === task.id ? { ...t, status: nextStatus } : t));

      const res = await fetch(`/api/tasks/${task.id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: nextStatus })
      });

      if (!res.ok) throw new Error('Status update failed');
      const updated = await res.json();
      setTasks(prev => prev.map(t => t.id === updated.id ? updated : t));
      showNotification(`Task marked as ${nextStatus}`);
    } catch (err) {
      console.error(err);
      // Rollback
      setTasks(prev => prev.map(t => t.id === task.id ? task : t));
      showNotification('Could not update status', 'error');
    }
  };

  // Delete Task
  const deleteTask = async (taskId) => {
    if (!window.confirm('Are you sure you want to delete this task?')) return;

    try {
      setTasks(prev => prev.filter(t => t.id !== taskId));
      const res = await fetch(`/api/tasks/${taskId}`, { method: 'DELETE' });
      if (!res.ok) throw new Error('Failed to delete');
      showNotification('Task deleted');
    } catch (err) {
      console.error(err);
      fetchTasks(); // Reload on error
      showNotification('Failed to delete task', 'error');
    }
  };

  // Filtering Logic
  const filteredTasks = tasks.filter(task => {
    const matchesSearch = task.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          (task.description && task.description.toLowerCase().includes(searchQuery.toLowerCase()));
    const matchesStatus = statusFilter === 'All' || task.status === statusFilter;
    const matchesPriority = priorityFilter === 'All' || task.priority === priorityFilter;
    const matchesCategory = categoryFilter === 'All' || task.category === categoryFilter;

    return matchesSearch && matchesStatus && matchesPriority && matchesCategory;
  });

  const getPriorityBadgeClass = (priority) => {
    switch (priority) {
      case 'High': return 'badge-priority-high';
      case 'Medium': return 'badge-priority-medium';
      case 'Low': return 'badge-priority-low';
      default: return 'badge-priority-medium';
    }
  };

  const getStatusBadgeClass = (status) => {
    switch (status) {
      case 'Completed': return 'badge-status-completed';
      case 'In Progress': return 'badge-status-progress';
      case 'Pending': return 'badge-status-pending';
      default: return 'badge-status-pending';
    }
  };

  return (
    <section className="task-manager-section" id="tasks">
      <div className="container">
        <div className="section-header text-center">
          <span className="badge badge-purple mb-2">FULL STACK CRUD DEMO</span>
          <h2>Project & Task Workspace</h2>
          <p className="subtitle">
            Manage, create, update, and track real-time project tasks connected directly to the Express REST API.
          </p>
        </div>

        {notification && (
          <div className={`toast-notification ${notification.type}`}>
            <span>{notification.type === 'error' ? '⚠️' : '✨'}</span> {notification.message}
          </div>
        )}

        {/* Toolbar: Search, Filters & Action Button */}
        <div className="task-toolbar glass-card mb-4">
          <div className="toolbar-search">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="11" cy="11" r="8"></circle>
              <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
            </svg>
            <input 
              type="text" 
              placeholder="Search tasks..." 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
            {searchQuery && (
              <button className="clear-btn" onClick={() => setSearchQuery('')}>×</button>
            )}
          </div>

          <div className="toolbar-filters">
            <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)}>
              <option value="All">Status: All</option>
              <option value="Pending">Pending</option>
              <option value="In Progress">In Progress</option>
              <option value="Completed">Completed</option>
            </select>

            <select value={priorityFilter} onChange={(e) => setPriorityFilter(e.target.value)}>
              <option value="All">Priority: All</option>
              <option value="High">High Priority</option>
              <option value="Medium">Medium Priority</option>
              <option value="Low">Low Priority</option>
            </select>

            <select value={categoryFilter} onChange={(e) => setCategoryFilter(e.target.value)}>
              <option value="All">Category: All</option>
              <option value="Development">Development</option>
              <option value="Design">Design</option>
              <option value="Security">Security</option>
              <option value="DevOps">DevOps</option>
              <option value="General">General</option>
            </select>
          </div>

          <button className="btn btn-primary btn-add-task" onClick={openCreateModal}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <line x1="12" y1="5" x2="12" y2="19"></line>
              <line x1="5" y1="12" x2="19" y2="12"></line>
            </svg>
            New Task
          </button>
        </div>

        {/* Task List Container */}
        {loading ? (
          <div className="task-loading glass-card">
            <div className="spinner"></div>
            <p>Loading project tasks from Express REST API...</p>
          </div>
        ) : error ? (
          <div className="task-error glass-card text-center">
            <p className="error-text">⚠️ {error}</p>
            <button className="btn btn-secondary mt-2" onClick={fetchTasks}>Retry Connection</button>
          </div>
        ) : filteredTasks.length === 0 ? (
          <div className="task-empty glass-card text-center">
            <div className="empty-icon">📝</div>
            <h3>No tasks found</h3>
            <p>Try adjusting your search criteria or create a new task!</p>
            <button className="btn btn-primary mt-3" onClick={openCreateModal}>+ Create Task</button>
          </div>
        ) : (
          <div className="tasks-grid">
            {filteredTasks.map(task => (
              <div key={task.id} className={`task-card glass-card ${task.status === 'Completed' ? 'task-completed' : ''}`}>
                <div className="task-card-header">
                  <button 
                    className={`checkbox-toggle ${task.status === 'Completed' ? 'checked' : ''}`}
                    onClick={() => toggleTaskStatus(task)}
                    title={task.status === 'Completed' ? 'Mark as Pending' : 'Mark as Completed'}
                  >
                    {task.status === 'Completed' && (
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
                        <polyline points="20 6 9 17 4 12"></polyline>
                      </svg>
                    )}
                  </button>

                  <div className="task-badges">
                    <span className={`badge-pill ${getPriorityBadgeClass(task.priority)}`}>
                      {task.priority}
                    </span>
                    <span className={`badge-pill ${getStatusBadgeClass(task.status)}`}>
                      {task.status}
                    </span>
                  </div>

                  <div className="task-actions">
                    <button className="action-icon-btn" onClick={() => openEditModal(task)} title="Edit Task">
                      ✏️
                    </button>
                    <button className="action-icon-btn delete-btn" onClick={() => deleteTask(task.id)} title="Delete Task">
                      🗑️
                    </button>
                  </div>
                </div>

                <div className="task-card-body">
                  <h4 className="task-title">{task.title}</h4>
                  {task.description && <p className="task-description">{task.description}</p>}
                </div>

                <div className="task-card-footer">
                  <div className="task-meta">
                    <span className="meta-category">🏷️ {task.category}</span>
                    {task.dueDate && <span className="meta-date">📅 Due: {task.dueDate}</span>}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Create / Edit Modal */}
      {isModalOpen && (
        <div className="modal-overlay" onClick={() => setIsModalOpen(false)}>
          <div className="modal-content glass-card task-modal" onClick={e => e.stopPropagation()}>
            <div className="modal-header">
              <h3>{editingTask ? 'Edit Task' : 'Create New Task'}</h3>
              <button className="close-modal-btn" onClick={() => setIsModalOpen(false)}>×</button>
            </div>

            <form onSubmit={handleSubmitTask} className="task-form">
              <div className="form-group">
                <label>Task Title *</label>
                <input 
                  type="text" 
                  name="title" 
                  required
                  placeholder="e.g. Build User Dashboard Component" 
                  value={formData.title} 
                  onChange={handleInputChange}
                />
              </div>

              <div className="form-group">
                <label>Description</label>
                <textarea 
                  name="description" 
                  rows="3"
                  placeholder="Provide context or details about this task..."
                  value={formData.description}
                  onChange={handleInputChange}
                ></textarea>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label>Category</label>
                  <select name="category" value={formData.category} onChange={handleInputChange}>
                    <option value="Development">Development</option>
                    <option value="Design">Design</option>
                    <option value="Security">Security</option>
                    <option value="DevOps">DevOps</option>
                    <option value="General">General</option>
                  </select>
                </div>

                <div className="form-group">
                  <label>Priority</label>
                  <select name="priority" value={formData.priority} onChange={handleInputChange}>
                    <option value="High">High</option>
                    <option value="Medium">Medium</option>
                    <option value="Low">Low</option>
                  </select>
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label>Status</label>
                  <select name="status" value={formData.status} onChange={handleInputChange}>
                    <option value="Pending">Pending</option>
                    <option value="In Progress">In Progress</option>
                    <option value="Completed">Completed</option>
                  </select>
                </div>

                <div className="form-group">
                  <label>Due Date</label>
                  <input 
                    type="date" 
                    name="dueDate" 
                    value={formData.dueDate} 
                    onChange={handleInputChange}
                  />
                </div>
              </div>

              <div className="modal-actions">
                <button type="button" className="btn btn-secondary" onClick={() => setIsModalOpen(false)}>
                  Cancel
                </button>
                <button type="submit" className="btn btn-primary">
                  {editingTask ? 'Save Changes' : 'Create Task'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </section>
  );
}

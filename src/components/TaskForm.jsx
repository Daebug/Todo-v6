import { useState } from 'react';
import { useTasks } from '../context/TaskContext';
import { XMarkIcon } from './Icons';
import '../styles/TaskForm.css';

const TaskForm = ({ onClose, currentProject, editTask = null }) => {
  const { addTask, updateTask, projects } = useTasks();
  
  // Initialize form state from task or default values
  const [formData, setFormData] = useState({
    id: editTask?.id || Date.now(),
    title: editTask?.title || '',
    project: editTask?.project || currentProject,
    priority: editTask?.priority || 'medium',
    date: editTask?.date || new Date().toISOString().split('T')[0],
    notes: editTask?.notes || '',
    completed: editTask?.completed || false,
    createdAt: editTask?.createdAt || new Date().toISOString()
  });
  
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };
  
  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (!formData.title.trim()) return;
    
    if (editTask) {
      updateTask(formData);
    } else {
      addTask(formData);
    }
    
    onClose();
  };
  
  return (
    <div className="modal-overlay">
      <div className="task-form-modal">
        <div className="modal-header">
          <h2>{editTask ? 'Edit Task' : 'Add Task'}</h2>
          <button className="close-btn" onClick={onClose}>
            <XMarkIcon />
          </button>
        </div>
        
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="title">Task Title</label>
            <input
              type="text"
              id="title"
              name="title"
              value={formData.title}
              onChange={handleChange}
              placeholder="What needs to be done?"
              autoFocus
              required
            />
          </div>
          
          <div className="form-row">
            <div className="form-group">
              <label htmlFor="project">Project</label>
              <select
                id="project"
                name="project"
                value={formData.project}
                onChange={handleChange}
              >
                {projects.map(project => (
                  <option key={project} value={project}>
                    {project}
                  </option>
                ))}
              </select>
            </div>
            
            <div className="form-group">
              <label htmlFor="priority">Priority</label>
              <select
                id="priority"
                name="priority"
                value={formData.priority}
                onChange={handleChange}
              >
                <option value="low">Low</option>
                <option value="medium">Medium</option>
                <option value="high">High</option>
              </select>
            </div>
          </div>
          
          <div className="form-group">
            <label htmlFor="date">Due Date</label>
            <input
              type="date"
              id="date"
              name="date"
              value={formData.date}
              onChange={handleChange}
              min={new Date().toISOString().split('T')[0]}
            />
          </div>
          
          <div className="form-group">
            <label htmlFor="notes">Notes</label>
            <textarea
              id="notes"
              name="notes"
              value={formData.notes}
              onChange={handleChange}
              placeholder="Add notes or details here..."
              rows="4"
            />
          </div>
          
          <div className="form-actions">
            <button type="button" className="cancel-button" onClick={onClose}>
              Cancel
            </button>
            <button type="submit" className="submit-button">
              {editTask ? 'Save Changes' : 'Add Task'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default TaskForm;
import { useTasks } from '../context/TaskContext';
import { XMarkIcon, EditIcon, TrashIcon, CheckCircleIcon } from './Icons';
import TaskForm from './TaskForm';
import '../styles/TaskDetail.css';

const TaskDetail = ({ task, onClose, isEditing, onEdit, onFinishEdit }) => {
  const { toggleTask, deleteTask } = useTasks();
  
  // Format due date
  const formatDate = (dateString) => {
    const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
    return new Date(dateString).toLocaleDateString(undefined, options);
  };
  
  // Get priority display text
  const getPriorityText = () => {
    const priorities = {
      low: 'Low Priority',
      medium: 'Medium Priority',
      high: 'High Priority'
    };
    return priorities[task.priority] || 'Priority not set';
  };
  
  // Get priority class
  const getPriorityClass = () => {
    return `priority-badge ${task.priority}`;
  };
  
  // Handle delete task
  const handleDelete = () => {
    if (window.confirm('Are you sure you want to delete this task?')) {
      deleteTask(task.id);
      onClose();
    }
  };
  
  // If in edit mode, show the task form
  if (isEditing) {
    return (
      <TaskForm
        editTask={task}
        onClose={() => {
          onFinishEdit();
          onClose();
        }}
      />
    );
  }
  
  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="task-detail-modal" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <div className="modal-title">
            <span className={`priority-dot ${task.priority}`}></span>
            <h2>Task Details</h2>
          </div>
          <button className="close-btn" onClick={onClose}>
            <XMarkIcon />
          </button>
        </div>
        
        <div className="task-detail-content">
          <div className="task-header">
            <div className="task-title-wrapper">
              <div className="task-checkbox-large">
                <input
                  type="checkbox"
                  checked={task.completed}
                  onChange={() => toggleTask(task.id)}
                  id="task-detail-checkbox"
                />
                <label htmlFor="task-detail-checkbox">
                  <CheckCircleIcon />
                </label>
              </div>
              <h3 className={`task-title-large ${task.completed ? 'completed' : ''}`}>
                {task.title}
              </h3>
            </div>
            <span className={getPriorityClass()}>{getPriorityText()}</span>
          </div>
          
          <div className="task-meta">
            <div className="meta-item">
              <span className="meta-label">Project:</span>
              <span className="meta-value">{task.project}</span>
            </div>
            <div className="meta-item">
              <span className="meta-label">Due Date:</span>
              <span className="meta-value">{formatDate(task.date)}</span>
            </div>
          </div>
          
          {task.notes && (
            <div className="task-notes">
              <h4>Notes</h4>
              <p>{task.notes}</p>
            </div>
          )}
        </div>
        
        <div className="task-detail-actions">
          <button className="edit-btn" onClick={onEdit}>
            <EditIcon />
            <span>Edit</span>
          </button>
          <button className="delete-btn" onClick={handleDelete}>
            <TrashIcon />
            <span>Delete</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default TaskDetail;
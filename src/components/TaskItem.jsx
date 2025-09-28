import { useTasks } from '../context/TaskContext';
import '../styles/TaskItem.css';

const TaskItem = ({ task, onClick }) => {
  const { toggleTask } = useTasks();
  
  // Format due date
  const formatDate = (dateString) => {
    const options = { month: 'short', day: 'numeric' };
    return new Date(dateString).toLocaleDateString(undefined, options);
  };
  
  // Determine if task is due today
  const isToday = (dateString) => {
    const today = new Date().toISOString().split('T')[0];
    return dateString === today;
  };
  
  // Determine if task is overdue
  const isOverdue = (dateString) => {
    const today = new Date().toISOString().split('T')[0];
    return dateString < today && !task.completed;
  };
  
  // Get appropriate classes based on task status
  const getDateClasses = () => {
    if (task.completed) return 'task-date completed';
    if (isOverdue(task.date)) return 'task-date overdue';
    if (isToday(task.date)) return 'task-date today';
    return 'task-date';
  };
  
  // Get appropriate classes based on priority
  const getPriorityClasses = () => {
    return `priority-indicator ${task.priority}`;
  };
  
  return (
    <div className={`task-item ${task.completed ? 'completed' : ''}`}>
      <div className="task-checkbox-container">
        <input
          type="checkbox"
          checked={task.completed}
          onChange={(e) => {
            e.stopPropagation();
            toggleTask(task.id);
          }}
          className="task-checkbox"
        />
      </div>
      
      <div className="task-content" onClick={onClick}>
        <div className="task-title-row">
          <span className={getPriorityClasses()}></span>
          <h3 className="task-title">{task.title}</h3>
        </div>
        
        <div className="task-details">
          <span className="task-project">{task.project}</span>
          <span className={getDateClasses()}>
            {isToday(task.date) ? 'Today' : formatDate(task.date)}
          </span>
        </div>
      </div>
    </div>
  );
};

export default TaskItem;
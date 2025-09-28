
import '../styles/EmptyState.css';

const EmptyState = ({ project, filter, onAddTask }) => {
  // Get appropriate message based on the current view
  const getMessage = () => {
    if (filter === 'completed') {
      return {
        title: 'No completed tasks',
        description: 'Your completed tasks will appear here.'
      };
    }
    
    if (filter === 'today') {
      return {
        title: 'No tasks for today',
        description: 'Enjoy your free time or add some tasks!'
      };
    }
    
    if (filter === 'upcoming') {
      return {
        title: 'No upcoming tasks',
        description: 'Nothing planned for the future yet.'
      };
    }
    
    return {
      title: `No tasks in ${project}`,
      description: 'Add a task to get started.'
    };
  };
  
  const message = getMessage();
  
  return (
    <div className="empty-state">
      <div className="empty-icon">
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor">
          <path d="M19 5H5v14h14V5zm-2 10h-3.5v-3.5H7v-5l2.5 2.5L12 5l2.5 2.5L17 5v10z" />
        </svg>
      </div>
      <h2>{message.title}</h2>
      <p>{message.description}</p>
      
      {filter !== 'completed' && (
        <button className="add-task-empty" onClick={onAddTask}>
          Add Task
        </button>
      )}
    </div>
  );
};

export default EmptyState;
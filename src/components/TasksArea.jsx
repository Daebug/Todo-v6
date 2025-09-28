import { useState } from 'react';
import { useTasks } from '../context/TaskContext';
import TaskForm from './TaskForm';
import TaskItem from './TaskItem';
import TaskDetail from './TaskDetail';
import SearchBar from './SearchBar';
import EmptyState from './EmptyState';
import '../styles/TasksArea.css';

const TasksArea = () => {
  const { 
    currentProject, 
    currentFilter, 
    getFilteredTasks 
  } = useTasks();
  
  const [selectedTask, setSelectedTask] = useState(null);
  const [showAddTask, setShowAddTask] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  
  const filteredTasks = getFilteredTasks();
  
  // Get the title for the current view
  const getTitle = () => {
    if (currentFilter === 'all') {
      return currentProject;
    }
    
    const filterTitles = {
      today: "Today's Tasks",
      upcoming: 'Upcoming Tasks',
      completed: 'Completed Tasks'
    };
    
    return filterTitles[currentFilter] || currentProject;
  };
  
  return (
    <div className="tasks-area">
      <div className="tasks-header">
        <h1>{getTitle()}</h1>
        <SearchBar />
      </div>
      
      <button className="add-task-btn" onClick={() => setShowAddTask(true)}>
        Add Task
      </button>
      
      <div className="tasks-list">
        {filteredTasks.length > 0 ? (
          filteredTasks.map(task => (
            <TaskItem 
              key={task.id} 
              task={task} 
              onClick={() => setSelectedTask(task)}
            />
          ))
        ) : (
          <EmptyState 
            project={currentProject} 
            filter={currentFilter} 
            onAddTask={() => setShowAddTask(true)}
          />
        )}
      </div>
      
      {/* Task form modal */}
      {showAddTask && (
        <TaskForm 
          onClose={() => setShowAddTask(false)}
          currentProject={currentProject}
        />
      )}
      
      {/* Task detail modal */}
      {selectedTask && (
        <TaskDetail
          task={selectedTask}
          onClose={() => {
            setSelectedTask(null);
            setIsEditing(false);
          }}
          isEditing={isEditing}
          onEdit={() => setIsEditing(true)}
          onFinishEdit={() => setIsEditing(false)}
        />
      )}
    </div>
  );
};

export default TasksArea;
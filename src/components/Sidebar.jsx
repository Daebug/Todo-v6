import { useState } from 'react';
import { useTasks } from '../context/TaskContext';
import { useTheme } from '../context/ThemeContext';
import '../styles/Sidebar.css';

// Icons for sidebar
import { 
  InboxIcon, 
  CalendarIcon, 
  CheckCircleIcon, 
  PlusIcon, 
  SunIcon, 
  MoonIcon, 
  XMarkIcon 
} from './Icons';

const Sidebar = ({ mobileMenuOpen, onClose }) => {
  const { 
    projects, 
    currentProject, 
    setCurrentProject, 
    currentFilter, 
    setFilter, 
    addProject, 
    tasks 
  } = useTasks();
  
  const { theme, toggleTheme } = useTheme();
  const [newProject, setNewProject] = useState('');
  const [isAddingProject, setIsAddingProject] = useState(false);
  
  // Count tasks for each project
  const getProjectTaskCount = (project) => {
    return tasks.filter(task => task.project === project && !task.completed).length;
  };
  
  // Count tasks for each filter
  const getFilterTaskCount = (filter) => {
    const today = new Date().toISOString().split('T')[0];
    
    switch(filter) {
      case 'today':
        return tasks.filter(task => !task.completed && task.date === today).length;
      case 'upcoming':
        return tasks.filter(task => !task.completed && task.date >= today).length;
      case 'completed':
        return tasks.filter(task => task.completed).length;
      default:
        return tasks.filter(task => !task.completed).length;
    }
  };
  
  const handleAddProject = (e) => {
    e.preventDefault();
    if (newProject.trim() && !projects.includes(newProject.trim())) {
      addProject(newProject.trim());
      setNewProject('');
      setIsAddingProject(false);
    }
  };
  
  const sidebarClass = mobileMenuOpen 
    ? 'sidebar sidebar-mobile sidebar-open' 
    : 'sidebar sidebar-mobile';
  
  return (
    <>
      <div className={sidebarClass}>
        <div className="sidebar-header">
          <h1 className="app-title">WorkFlow</h1>
          <button className="close-sidebar-btn" onClick={onClose}>
            <XMarkIcon />
          </button>
        </div>
        
        <div className="sidebar-section">
          <h2 className="sidebar-heading">Filters</h2>
          <ul className="sidebar-list">
            <li 
              className={currentFilter === 'all' ? 'active' : ''}
              onClick={() => {
                setFilter('all');
                onClose();
              }}
            >
              <InboxIcon />
              <span>All Tasks</span>
              <span className="count">{getFilterTaskCount('all')}</span>
            </li>
            <li 
              className={currentFilter === 'today' ? 'active' : ''}
              onClick={() => {
                setFilter('today');
                onClose();
              }}
            >
              <CalendarIcon />
              <span>Today</span>
              <span className="count">{getFilterTaskCount('today')}</span>
            </li>
            <li 
              className={currentFilter === 'upcoming' ? 'active' : ''}
              onClick={() => {
                setFilter('upcoming');
                onClose();
              }}
            >
              <CalendarIcon />
              <span>Upcoming</span>
              <span className="count">{getFilterTaskCount('upcoming')}</span>
            </li>
            <li 
              className={currentFilter === 'completed' ? 'active' : ''}
              onClick={() => {
                setFilter('completed');
                onClose();
              }}
            >
              <CheckCircleIcon />
              <span>Completed</span>
              <span className="count">{getFilterTaskCount('completed')}</span>
            </li>
          </ul>
        </div>
        
        <div className="sidebar-section">
          <h2 className="sidebar-heading">Projects</h2>
          <ul className="sidebar-list">
            {projects.map(project => (
              <li 
                key={project}
                className={currentProject === project ? 'active' : ''}
                onClick={() => {
                  setCurrentProject(project);
                  setFilter('all');
                  onClose();
                }}
              >
                <span className="project-circle"></span>
                <span>{project}</span>
                <span className="count">{getProjectTaskCount(project)}</span>
              </li>
            ))}
          </ul>
          
          {isAddingProject ? (
            <form onSubmit={handleAddProject} className="add-project-form">
              <input
                type="text"
                placeholder="Project name"
                value={newProject}
                onChange={(e) => setNewProject(e.target.value)}
                autoFocus
              />
              <div className="add-project-actions">
                <button type="submit" className="add-btn">Add</button>
                <button 
                  type="button" 
                  className="cancel-btn"
                  onClick={() => {
                    setIsAddingProject(false);
                    setNewProject('');
                  }}
                >
                  Cancel
                </button>
              </div>
            </form>
          ) : (
            <button className="add-project-btn" onClick={() => setIsAddingProject(true)}>
              <PlusIcon />
              <span>Add Project</span>
            </button>
          )}
        </div>
        
        <div className="sidebar-footer">
          <button className="theme-toggle" onClick={toggleTheme}>
            {theme === 'light' ? <MoonIcon /> : <SunIcon />}
            <span>{theme === 'light' ? 'Dark Mode' : 'Light Mode'}</span>
          </button>
        </div>
      </div>
      
      {/* Backdrop for mobile */}
      {mobileMenuOpen && <div className="sidebar-backdrop" onClick={onClose}></div>}
    </>
  );
};

export default Sidebar;
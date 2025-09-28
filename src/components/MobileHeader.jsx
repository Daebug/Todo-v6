import { MenuIcon } from './Icons';
import { useTasks } from '../context/TaskContext';
import '../styles/MobileHeader.css';

const MobileHeader = ({ onMenuToggle }) => {
  const { currentProject, currentFilter } = useTasks();
  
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
    <div className="mobile-header">
      <button className="menu-button" onClick={onMenuToggle}>
        <MenuIcon />
      </button>
      <h1 className="mobile-title">{getTitle()}</h1>
    </div>
  );
};

export default MobileHeader;
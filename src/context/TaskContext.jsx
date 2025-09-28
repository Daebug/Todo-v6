import { createContext, useContext, useReducer, useEffect } from 'react';

// Initial state
const initialState = {
  tasks: [],
  projects: ['Inbox', 'Work', 'Personal', 'Shopping', 'Health'],
  currentProject: 'Inbox',
  currentFilter: 'all', // all, today, upcoming, completed
  searchQuery: '',
};

// Action types
const ADD_TASK = 'ADD_TASK';
const TOGGLE_TASK = 'TOGGLE_TASK';
const DELETE_TASK = 'DELETE_TASK';
const UPDATE_TASK = 'UPDATE_TASK';
const SET_CURRENT_PROJECT = 'SET_CURRENT_PROJECT';
const SET_FILTER = 'SET_FILTER';
const ADD_PROJECT = 'ADD_PROJECT';
const SET_SEARCH_QUERY = 'SET_SEARCH_QUERY';

// Reducer function
const taskReducer = (state, action) => {
  switch (action.type) {
    case ADD_TASK:
      return {
        ...state,
        tasks: [...state.tasks, action.payload],
      };
    case TOGGLE_TASK:
      return {
        ...state,
        tasks: state.tasks.map(task =>
          task.id === action.payload
            ? { ...task, completed: !task.completed }
            : task
        ),
      };
    case DELETE_TASK:
      return {
        ...state,
        tasks: state.tasks.filter(task => task.id !== action.payload),
      };
    case UPDATE_TASK:
      return {
        ...state,
        tasks: state.tasks.map(task =>
          task.id === action.payload.id ? action.payload : task
        ),
      };
    case SET_CURRENT_PROJECT:
      return {
        ...state,
        currentProject: action.payload,
      };
    case SET_FILTER:
      return {
        ...state,
        currentFilter: action.payload,
      };
    case ADD_PROJECT:
      return {
        ...state,
        projects: [...state.projects, action.payload],
      };
    case SET_SEARCH_QUERY:
      return {
        ...state,
        searchQuery: action.payload,
      };
    default:
      return state;
  }
};

// Create context
const TaskContext = createContext();

// Provider component
export const TaskProvider = ({ children }) => {
  // Initialize state from localStorage or use initialState
  const [state, dispatch] = useReducer(taskReducer, initialState, () => {
    const savedState = localStorage.getItem('workflowTasks');
    return savedState ? JSON.parse(savedState) : initialState;
  });
  
  // Save state to localStorage whenever it changes
  useEffect(() => {
    localStorage.setItem('workflowTasks', JSON.stringify(state));
  }, [state]);
  
  // Convenience functions for dispatching actions
  const addTask = (task) => {
    dispatch({ type: ADD_TASK, payload: task });
  };
  
  const toggleTask = (taskId) => {
    dispatch({ type: TOGGLE_TASK, payload: taskId });
  };
  
  const deleteTask = (taskId) => {
    dispatch({ type: DELETE_TASK, payload: taskId });
  };
  
  const updateTask = (task) => {
    dispatch({ type: UPDATE_TASK, payload: task });
  };
  
  const setCurrentProject = (project) => {
    dispatch({ type: SET_CURRENT_PROJECT, payload: project });
  };
  
  const setFilter = (filter) => {
    dispatch({ type: SET_FILTER, payload: filter });
  };
  
  const addProject = (project) => {
    dispatch({ type: ADD_PROJECT, payload: project });
  };
  
  const setSearchQuery = (query) => {
    dispatch({ type: SET_SEARCH_QUERY, payload: query });
  };
  
  // Get filtered tasks based on current project and filter
  const getFilteredTasks = () => {
    let filteredTasks = [...state.tasks];
    
    // Apply project filter
    if (state.currentProject !== 'All') {
      filteredTasks = filteredTasks.filter(
        task => task.project === state.currentProject
      );
    }
    
    // Apply date/status filter
    const today = new Date().toISOString().split('T')[0];
    
    switch (state.currentFilter) {
      case 'today':
        filteredTasks = filteredTasks.filter(task => task.date === today);
        break;
      case 'upcoming':
        filteredTasks = filteredTasks.filter(task => task.date >= today);
        break;
      case 'completed':
        filteredTasks = filteredTasks.filter(task => task.completed);
        break;
      default: // 'all'
        break;
    }
    
    // Apply search filter
    if (state.searchQuery) {
      const query = state.searchQuery.toLowerCase();
      filteredTasks = filteredTasks.filter(
        task => 
          task.title.toLowerCase().includes(query) || 
          (task.notes && task.notes.toLowerCase().includes(query))
      );
    }
    
    return filteredTasks;
  };

  return (
    <TaskContext.Provider
      value={{
        ...state,
        addTask,
        toggleTask,
        deleteTask,
        updateTask,
        setCurrentProject,
        setFilter,
        addProject,
        setSearchQuery,
        getFilteredTasks,
      }}
    >
      {children}
    </TaskContext.Provider>
  );
};

// Custom hook for using the task context
export const useTasks = () => {
  const context = useContext(TaskContext);
  if (!context) {
    throw new Error('useTasks must be used within a TaskProvider');
  }
  return context;
};
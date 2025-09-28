# WorkFlow - Task Management Application

A modern, responsive task management application built with React and Vite. WorkFlow helps you organize your tasks across different projects with filtering, searching, and priority management capabilities.

## Features

### Core Functionality
- **Task Management**: Create, edit, delete, and toggle task completion
- **Project Organization**: Categorize tasks into projects (Inbox, Work, Personal, Shopping, Health)
- **Priority Levels**: Set task priorities (Low, Medium, High)
- **Due Dates**: Assign and track task due dates
- **Notes**: Add detailed notes to tasks
- **Search**: Search through tasks by title and notes
- **Filtering**: Filter tasks by status (All, Today, Upcoming, Completed)

### User Experience
- **Dark/Light Theme**: Toggle between light and dark themes
- **Mobile Responsive**: Optimized for mobile devices with responsive design
- **Persistent Storage**: Tasks and preferences saved to localStorage
- **Real-time Updates**: Instant UI updates using React Context

### Technical Features
- **State Management**: Uses React Context API with useReducer for task state
- **Theme System**: Dedicated theme context with localStorage persistence
- **Component Architecture**: Modular component structure with separation of concerns

## Technology Stack

- **Frontend Framework**: React 19.0.0
- **Build Tool**: Vite 6.2.0
- **Development**: Hot module replacement with Vite dev server
- **Linting**: ESLint with React hooks and refresh plugins
- **Styling**: CSS with CSS custom properties for theming

## Project Structure

```
src/
├── components/           # React components
│   ├── TasksArea.jsx    # Main task display area
│   ├── TaskForm.jsx     # Task creation/editing form
│   ├── TaskItem.jsx     # Individual task component
│   ├── TaskDetail.jsx   # Task detail view
│   ├── SearchBar.jsx    # Search functionality
│   ├── EmptyState.jsx   # Empty state component
│   ├── MobileHeader.jsx # Mobile navigation header
│   ├── Sidebar.jsx      # Navigation sidebar
│   └── Icons.jsx        # Icon components
├── context/             # React Context providers
│   ├── TaskContext.jsx  # Task state management
│   └── ThemeContext.jsx # Theme state management
├── styles/              # Component-specific CSS files
├── App.jsx              # Main application component
├── main.jsx            # Application entry point
├── App.css             # Global app styles
└── index.css           # Global base styles
```

## Getting Started

### Prerequisites
- Node.js (version 16 or higher)
- npm or yarn package manager

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd WorkFlow
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and navigate to `http://localhost:5173`

### Available Scripts

- `npm run dev` - Start development server with hot reload
- `npm run build` - Build the application for production
- `npm run preview` - Preview the production build locally
- `npm run lint` - Run ESLint to check code quality

## Usage

### Managing Tasks
1. Click the "Add Task" button to create a new task
2. Fill in the task details including title, project, priority, due date, and notes
3. Use the sidebar to switch between projects and filters
4. Click on tasks to view details or edit them
5. Use the search bar to find specific tasks

### Theme Switching
- Use the theme toggle button in the sidebar to switch between light and dark modes
- Your theme preference is automatically saved

### Mobile Usage
- On mobile devices, use the hamburger menu to access the sidebar
- All features are available and optimized for touch interaction

## Data Persistence

The application uses localStorage to persist:
- All task data
- Current project and filter selections
- Theme preferences
- Search queries

Data is automatically saved whenever changes are made and restored when the application loads.

## Browser Support

- Modern browsers with ES6+ support
- Chrome 60+
- Firefox 60+
- Safari 12+
- Edge 79+

## Development

### Code Structure
- **Context Pattern**: Uses React Context API for state management
- **Component Composition**: Modular components with clear responsibilities
- **Hooks**: Custom hooks for context consumption (`useTasks`, `useTheme`)
- **Reducer Pattern**: Uses useReducer for complex task state management

### Styling
- CSS custom properties for theming
- Mobile-first responsive design
- Component-scoped CSS files
- BEM-like naming conventions

## Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

This project is licensed under the MIT License.

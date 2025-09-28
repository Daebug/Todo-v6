import { useState } from 'react';
import './App.css';
import Sidebar from './components/Sidebar';
import TasksArea from './components/TasksArea';
import { TaskProvider } from './context/TaskContext';
import { ThemeProvider } from './context/ThemeContext';
import MobileHeader from './components/MobileHeader';

function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  
  return (
    <ThemeProvider>
      <TaskProvider>
        <div className="app">
          <MobileHeader onMenuToggle={() => setMobileMenuOpen(!mobileMenuOpen)} />
          <Sidebar mobileMenuOpen={mobileMenuOpen} onClose={() => setMobileMenuOpen(false)} />
          <TasksArea />
        </div>
      </TaskProvider>
    </ThemeProvider>
  );
}

export default App;
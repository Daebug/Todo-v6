import { useState } from 'react';
import { useTasks } from '../context/TaskContext';
import { SearchIcon, XMarkIcon } from './Icons';
import '../styles/SearchBar.css';

const SearchBar = () => {
  const { searchQuery, setSearchQuery } = useTasks();
  const [isFocused, setIsFocused] = useState(false);
  
  const handleChange = (e) => {
    setSearchQuery(e.target.value);
  };
  
  const clearSearch = () => {
    setSearchQuery('');
  };
  
  return (
    <div className={`search-bar ${isFocused ? 'focused' : ''}`}>
      <SearchIcon />
      <input
        type="text"
        placeholder="Search tasks..."
        value={searchQuery}
        onChange={handleChange}
        onFocus={() => setIsFocused(true)}
        onBlur={() => setIsFocused(false)}
      />
      {searchQuery && (
        <button className="clear-search" onClick={clearSearch}>
          <XMarkIcon />
        </button>
      )}
    </div>
  );
};

export default SearchBar;
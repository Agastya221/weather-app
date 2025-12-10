import { useState } from 'react';

const SearchBar = ({ onSearch, defaultValue = '' }) => {
  const [inputValue, setInputValue] = useState(defaultValue);
  const [isFocused, setIsFocused] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (inputValue.trim()) {
      onSearch(inputValue.trim());
    }
  };

  return (
    <div className="animate-fade-in">
      <form onSubmit={handleSubmit} className="search-container glass rounded-3xl p-2 shadow-2xl relative overflow-hidden">
        {/* Animated border gradient */}
        <div className={`absolute inset-0 bg-gradient-to-r from-primary-500 via-purple-500 to-pink-500 opacity-0 transition-opacity duration-300 ${isFocused ? 'opacity-20' : ''}`}></div>
        
        <div className="relative flex gap-3 items-center">
          {/* Search Icon with animation */}
          <div className="relative pl-4">
            <svg
              className={`w-6 h-6 text-white/50 transition-all duration-300 ${isFocused ? 'text-primary-400 scale-110' : ''}`}
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
              />
            </svg>
            {isFocused && (
              <div className="absolute inset-0 bg-primary-400 rounded-full blur-xl opacity-30 animate-pulse"></div>
            )}
          </div>

          {/* Input field */}
          <input
            type="text"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            onFocus={() => setIsFocused(true)}
            onBlur={() => setIsFocused(false)}
            placeholder="Search for any city..."
            className="flex-1 bg-transparent border-none outline-none text-white placeholder-white/40 px-4 py-4 text-lg font-medium"
            autoComplete="off"
          />

          {/* Clear button */}
          {inputValue && (
            <button
              type="button"
              onClick={() => setInputValue('')}
              className="mr-2 p-2 rounded-full hover:bg-white/10 transition-all duration-300 group"
            >
              <svg
                className="w-5 h-5 text-white/50 group-hover:text-white/80 group-hover:rotate-90 transition-all duration-300"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            </button>
          )}

          {/* Search button with enhanced effects */}
          <button
            type="submit"
            className="btn-primary gradient-bg px-8 py-4 rounded-2xl font-bold text-white shadow-lg flex items-center gap-3 group relative z-10"
          >
            <span className="relative z-10">Search</span>
            <svg
              className="w-6 h-6 group-hover:translate-x-2 transition-transform duration-300 relative z-10"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M13 7l5 5m0 0l-5 5m5-5H6"
              />
            </svg>
          </button>
        </div>

        {/* Bottom glow effect */}
        {isFocused && (
          <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-3/4 h-1 bg-gradient-to-r from-transparent via-primary-500 to-transparent blur-sm"></div>
        )}
      </form>

      {/* Quick suggestions */}
      <div className="mt-4 flex flex-wrap gap-2 justify-center">
        {['London', 'New York', 'Tokyo', 'Paris', 'Dubai'].map((city) => (
          <button
            key={city}
            onClick={() => {
              setInputValue(city);
              onSearch(city);
            }}
            className="glass glass-hover px-4 py-2 rounded-full text-sm font-medium text-white/70 hover:text-white transition-all duration-300"
          >
            {city}
          </button>
        ))}
      </div>
    </div>
  );
};

export default SearchBar;

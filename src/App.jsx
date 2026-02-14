import React, { useCallback, useEffect } from 'react';
import MapView from './components/MapView';
import Sidebar from './components/Sidebar';
import SearchBar from './components/SearchBar';
import Legend from './components/Legend';
import useMapState from './hooks/useMapState';
import useColleges from './hooks/useColleges';

/**
 * Utility to slugify a state name.
 */
function slugify(str) {
  return str
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9 -]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-');
}

/**
 * App — Root component.
 * Wires up all state management, hooks, and components.
 */
function App() {
  const {
    selectedStateSlug,
    selectedStateName,
    filters,
    searchQuery,
    darkMode,
    monochrome,
    sidebarOpen,
    selectState,
    toggleTypeFilter,
    setSearchQuery,
    toggleDarkMode,
    toggleMonochrome,
    setSidebarOpen,
  } = useMapState();

  const {
    allColleges,
    stateColleges,
    filteredColleges,
    searchResults,
  } = useColleges(selectedStateName, filters, searchQuery);

  // Apply dark mode class to html element
  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  // Handle state selection from map
  const handleStateSelect = useCallback(
    (slug, name) => {
      selectState(slug, name);
      setSearchQuery('');
    },
    [selectState, setSearchQuery]
  );

  // Handle reset to country view
  const handleReset = useCallback(() => {
    selectState(null, null);
    setSearchQuery('');
  }, [selectState, setSearchQuery]);

  // Handle search result click — navigate to college's state
  const handleSearchResultClick = useCallback(
    (college) => {
      const slug = slugify(college.state);
      selectState(slug, college.state);
      setSearchQuery('');
    },
    [selectState, setSearchQuery]
  );

  // Handle college click from sidebar
  const handleCollegeClick = useCallback(
    (college) => {
      // For now, just scroll into view in sidebar
    },
    []
  );

  // Background gradient based on theme
  const bgGradient = monochrome
    ? "bg-gradient-to-br from-slate-950 via-gray-900 to-slate-950"
    : "bg-gradient-to-br from-slate-950 via-slate-900 to-indigo-950";

  return (
    <div className={`relative w-full h-screen overflow-hidden ${darkMode ? 'dark' : ''}`}>
      {/* Background gradient */}
      <div className={`absolute inset-0 ${bgGradient} z-0 transition-colors duration-500`} />

      {/* Map */}
      <div className={`absolute inset-0 z-10 transition-all duration-500 ${monochrome ? 'grayscale brightness-90 contrast-110' : ''}`}>
        <MapView
          selectedStateSlug={selectedStateSlug}
          selectedStateName={selectedStateName}
          onStateSelect={handleStateSelect}
          onReset={handleReset}
          filteredColleges={filteredColleges}
          onCollegeClick={handleCollegeClick}
          monochrome={monochrome}
        />
      </div>

      {/* Search bar */}
      <SearchBar
        searchResults={searchResults}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        onResultClick={handleSearchResultClick}
        darkMode={darkMode}
      />

      {/* Sidebar */}
      <Sidebar
        isOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
        selectedStateName={selectedStateName}
        stateColleges={stateColleges}
        filteredColleges={filteredColleges}
        filters={filters}
        onToggleType={toggleTypeFilter}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        onCollegeClick={handleCollegeClick}
        onBack={handleReset}
      />

      {/* Sidebar toggle (when sidebar is closed but state is selected) */}
      {selectedStateSlug && !sidebarOpen && (
        <button
          onClick={() => setSidebarOpen(true)}
          className="absolute top-4 left-4 z-[800] glass rounded-xl px-4 py-2.5 text-sm font-medium text-slate-200 hover:text-white hover:bg-indigo-500/20 transition-all flex items-center gap-2 animate-fade-in"
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <rect x="3" y="3" width="18" height="18" rx="2" ry="2" />
            <path d="M9 3v18" />
          </svg>
          {selectedStateName} ({filteredColleges.length})
        </button>
      )}

      {/* Legend */}
      <Legend visible={!!selectedStateSlug} />

      {/* Theme Controls (Bottom Left) */}
      <div className="absolute bottom-6 left-4 z-[800] flex flex-col gap-3">
        {/* Monochrome Toggle */}
        <button
          onClick={toggleMonochrome}
          className={`glass rounded-xl p-3 text-slate-300 hover:text-white transition-all ${monochrome ? 'bg-white/10 text-white' : 'hover:bg-indigo-500/20'}`}
          title={monochrome ? 'Switch to Color' : 'Switch to B&W'}
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="12" cy="12" r="10" />
            <path d="M12 2a10 10 0 0 0 0 20v-20z" fill={monochrome ? "currentColor" : "none"} />
          </svg>
        </button>

        {/* Dark Mode Toggle */}
        <button
          onClick={toggleDarkMode}
          className="glass rounded-xl p-3 text-slate-300 hover:text-white hover:bg-indigo-500/20 transition-all"
          title={darkMode ? 'Switch to light mode' : 'Switch to dark mode'}
        >
          {darkMode ? (
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="12" cy="12" r="5" />
              <path d="M12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42" />
            </svg>
          ) : (
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
            </svg>
          )}
        </button>
      </div>

      {/* Title branding */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-[800]">
        <div className="glass rounded-xl px-5 py-2.5 flex items-center gap-3">
          <div className={`w-2 h-2 rounded-full animate-pulse-dot ${monochrome ? 'bg-slate-400' : 'bg-indigo-400'}`} />
          <span className="text-sm font-semibold text-slate-200 tracking-wide">
            India Colleges Explorer
          </span>
          <span className="text-[10px] text-slate-500 font-medium px-2 py-0.5 rounded-full bg-slate-800/50 border border-slate-700/30">
            {allColleges.length} colleges
          </span>
        </div>
      </div>
    </div>
  );
}

export default App;

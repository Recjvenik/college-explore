import React, { memo, useState, useRef, useEffect } from 'react';

/**
 * Global search bar with dropdown results.
 * Searches across college name, city, and state.
 *
 * Props:
 *  - searchResults: array of matching colleges
 *  - searchQuery: current search string
 *  - onSearchChange: (query) => void
 *  - onResultClick: (college) => void — selects state and highlights college
 *  - darkMode: boolean
 */

const TYPE_COLORS = {
    central: '#EF4444',
    state: '#3B82F6',
    private: '#22C55E',
};

function SearchBar({ searchResults, searchQuery, onSearchChange, onResultClick }) {
    const [isFocused, setIsFocused] = useState(false);
    const wrapperRef = useRef(null);

    // Close dropdown on outside click
    useEffect(() => {
        function handleOutsideClick(e) {
            if (wrapperRef.current && !wrapperRef.current.contains(e.target)) {
                setIsFocused(false);
            }
        }
        document.addEventListener('mousedown', handleOutsideClick);
        return () => document.removeEventListener('mousedown', handleOutsideClick);
    }, []);

    const showDropdown = isFocused && searchQuery.trim().length > 0;

    return (
        <div
            ref={wrapperRef}
            className="absolute top-4 left-1/2 -translate-x-1/2 z-[800] w-[90%] max-w-md"
        >
            {/* Search input */}
            <div className={`
        glass rounded-2xl overflow-hidden transition-all duration-200
        ${isFocused ? 'ring-2 ring-indigo-500/40 shadow-lg shadow-indigo-500/10' : 'shadow-md'}
      `}>
                <div className="flex items-center px-4 py-3">
                    <svg
                        className="flex-shrink-0 text-slate-400"
                        width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"
                    >
                        <circle cx="11" cy="11" r="8" />
                        <path d="m21 21-4.35-4.35" />
                    </svg>
                    <input
                        type="text"
                        placeholder="Search colleges, cities, or states..."
                        value={searchQuery}
                        onChange={(e) => onSearchChange(e.target.value)}
                        onFocus={() => setIsFocused(true)}
                        className="flex-1 ml-3 bg-transparent border-none text-sm text-white placeholder-slate-500 focus:outline-none"
                    />
                    {searchQuery && (
                        <button
                            onClick={() => onSearchChange('')}
                            className="p-1 rounded-full hover:bg-slate-700/50 text-slate-400 hover:text-white transition-colors"
                        >
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                <path d="M18 6L6 18M6 6l12 12" />
                            </svg>
                        </button>
                    )}
                </div>
            </div>

            {/* Dropdown results */}
            {showDropdown && (
                <div className="mt-2 glass rounded-xl overflow-hidden animate-fade-in max-h-[320px] overflow-y-auto">
                    {searchResults.length === 0 ? (
                        <div className="px-4 py-6 text-center text-slate-500 text-sm">
                            No results found for "{searchQuery}"
                        </div>
                    ) : (
                        <div className="py-1">
                            {searchResults.map((college) => (
                                <button
                                    key={college.id}
                                    onClick={() => {
                                        onResultClick(college);
                                        setIsFocused(false);
                                    }}
                                    className="w-full text-left px-4 py-3 hover:bg-slate-700/40 transition-colors flex items-center gap-3"
                                >
                                    <span
                                        className="w-2.5 h-2.5 rounded-full flex-shrink-0"
                                        style={{ backgroundColor: TYPE_COLORS[college.type] }}
                                    />
                                    <div className="min-w-0">
                                        <p className="text-sm text-slate-200 font-medium truncate">
                                            {college.name}
                                        </p>
                                        <p className="text-xs text-slate-500">
                                            {college.city}, {college.state}
                                        </p>
                                    </div>
                                </button>
                            ))}
                        </div>
                    )}
                </div>
            )}
        </div>
    );
}

export default memo(SearchBar);

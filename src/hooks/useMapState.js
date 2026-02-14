import { useState, useCallback } from 'react';
import { useSearchParams } from 'react-router-dom';

/**
 * useMapState hook
 * Manages global application state:
 * - Selected state (URL synced)
 * - Search query
 * - Filters
 * - Dark mode
 * - Monochrome mode (B&W Theme)
 * - Sidebar visibility
 */
export default function useMapState() {
  const [searchParams, setSearchParams] = useSearchParams();

  // URL state: selected state slug
  const selectedStateSlug = searchParams.get('state') || null;
  const [selectedStateName, setSelectedStateName] = useState(null);

  // Local UI state
  const [searchQuery, setSearchQuery] = useState('');
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [darkMode, setDarkMode] = useState(true);
  const [monochrome, setMonochrome] = useState(false);

  // Filter state
  const [filters, setFilters] = useState({
    types: ['central', 'state', 'private'],
  });

  // Select a state (updates URL)
  const selectState = useCallback((slug, name) => {
    if (slug) {
      setSearchParams({ state: slug });
      setSelectedStateName(name);
      setSidebarOpen(true);
    } else {
      setSearchParams({});
      setSelectedStateName(null);
      setSidebarOpen(false);
    }
  }, [setSearchParams]);

  // Toggle college type filter
  const toggleTypeFilter = useCallback((type) => {
    setFilters((prev) => {
      const types = prev.types.includes(type)
        ? prev.types.filter((t) => t !== type)
        : [...prev.types, type];
      return { ...prev, types };
    });
  }, []);

  // Theme toggles
  const toggleDarkMode = useCallback(() => {
    setDarkMode((prev) => !prev);
  }, []);

  const toggleMonochrome = useCallback(() => {
    setMonochrome((prev) => !prev);
  }, []);

  return {
    selectedStateSlug,
    selectedStateName,
    searchQuery,
    setSearchQuery,
    sidebarOpen,
    setSidebarOpen,
    darkMode,
    toggleDarkMode,
    monochrome,
    toggleMonochrome,
    filters,
    selectState,
    toggleTypeFilter,
  };
}

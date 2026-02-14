import { useMemo } from 'react';
import collegesData from '../data/colleges.json';

/**
 * Custom hook for loading and filtering colleges.
 * Returns filtered colleges based on selected state, type filters, and search query.
 * Memoized for performance — only recalculates when dependencies change.
 *
 * @param {string|null} selectedStateName - Name of the selected state
 * @param {{ types: string[] }} filters - Active type filters
 * @param {string} searchQuery - Search query string
 * @returns {{ allColleges: Array, filteredColleges: Array, stateColleges: Array }}
 */
export default function useColleges(selectedStateName, filters, searchQuery) {
  // All colleges — in future, replace this with an API call
  const allColleges = useMemo(() => collegesData, []);

  // Colleges for the selected state
  const stateColleges = useMemo(() => {
    if (!selectedStateName) return [];
    return allColleges.filter(
      (c) => c.state.toLowerCase() === selectedStateName.toLowerCase()
    );
  }, [allColleges, selectedStateName]);

  // Apply filters (type + search) to state colleges
  const filteredColleges = useMemo(() => {
    let result = stateColleges;

    // Type filter
    if (filters.types.length < 3) {
      result = result.filter((c) => filters.types.includes(c.type));
    }

    // Search filter
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase().trim();
      result = result.filter(
        (c) =>
          c.name.toLowerCase().includes(q) ||
          c.city.toLowerCase().includes(q)
      );
    }

    return result;
  }, [stateColleges, filters, searchQuery]);

  // Global search across all colleges (for the search bar dropdown)
  const searchResults = useMemo(() => {
    if (!searchQuery.trim()) return [];
    const q = searchQuery.toLowerCase().trim();
    return allColleges
      .filter(
        (c) =>
          c.name.toLowerCase().includes(q) ||
          c.city.toLowerCase().includes(q) ||
          c.state.toLowerCase().includes(q)
      )
      .slice(0, 8); // Limit dropdown results
  }, [allColleges, searchQuery]);

  return {
    allColleges,
    stateColleges,
    filteredColleges,
    searchResults,
  };
}

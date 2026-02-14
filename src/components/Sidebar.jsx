import React, { memo, useMemo } from 'react';

/**
 * Sidebar — collapsible panel showing state info, filters, and college list.
 *
 * Props:
 *  - isOpen: boolean — sidebar visibility
 *  - onClose: () => void
 *  - selectedStateName: string
 *  - stateColleges: all colleges for the state (before filtering)
 *  - filteredColleges: colleges after type/search filters
 *  - filters: { types: string[] }
 *  - onToggleType: (type: string) => void
 *  - searchQuery: string
 *  - onSearchChange: (q: string) => void
 *  - onCollegeClick: (college) => void
 *  - onBack: () => void — go back to country view
 */

const TYPE_COLORS = {
    central: '#EF4444',
    state: '#3B82F6',
    private: '#22C55E',
};

const TYPE_LABELS = {
    central: 'Central Govt',
    state: 'State Govt',
    private: 'Private',
};

function Sidebar({
    isOpen,
    onClose,
    selectedStateName,
    stateColleges,
    filteredColleges,
    filters,
    onToggleType,
    searchQuery,
    onSearchChange,
    onCollegeClick,
    onBack,
}) {
    // Count by type
    const typeCounts = useMemo(() => {
        const counts = { central: 0, state: 0, private: 0 };
        stateColleges.forEach((c) => {
            counts[c.type] = (counts[c.type] || 0) + 1;
        });
        return counts;
    }, [stateColleges]);

    return (
        <>
            {/* Overlay for mobile */}
            {isOpen && (
                <div
                    className="fixed inset-0 bg-black/40 z-[900] lg:hidden"
                    onClick={onClose}
                />
            )}

            {/* Sidebar panel */}
            <div
                className={`
          fixed top-0 left-0 h-full z-[1000]
          w-[340px] sm:w-[380px]
          glass rounded-r-2xl
          flex flex-col
          transition-transform duration-300 ease-out
          ${isOpen ? 'translate-x-0' : '-translate-x-full'}
        `}
            >
                {/* Header */}
                <div className="flex items-center justify-between p-5 border-b border-indigo-500/20">
                    <div className="flex items-center gap-3">
                        <button
                            onClick={onBack}
                            className="p-2 rounded-lg hover:bg-indigo-500/20 transition-colors text-slate-300 hover:text-white"
                            title="Back to India"
                        >
                            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                <path d="M19 12H5M12 19l-7-7 7-7" />
                            </svg>
                        </button>
                        <div>
                            <h2 className="text-lg font-bold text-white leading-tight">
                                {selectedStateName || 'Select a State'}
                            </h2>
                            <p className="text-xs text-slate-400 mt-0.5">
                                {stateColleges.length} colleges
                            </p>
                        </div>
                    </div>
                    <button
                        onClick={onClose}
                        className="p-2 rounded-lg hover:bg-indigo-500/20 transition-colors text-slate-400 hover:text-white"
                    >
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M18 6L6 18M6 6l12 12" />
                        </svg>
                    </button>
                </div>

                {/* Search within state */}
                <div className="px-5 py-3">
                    <div className="relative">
                        <svg
                            className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                            width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"
                        >
                            <circle cx="11" cy="11" r="8" />
                            <path d="m21 21-4.35-4.35" />
                        </svg>
                        <input
                            type="text"
                            placeholder="Search colleges in this state..."
                            value={searchQuery}
                            onChange={(e) => onSearchChange(e.target.value)}
                            className="w-full pl-10 pr-4 py-2.5 bg-slate-800/50 border border-slate-600/30 rounded-xl text-sm text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500/50 focus:ring-1 focus:ring-indigo-500/30 transition-all"
                        />
                    </div>
                </div>

                {/* Type filters */}
                <div className="px-5 py-2">
                    <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2.5">
                        Filter by Type
                    </p>
                    <div className="flex gap-2">
                        {['central', 'state', 'private'].map((type) => {
                            const isActive = filters.types.includes(type);
                            return (
                                <button
                                    key={type}
                                    onClick={() => onToggleType(type)}
                                    className={`
                    flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium
                    transition-all duration-200 border
                    ${isActive
                                            ? 'border-transparent text-white shadow-lg'
                                            : 'border-slate-600/30 text-slate-500 hover:text-slate-300 hover:border-slate-500/50'
                                        }
                  `}
                                    style={{
                                        backgroundColor: isActive
                                            ? `${TYPE_COLORS[type]}25`
                                            : 'transparent',
                                        boxShadow: isActive
                                            ? `0 0 12px ${TYPE_COLORS[type]}30`
                                            : 'none',
                                    }}
                                >
                                    <span
                                        className="w-2.5 h-2.5 rounded-full"
                                        style={{
                                            backgroundColor: TYPE_COLORS[type],
                                            opacity: isActive ? 1 : 0.4,
                                        }}
                                    />
                                    {TYPE_LABELS[type]}
                                    <span className="text-[10px] opacity-60">
                                        ({typeCounts[type]})
                                    </span>
                                </button>
                            );
                        })}
                    </div>
                </div>

                {/* Divider */}
                <div className="mx-5 border-t border-slate-700/50 my-2" />

                {/* College list */}
                <div className="flex-1 overflow-y-auto px-5 py-2 space-y-1.5">
                    {filteredColleges.length === 0 ? (
                        <div className="flex flex-col items-center justify-center py-8 text-slate-500">
                            <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="mb-3 opacity-40">
                                <circle cx="11" cy="11" r="8" />
                                <path d="m21 21-4.35-4.35" />
                            </svg>
                            <p className="text-sm">No colleges found</p>
                        </div>
                    ) : (
                        filteredColleges.map((college) => (
                            <button
                                key={college.id}
                                onClick={() => onCollegeClick?.(college)}
                                className="w-full text-left p-3 rounded-xl hover:bg-slate-700/40 transition-all group"
                            >
                                <div className="flex items-start gap-3">
                                    <span
                                        className="mt-1.5 w-3 h-3 rounded-full flex-shrink-0 ring-2 ring-offset-1 ring-offset-slate-900"
                                        style={{
                                            backgroundColor: TYPE_COLORS[college.type],
                                            ringColor: TYPE_COLORS[college.type],
                                        }}
                                    />
                                    <div className="min-w-0">
                                        <p className="text-sm font-medium text-slate-200 group-hover:text-white transition-colors truncate">
                                            {college.name}
                                        </p>
                                        <p className="text-xs text-slate-500 mt-0.5">
                                            {college.city} • {TYPE_LABELS[college.type]}
                                        </p>
                                    </div>
                                </div>
                            </button>
                        ))
                    )}
                </div>

                {/* Footer stat */}
                <div className="px-5 py-3 border-t border-indigo-500/10">
                    <p className="text-xs text-slate-500 text-center">
                        Showing {filteredColleges.length} of {stateColleges.length} colleges
                    </p>
                </div>
            </div>
        </>
    );
}

export default memo(Sidebar);

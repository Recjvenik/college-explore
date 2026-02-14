import React, { memo } from 'react';

/**
 * Legend — bottom-right overlay showing pin color meanings.
 * Shows only when a state is selected (when colleges are visible).
 *
 * Props:
 *  - visible: boolean — whether to show the legend
 */
function Legend({ visible }) {
    if (!visible) return null;

    return (
        <div className="absolute bottom-6 right-4 z-[800] animate-fade-in">
            <div className="glass rounded-xl px-4 py-3 space-y-2">
                <p className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider">
                    College Type
                </p>
                <div className="space-y-1.5">
                    <LegendItem color="#EF4444" label="Central Govt" />
                    <LegendItem color="#3B82F6" label="State Govt" />
                    <LegendItem color="#22C55E" label="Private" />
                </div>
            </div>
        </div>
    );
}

function LegendItem({ color, label }) {
    return (
        <div className="flex items-center gap-2.5">
            <span
                className="w-3 h-3 rounded-full shadow-sm"
                style={{
                    backgroundColor: color,
                    boxShadow: `0 0 8px ${color}60`,
                }}
            />
            <span className="text-xs text-slate-300 font-medium">{label}</span>
        </div>
    );
}

export default memo(Legend);

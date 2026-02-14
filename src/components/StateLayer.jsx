import React, { memo, useCallback, useEffect, useState, useRef, useMemo } from 'react';
import { GeoJSON, useMap } from 'react-leaflet';

/**
 * Utility: slugify a state name into a URL-safe slug.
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
 * Color palette for states — rich, dark-theme friendly.
 */
const STATE_COLORS = [
    '#6366f1', '#8b5cf6', '#a78bfa', '#7c3aed',
    '#4f46e5', '#818cf8', '#6d28d9', '#5b21b6',
    '#4338ca', '#3730a3', '#7e22ce', '#9333ea',
    '#c084fc', '#a855f7', '#d946ef', '#e879f9',
    '#f0abfc', '#c4b5fd', '#ddd6fe', '#ede9fe',
    '#a5b4fc', '#93c5fd', '#7dd3fc', '#67e8f9',
    '#5eead4', '#6ee7b7', '#86efac', '#a7f3d0',
    '#bef264', '#a3e635', '#84cc16', '#fbbf24',
    '#f59e0b', '#fb923c', '#f97316', '#ef4444',
];

/**
 * StateLayer renders india-states.geojson (pre-processed state boundaries).
 * 
 * Props:
 *  - selectedStateSlug: current selected state slug or null
 *  - onStateSelect: (slug, name) => void
 *  - monochrome: boolean (B&W theme)
 */
function StateLayer({ selectedStateSlug, onStateSelect, monochrome }) {
    const [geoData, setGeoData] = useState(null);
    const map = useMap();
    const geoJsonRef = useRef(null);

    // Fetch pre-processed state-level GeoJSON
    useEffect(() => {
        fetch('/data/india-states.geojson?v=1')
            .then((res) => res.json())
            .then((data) => setGeoData(data))
            .catch((err) => console.error('Failed to load india-states.geojson:', err));
    }, []);

    // Map state names to stable colors
    const stateColorMap = useMemo(() => {
        if (!geoData) return {};
        const map = {};
        geoData.features.forEach((f, i) => {
            map[f.properties.st_nm] = STATE_COLORS[i % STATE_COLORS.length];
        });
        return map;
    }, [geoData]);

    // Style function — dims unselected states when a state is selected
    const stateStyle = useCallback(
        (feature) => {
            const slug = slugify(feature.properties.st_nm);
            const isSelected = selectedStateSlug === slug;
            const hasSelection = !!selectedStateSlug;

            // Determine base color based on monochrome mode
            let color = stateColorMap[feature.properties.st_nm] || '#6366f1';
            if (monochrome) {
                color = '#334155'; // Slate 700 for all states in B&W
            }

            if (hasSelection && isSelected) {
                return {
                    fillColor: monochrome ? '#475569' : '#6366f1', // Lighter slate if mono
                    fillOpacity: 0.35,
                    color: '#a5b4fc',
                    weight: 2.5,
                    dashArray: '',
                };
            }

            if (hasSelection && !isSelected) {
                return {
                    fillColor: '#1e293b',
                    fillOpacity: 0.7,
                    color: '#334155', // Slate 700 border
                    weight: 0.5,
                    dashArray: '',
                };
            }

            // Default: no selection
            return {
                fillColor: color,
                fillOpacity: monochrome ? 0.6 : 0.5,
                color: monochrome ? '#64748b' : '#0f172a', // Slate 500 border if mono
                weight: 1.5,
                dashArray: '',
            };
        },
        [selectedStateSlug, stateColorMap, monochrome]
    );

    // Per-feature interaction handler
    const onEachState = useCallback(
        (feature, layer) => {
            const stateName = feature.properties.st_nm;
            const slug = slugify(stateName);

            // Tooltip
            layer.bindTooltip(stateName, {
                sticky: true,
                direction: 'center',
                className: 'state-tooltip',
            });

            // Hover effects
            layer.on({
                mouseover: (e) => {
                    const hasSelection = !!selectedStateSlug;
                    const isSelected = selectedStateSlug === slug;
                    if (!hasSelection || !isSelected) {
                        e.target.setStyle({
                            fillOpacity: hasSelection ? 0.4 : 0.7,
                            weight: 2.5,
                            color: '#a5b4fc',
                        });
                        e.target.bringToFront();
                    }
                },
                mouseout: (e) => {
                    if (geoJsonRef.current) {
                        geoJsonRef.current.resetStyle(e.target);
                    }
                },
                click: (e) => {
                    const bounds = e.target.getBounds();
                    map.flyToBounds(bounds, {
                        padding: [50, 50],
                        duration: 0.8,
                        easeLinearity: 0.25,
                    });
                    onStateSelect(slug, stateName);
                },
            });
        },
        [map, onStateSelect, selectedStateSlug]
    );

    if (!geoData) return null;

    return (
        <GeoJSON
            key={selectedStateSlug || 'all'}
            ref={geoJsonRef}
            data={geoData.features}
            style={stateStyle}
            onEachFeature={onEachState}
        />
    );
}

export default memo(StateLayer);

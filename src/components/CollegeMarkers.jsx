import React, { memo, useMemo } from 'react';
import { CircleMarker, Popup, Tooltip } from 'react-leaflet';
import MarkerClusterGroup from 'react-leaflet-cluster';
import L from 'leaflet';

/**
 * Color mapping for college types.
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

/**
 * Custom cluster icon creator.
 */
function createClusterIcon(cluster) {
    const count = cluster.getChildCount();
    let size = 'small';
    if (count > 20) size = 'large';
    else if (count > 10) size = 'medium';

    const sizeMap = {
        small: 36,
        medium: 44,
        large: 52,
    };

    const dim = sizeMap[size];

    return L.divIcon({
        html: `
      <div style="
        width: ${dim}px;
        height: ${dim}px;
        display: flex;
        align-items: center;
        justify-content: center;
        background: rgba(99, 102, 241, 0.25);
        backdrop-filter: blur(4px);
        border-radius: 50%;
        border: 2px solid rgba(165, 180, 252, 0.5);
      ">
        <span style="
          width: ${dim - 10}px;
          height: ${dim - 10}px;
          display: flex;
          align-items: center;
          justify-content: center;
          background: rgba(99, 102, 241, 0.8);
          border-radius: 50%;
          color: white;
          font-weight: 700;
          font-size: ${size === 'large' ? '14' : '12'}px;
          font-family: 'Inter', sans-serif;
        ">${count}</span>
      </div>
    `,
        className: 'custom-cluster-icon',
        iconSize: L.point(dim, dim),
    });
}

/**
 * CollegeMarkers renders color-coded circle markers with clustering.
 *
 * Props:
 *  - colleges: filtered college array
 *  - onCollegeClick: optional callback when a college is clicked
 */
function CollegeMarkers({ colleges, onCollegeClick }) {
    const markers = useMemo(
        () =>
            colleges.map((college) => (
                <CircleMarker
                    key={college.id}
                    center={[college.lat, college.lng]}
                    radius={8}
                    pathOptions={{
                        fillColor: TYPE_COLORS[college.type],
                        fillOpacity: 1,
                        color: 'rgba(255,255,255,0.9)',
                        weight: 2,
                    }}
                    eventHandlers={{
                        click: () => onCollegeClick?.(college),
                    }}
                >
                    <Tooltip
                        direction="top"
                        offset={[0, -10]}
                        opacity={1}
                        className="college-tooltip"
                    >
                        <div className="p-3 min-w-[220px]">
                            <div className="flex items-center gap-2 mb-2">
                                <span className="w-2 h-2 rounded-full" style={{ background: TYPE_COLORS[college.type] }} />
                                <span className="text-[10px] font-bold uppercase text-indigo-300 tracking-wider">
                                    {TYPE_LABELS[college.type]}
                                </span>
                            </div>
                            <h3 className="text-sm font-bold text-white mb-1 leading-tight">
                                {college.name}
                            </h3>
                            <p className="text-[11px] text-slate-400 font-medium">
                                {college.city}, {college.state}
                            </p>
                        </div>
                    </Tooltip>
                    <Popup>
                        <div style={{ minWidth: '200px', padding: '4px 0' }}>
                            <h3 style={{
                                margin: '0 0 6px 0',
                                fontSize: '15px',
                                fontWeight: 700,
                                color: '#e2e8f0',
                            }}>
                                {college.name}
                            </h3>
                            <div style={{
                                display: 'flex',
                                alignItems: 'center',
                                gap: '6px',
                                marginBottom: '4px',
                            }}>
                                <span style={{
                                    display: 'inline-block',
                                    width: '10px',
                                    height: '10px',
                                    borderRadius: '50%',
                                    backgroundColor: TYPE_COLORS[college.type],
                                }} />
                                <span style={{ fontSize: '13px', color: '#94a3b8' }}>
                                    {TYPE_LABELS[college.type]}
                                </span>
                            </div>
                            <p style={{
                                margin: '4px 0 0 0',
                                fontSize: '13px',
                                color: '#94a3b8',
                            }}>
                                📍 {college.city}, {college.state}
                            </p>
                        </div>
                    </Popup>
                </CircleMarker>
            )),
        [colleges, onCollegeClick]
    );

    if (colleges.length === 0) return null;

    return (
        <MarkerClusterGroup
            chunkedLoading
            iconCreateFunction={createClusterIcon}
            maxClusterRadius={50}
            spiderfyOnMaxZoom
            showCoverageOnHover={false}
            animate
        >
            {markers}
        </MarkerClusterGroup>
    );
}

export default memo(CollegeMarkers);

import React, { memo, useCallback } from 'react';
import { MapContainer, ZoomControl, useMap } from 'react-leaflet';
import StateLayer from './StateLayer';
import DistrictLayer from './DistrictLayer';
import CollegeMarkers from './CollegeMarkers';

/**
 * ResetViewButton — floating button to reset map to country view.
 */
function ResetViewButton({ visible, onClick }) {
    if (!visible) return null;

    return (
        <div className="absolute top-4 right-4 z-[800]">
            <button
                onClick={onClick}
                className="glass rounded-xl px-4 py-2.5 text-sm font-medium text-slate-200 hover:text-white hover:bg-indigo-500/20 transition-all flex items-center gap-2"
                title="Reset to India view"
            >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" />
                    <path d="M3 3v5h5" />
                </svg>
                All India
            </button>
        </div>
    );
}

/**
 * MapResetter — component that uses map instance to fly back to initial bounds.
 */
function MapResetter({ resetTrigger }) {
    const map = useMap();

    React.useEffect(() => {
        if (resetTrigger) {
            map.flyTo([22, 82], 4.5, {
                duration: 0.8,
                easeLinearity: 0.25,
            });
        }
    }, [resetTrigger, map]);

    return null;
}

/**
 * MapView — main Leaflet map container.
 * Composes StateLayer, DistrictLayer, CollegeMarkers.
 *
 * Props:
 *  - selectedStateSlug
 *  - selectedStateName
 *  - onStateSelect: (slug, name) => void
 *  - onReset: () => void
 *  - filteredColleges: array
 *  - onCollegeClick: (college) => void
 *  - monochrome: boolean (B&W theme)
 */
function MapView({
    selectedStateSlug,
    selectedStateName,
    onStateSelect,
    onReset,
    filteredColleges,
    onCollegeClick,
    monochrome,
}) {
    const [resetTrigger, setResetTrigger] = React.useState(0);

    const handleReset = useCallback(() => {
        setResetTrigger((t) => t + 1);
        onReset();
    }, [onReset]);

    return (
        <div className="relative w-full h-full">
            <MapContainer
                className="w-full h-full outline-none"
                center={[22, 82]}
                zoom={4.5}
                zoomControl={false}
                attributionControl={false}
                zoomDelta={0.5}
                zoomSnap={0.25}
                minZoom={3.5}
                maxZoom={18}
                maxBoundsViscosity={0.5}
            >
                <MapResetter resetTrigger={resetTrigger} />

                {/* State boundaries (always rendered) */}
                <StateLayer
                    selectedStateSlug={selectedStateSlug}
                    onStateSelect={onStateSelect}
                    monochrome={monochrome}
                />

                {/* District boundaries (rendered when state is selected) */}
                {/* KEY FIXED: forces remount when state changes to correct z-index issues */}
                {selectedStateSlug && (
                    <DistrictLayer
                        key={selectedStateSlug}
                        stateSlug={selectedStateSlug}
                        monochrome={monochrome}
                    />
                )}

                {/* College markers (rendered when state is selected) */}
                {selectedStateSlug && filteredColleges.length > 0 && (
                    <CollegeMarkers
                        colleges={filteredColleges}
                        onCollegeClick={onCollegeClick}
                    />
                )}

                <ZoomControl position="bottomright" />
            </MapContainer>

            {/* Reset button */}
            <ResetViewButton
                visible={!!selectedStateSlug}
                onClick={handleReset}
            />
        </div>
    );
}

export default memo(MapView);

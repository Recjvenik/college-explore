import React, { memo, useEffect, useState, useCallback } from 'react';
import { GeoJSON } from 'react-leaflet';

/**
 * DistrictLayer loads and renders the per-state district GeoJSON.
 * Shown only when a state is selected.
 *
 * Props:
 *  - stateSlug: slug of the selected state (e.g. 'karnataka')
 */
function DistrictLayer({ stateSlug }) {
    const [districtData, setDistrictData] = useState(null);

    useEffect(() => {
        if (!stateSlug) {
            setDistrictData(null);
            return;
        }

        fetch(`/data/states/${stateSlug}.geojson`)
            .then((res) => {
                if (!res.ok) throw new Error(`No district data for ${stateSlug}`);
                return res.json();
            })
            .then((data) => setDistrictData(data))
            .catch((err) => {
                console.warn('District data not found:', err.message);
                setDistrictData(null);
            });
    }, [stateSlug]);

    // District border styling
    const districtStyle = useCallback(() => ({
        fillColor: 'transparent',
        fillOpacity: 0,
        color: 'rgba(165, 180, 252, 0.4)',
        weight: 1,
        dashArray: '4 4',
    }), []);

    // Hover tooltip for districts
    const onEachDistrict = useCallback((feature, layer) => {
        const districtName = feature.properties.district;
        if (districtName) {
            layer.bindTooltip(districtName, {
                sticky: true,
                direction: 'center',
            });

            layer.on({
                mouseover: (e) => {
                    e.target.setStyle({
                        fillColor: 'rgba(99, 102, 241, 0.15)',
                        fillOpacity: 1,
                        color: 'rgba(165, 180, 252, 0.7)',
                        weight: 1.5,
                    });
                },
                mouseout: (e) => {
                    e.target.setStyle(districtStyle());
                },
            });
        }
    }, [districtStyle]);

    if (!districtData) return null;

    return (
        <GeoJSON
            key={stateSlug}
            data={districtData.features}
            style={districtStyle}
            onEachFeature={onEachDistrict}
        />
    );
}

export default memo(DistrictLayer);

import { readFileSync, writeFileSync } from 'fs';
import * as turf from '@turf/turf';

// Pre-process india.geojson to merge districts into state polygons
// This significantly improves performance and visual cleanliness.

const inputFile = './public/data/india.geojson';
const outputFile = './public/data/india-states.geojson';

try {
  console.log('Reading india.geojson...');
  const data = JSON.parse(readFileSync(inputFile, 'utf8'));

  if (!data.features) {
    throw new Error('Invalid GeoJSON: no features found');
  }

  console.log(`Processing ${data.features.length} features (districts)...`);

  // Group features by state name
  const stateMap = {};
  data.features.forEach((feature) => {
    const stateName = feature.properties.st_nm;
    if (!stateName) return;

    if (!stateMap[stateName]) {
      stateMap[stateName] = [];
    }
    stateMap[stateName].push(feature);
  });

  const mergedFeatures = [];
  const errors = [];

  // Merge each state's districts
  Object.keys(stateMap).forEach((stateName) => {
    const districts = stateMap[stateName];
    
    // Ensure polygon validity (rewind/clean)
    const validDistricts = districts.map(d => turf.rewind(d, { mutate: true }));

    try {
      if (validDistricts.length === 1) {
        mergedFeatures.push(validDistricts[0]);
      } else {
        // Union features
        let combined = validDistricts[0];
        for (let i = 1; i < validDistricts.length; i++) {
          combined = turf.union(turf.featureCollection([combined, validDistricts[i]]));
        }
        
        // Preserve state properties
        combined.properties = {
          st_nm: stateName,
          st_code: validDistricts[0].properties.st_code // Assuming uniform st_code
        };
        mergedFeatures.push(combined);
      }
    } catch (err) {
      console.error(`Error merging state: ${stateName}`, err.message);
      errors.push(stateName);
      // Fallback: add all districts unmerged but with state property
      // Or just push the first one? No, that's bad.
      // Better to push unmerged districts if merge fails, or try simpler union.
      // For now, let's just push unmerged but mark them.
      districts.forEach(d => mergedFeatures.push(d));
    }
  });

  const outputGeoJSON = {
    type: "FeatureCollection",
    features: mergedFeatures
  };

  console.log(`Writing ${mergedFeatures.length} state features to ${outputFile}...`);
  writeFileSync(outputFile, JSON.stringify(outputGeoJSON));
  console.log('Done!');
  
  if (errors.length > 0) {
    console.warn('Failed states:', errors.join(', '));
  }

} catch (err) {
  console.error('Error:', err);
  process.exit(1);
}

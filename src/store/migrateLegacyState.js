import bboxPolygon from '@turf/bbox-polygon';
import {getGeoJSONBBox} from 'bbox-helper-functions';
import {STORAGE_KEY} from './index';

// Key used by vuex-persist (its default) in the Vue 2 version of the app.
const LEGACY_KEY = 'vuex';

function normalizeItem(item) {
  if (!item || typeof item.id !== 'string' || !item.geojson) {
    return null;
  }

  const bbox = Array.isArray(item.bbox) && item.bbox.length === 4 ? item.bbox : getGeoJSONBBox(item.geojson);

  return {
    id: item.id,
    geojson: item.geojson,
    bbox,
    bboxPolygon: item.bboxPolygon ?? bboxPolygon(bbox),
  };
}

/**
 * Seeds the Pinia persisted state from the old vuex-persist entry, once.
 * Must run before the Pinia store is first used. The legacy entry is left
 * untouched so a rollback to the old deployment keeps working.
 * @param {Storage} [storage=window.localStorage]
 * @return {void}
 */
export function migrateLegacyState(storage = window.localStorage) {
  try {
    if (storage.getItem(STORAGE_KEY) !== null) {
      return;
    }

    const legacy = storage.getItem(LEGACY_KEY);

    if (legacy === null) {
      return;
    }

    const {polygons} = JSON.parse(legacy) ?? {};

    if (!Array.isArray(polygons)) {
      return;
    }

    const migrated = [];

    for (const item of polygons) {
      try {
        const normalized = normalizeItem(item);

        if (normalized) {
          migrated.push(normalized);
        }
      } catch (e) {
        console.warn('Skipping unreadable saved feature', e);
      }
    }

    storage.setItem(STORAGE_KEY, JSON.stringify({polygons: migrated}));
  } catch (e) {
    console.warn('Could not migrate saved features from the previous version', e);
  }
}

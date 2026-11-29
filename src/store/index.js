import {computed, ref} from 'vue';
import {defineStore} from 'pinia';
import {nanoid} from 'nanoid';
import area from '@turf/area';
import bboxPolygon from '@turf/bbox-polygon';
import {processNumber} from 'number-helper-functions';
import {getGeoJSONBBox} from 'bbox-helper-functions';
import {wktToGeojson} from 'wkt-parser-helper';

export const STORAGE_KEY = 'simple-bbox';

/**
 * Creates a stored item from a GeoJSON geometry or feature
 * @param {object} geojson
 * @return {{id: string, geojson: object, bbox: number[], bboxPolygon: object}}
 */
export function createGeoJSONItem(geojson) {
  const bbox = getGeoJSONBBox(geojson);

  return {
    id: nanoid(10),
    geojson,
    bbox,
    bboxPolygon: bboxPolygon(bbox),
  };
}

function toFeature(geojson) {
  return geojson.type === 'Feature'
    ? geojson
    : {
      type: 'Feature',
      geometry: geojson,
      properties: {},
    };
}

export const usePolygonsStore = defineStore('polygons', () => {
  const polygons = ref([]);

  const fullBBox = computed(() => {
    if (polygons.value.length === 0) {
      return [];
    }

    return getGeoJSONBBox({
      type: 'FeatureCollection',
      features: polygons.value.map((d) => toFeature(d.geojson)),
    });
  });

  const fullBBoxPolygon = computed(() => (fullBBox.value.length > 0 ? bboxPolygon(fullBBox.value) : null));

  function getPolygonArea(id) {
    const obj = polygons.value.find((d) => d.id === id);

    return processNumber(area(obj.geojson) / 1000000);
  }

  function addPolygon(geojson) {
    polygons.value.push(createGeoJSONItem(geojson));
  }

  function addWkt(wkt) {
    addPolygon(wktToGeojson(wkt));
  }

  function deletePolygon(id) {
    const pos = polygons.value.findIndex((d) => d.id === id);

    if (pos !== -1) {
      polygons.value.splice(pos, 1);
    }
  }

  function deleteAllPolygons() {
    polygons.value = [];
  }

  return {
    polygons,
    fullBBox,
    fullBBoxPolygon,
    getPolygonArea,
    addPolygon,
    addWkt,
    deletePolygon,
    deleteAllPolygons,
  };
}, {
  persist: {
    key: STORAGE_KEY,
    pick: ['polygons'],
  },
});

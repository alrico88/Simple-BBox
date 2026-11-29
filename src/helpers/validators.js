import {wktToGeojson} from 'wkt-parser-helper';

/**
 * Validates WKT, throws if invalid
 * @export
 * @param  {string} string WKT string
 * @return {void}
 */
export function validateWKT(string) {
  wktToGeojson(string);
}

/**
 * Validates JSON string as GeoJSON, throws if invalid
 * @export
 * @param  {string} string GeoJSON as string
 * @return {void}
 */
export function validateGeoJSON(string) {
  JSON.parse(string);
}

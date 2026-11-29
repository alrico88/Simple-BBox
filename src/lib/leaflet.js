import L from './leafletGlobal';
import 'leaflet-draw';
import markerIcon from 'leaflet/dist/images/marker-icon.png';
import markerIcon2x from 'leaflet/dist/images/marker-icon-2x.png';
import markerShadow from 'leaflet/dist/images/marker-shadow.png';
import 'leaflet/dist/leaflet.css';
import 'leaflet-draw/dist/leaflet.draw.css';

// Bundlers break Leaflet's automatic marker image path detection.
L.Icon.Default.mergeOptions({
  iconUrl: markerIcon,
  iconRetinaUrl: markerIcon2x,
  shadowUrl: markerShadow,
});

// leaflet-draw 1.0.4 assigns an undeclared `type` variable in readableArea,
// which throws in strict mode (ES modules) when drawing rectangles. Same logic,
// with the variable declared.
const defaultPrecision = {km: 2, ha: 2, m: 0, mi: 2, ac: 2, yd: 0, ft: 0, nm: 2};

L.GeometryUtil.readableArea = function (area, isMetric, precision) {
  const prec = L.Util.extend({}, defaultPrecision, precision);
  const fmt = L.GeometryUtil.formattedNumber;

  if (isMetric) {
    let units = ['ha', 'm'];
    const type = typeof isMetric;

    if (type === 'string') {
      units = [isMetric];
    } else if (type !== 'boolean') {
      units = isMetric;
    }

    if (area >= 1000000 && units.indexOf('km') !== -1) {
      return `${fmt(area * 0.000001, prec.km)} km²`;
    }
    if (area >= 10000 && units.indexOf('ha') !== -1) {
      return `${fmt(area * 0.0001, prec.ha)} ha`;
    }

    return `${fmt(area, prec.m)} m²`;
  }

  const yards = area / 0.836127;

  if (yards >= 3097600) {
    return `${fmt(yards / 3097600, prec.mi)} mi²`;
  }
  if (yards >= 4840) {
    return `${fmt(yards / 4840, prec.ac)} acres`;
  }

  return `${fmt(yards, prec.yd)} yd²`;
};

export default L;

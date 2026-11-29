import L from 'leaflet';

// leaflet-draw is a classic script that extends the global `L`, so it must be
// set before leaflet-draw is evaluated (ES imports run in order).
window.L = L;

export default L;

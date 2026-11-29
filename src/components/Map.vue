<template lang="pug">
.col-lg-8.col-md-7.col-6.vh-100.px-0
  .h-100(ref="mapEl")
</template>

<script setup>
import {onBeforeUnmount, onMounted, useTemplateRef, watch} from 'vue';
import circle from '@turf/circle';
import L from '@/lib/leaflet';
import {usePolygonsStore} from '@/store';

const store = usePolygonsStore();
const mapEl = useTemplateRef('mapEl');

let map = null;
const layers = {
  shapes: null,
  fullBBox: null,
};

function removeDrawn(layer) {
  if (layers[layer] !== null) {
    map.removeLayer(layers[layer]);
  }
}

function addDrawn(featureLayer, layer) {
  removeDrawn(layer);
  layers[layer] = featureLayer;
  featureLayer.addTo(map);
}

function drawPolygons(polygons) {
  const featureGroup = L.featureGroup();

  polygons.forEach((polygon) => {
    L.geoJSON(polygon.geojson, {
      onEachFeature(_feature, layer) {
        layer.bindTooltip(polygon.id, {
          permanent: true,
          direction: 'top',
        });
      },
      style: {
        color: 'blue',
        fillOpacity: 0.1,
      },
    }).addTo(featureGroup);
    L.geoJSON(polygon.bboxPolygon, {
      style: {
        color: 'red',
        fillOpacity: 0.09,
      },
    }).addTo(featureGroup);
  });
  addDrawn(featureGroup, 'shapes');
}

function drawFullBBox(fullBBox) {
  const featureGroup = L.featureGroup();

  if (fullBBox !== null) {
    L.geoJSON(fullBBox, {
      style: {
        color: 'green',
        fillOpacity: 0.02,
        opacity: 0.5,
      },
    }).addTo(featureGroup);
  }
  addDrawn(featureGroup, 'fullBBox');
}

onMounted(() => {
  map = L.map(mapEl.value).setView([0, 0], 3);
  L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/World_Street_Map/MapServer/tile/{z}/{y}/{x}', {
    attribution: 'Tiles &copy; Esri &mdash; Source: Esri, DeLorme, NAVTEQ, USGS, Intermap, iPC, NRCAN, Esri Japan, METI, Esri China (Hong Kong), Esri (Thailand), TomTom, 2012',
  }).addTo(map);
  map.addControl(new L.Control.Draw({
    draw: {
      circlemarker: false,
    },
  }));
  map.on(L.Draw.Event.CREATED, (e) => {
    const {layer, layerType} = e;
    let asJSON;

    if (layerType === 'circle') {
      const {lat, lng} = layer.getLatLng();
      asJSON = circle([lng, lat], layer.getRadius(), {
        steps: 100,
        units: 'meters',
      });
    } else {
      asJSON = layer.toGeoJSON();
    }
    store.addPolygon(asJSON.geometry);
  });

  if (store.polygons.length > 0) {
    drawPolygons(store.polygons);
  }
  if (store.fullBBoxPolygon !== null) {
    drawFullBBox(store.fullBBoxPolygon);
  }

  setTimeout(() => {
    map?.invalidateSize();
  }, 100);
});

onBeforeUnmount(() => {
  map?.remove();
  map = null;
});

// Shallow copy so pushes/splices trigger the watcher without a deep traversal.
watch(() => [...store.polygons], drawPolygons);
watch(() => store.fullBBoxPolygon, drawFullBBox);
</script>

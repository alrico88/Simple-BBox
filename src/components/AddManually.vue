<template lang="pug">
b-tabs(pills, no-fade)
  b-tab(title='From WKT')
    add-manually-from-wkt(@done='emit("done")')
  b-tab(title='From GeoJSON')
    add-manually-from-geojson(@done='emit("done")')
</template>

<script setup>
import {BTab, BTabs} from 'bootstrap-vue-next';
import AddManuallyFromWkt from '@/components/AddManuallyFromWkt.vue';
import AddManuallyFromGeojson from '@/components/AddManuallyFromGeojson.vue';

const emit = defineEmits(['done']);
</script>

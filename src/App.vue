<template lang="pug">
b-app
  .container-fluid
    .row
      map-component
      result
</template>

<script setup>
import {BApp} from 'bootstrap-vue-next';
import MapComponent from './components/Map.vue';
import Result from './components/Result.vue';
</script>

<style>
#app {
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
}
</style>

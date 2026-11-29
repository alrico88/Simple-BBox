<template lang="pug">
b-form.mt-3(@submit.prevent='createPolygonFromText')
  b-form-group(
    :invalid-feedback='error',
    :state='isValid',
    valid-feedback='Valid GeoJSON'
  )
    b-form-textarea(
      v-model='geojson',
      :state='isValid',
      rows='4',
      max-rows='20',
      @drop.prevent="handleDrop",
      @dragover.prevent,
      placeholder="Paste a GeoJSON representation of a geometry here or drag and drop a file to this box"
    )
  b-button.w-100(
    type='submit',
    variant='success',
    :disabled="!hasEnteredText"
  ) #[i.bi.bi-plus] Add GeoJSON
</template>

<script setup>
import {computed, ref, watch} from 'vue';
import {BButton, BForm, BFormGroup, BFormTextarea} from 'bootstrap-vue-next';
import {validateGeoJSON} from '@/helpers/validators';
import {debounce} from '@/helpers/debounce';
import {usePolygonsStore} from '@/store';
import {toastVariants, useNotify} from '@/composables/useNotify';

const emit = defineEmits(['done']);
const store = usePolygonsStore();
const {showToast} = useNotify();

const geojson = ref('');
const isValid = ref(null);
const error = ref('');

const hasEnteredText = computed(() => geojson.value !== '');

const validate = debounce((value) => {
  if (value !== '') {
    try {
      validateGeoJSON(value);
      isValid.value = true;
    } catch (e) {
      isValid.value = false;
      error.value = e.message;
    }
  } else {
    isValid.value = null;
    error.value = '';
  }
}, 500);

watch(geojson, validate);

function getBasicGeometriesToAdd(parsed) {
  const {type} = parsed;

  if (type === 'FeatureCollection') {
    parsed.features.forEach(getBasicGeometriesToAdd);
  } else if (type === 'Feature') {
    store.addPolygon(parsed.geometry);
  } else if (type === 'GeometryCollection') {
    parsed.geometries.forEach((geometry) => store.addPolygon(geometry));
  } else {
    store.addPolygon(parsed);
  }
}

function createPolygonFromText() {
  getBasicGeometriesToAdd(JSON.parse(geojson.value));
  emit('done');
}

async function handleDrop(e) {
  try {
    geojson.value = await e.dataTransfer.files[0].text();
  } catch {
    showToast('Error', 'Error loading file', toastVariants.ERROR);
  }
}
</script>

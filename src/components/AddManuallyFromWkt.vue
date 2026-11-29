<template lang="pug">
b-form.mt-3(@submit.prevent='createWktFromText')
  b-form-group(
    :invalid-feedback='error',
    :state='isValid',
    valid-feedback='Valid WKT'
  )
    b-form-textarea(
      v-model='wkt',
      :state='isValid',
      rows='4',
      max-rows='20',
      @drop.prevent="handleDrop",
      @dragover.prevent,
      placeholder="Enter the Well-Known-Text representation of a geometry here or drag and drop a file to this box"
    )
  b-button.w-100(
    type='submit',
    variant='success',
    :disabled="!hasEnteredText"
  ) #[i.bi.bi-plus] Add WKT
</template>

<script setup>
import {computed, ref, watch} from 'vue';
import {BButton, BForm, BFormGroup, BFormTextarea} from 'bootstrap-vue-next';
import {validateWKT} from '@/helpers/validators';
import {debounce} from '@/helpers/debounce';
import {usePolygonsStore} from '@/store';
import {toastVariants, useNotify} from '@/composables/useNotify';

const emit = defineEmits(['done']);
const store = usePolygonsStore();
const {showToast} = useNotify();

const wkt = ref('');
const isValid = ref(null);
const error = ref('');

const hasEnteredText = computed(() => wkt.value !== '');

const validate = debounce((value) => {
  if (value !== '') {
    try {
      validateWKT(value);
      isValid.value = true;
      error.value = '';
    } catch (e) {
      isValid.value = false;
      error.value = e.message;
    }
  } else {
    isValid.value = null;
    error.value = '';
  }
}, 500);

watch(wkt, validate);

function createWktFromText() {
  store.addWkt(wkt.value);
  emit('done');
}

async function handleDrop(e) {
  try {
    wkt.value = await e.dataTransfer.files[0].text();
  } catch {
    showToast('Error', 'Error loading file', toastVariants.ERROR);
  }
}
</script>

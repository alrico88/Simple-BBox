<template lang="pug">
b-card.mb-2(no-body)
  b-card-header.p-2
    .row.align-items-center.py-1
      .col
        h5.mb-0 {{ polygon.id }}
      .col-4.text-end
        p.mb-0 {{ store.getPolygonArea(polygon.id) }}km2
  b-card-body.p-0.bg-white
    b-form-input.bg-white(readonly, type="text", :model-value="text")
  b-card-footer.p-2
    b-button.me-2(
      size="sm",
      variant="primary",
      @click="copy(text)"
    ) #[i.bi.bi-clipboard] Copy to clipboard
    b-button.float-end(
      size="sm",
      variant="danger",
      @click="store.deletePolygon(polygon.id)"
    ) #[i.bi.bi-trash] Remove
</template>

<script setup>
import {computed} from 'vue';
import {BButton, BCard, BCardBody, BCardFooter, BCardHeader, BFormInput} from 'bootstrap-vue-next';
import {usePolygonsStore} from '@/store';
import {useCopy} from '@/composables/useCopy';

const props = defineProps({
  polygon: {
    type: Object,
    required: true,
  },
});

const store = usePolygonsStore();
const {copy} = useCopy();

const text = computed(() => JSON.stringify(props.polygon.bbox));
</script>

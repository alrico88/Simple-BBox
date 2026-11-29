<template lang="pug">
.col.maxHeight.border-start.border-warning
  .row.bg-yellow.py-3.mb-3
    .col
      h2.text-yellow.mb-0 Simple BBox
  .row
    .col
      b-button.mb-3.w-100(
        variant="warning",
        type="button",
        @click="showAddModal = true"
      ) #[i.bi.bi-plus] Add shape manually
      transition-group(name="zoom-center", tag="div", v-show="store.polygons.length > 0")
        feature-card(
          v-for="polygon of store.polygons",
          :key="polygon.id",
          :polygon="polygon"
        )
      empty-state(:show="store.polygons.length === 0")
      transition(name="zoom-center")
        .alert.alert-primary.border-primary(v-if="store.polygons.length > 1", role="alert")
          .row
            .col
              p.mb-2 Get BBox of all features
          .row
            .col
              b-button.me-2(
                size="sm",
                variant="primary",
                @click="copy(JSON.stringify(store.fullBBox))"
              ) #[i.bi.bi-clipboard] Copy to clipboard
      transition(name="zoom-center")
        .alert.alert-danger.border-danger(v-show="store.polygons.length > 1")
          .row.align-items-center
            .col
              p.mb-0 Remove all drawn features at once
            .col-4.text-end
              b-button(size="sm", variant="danger", @click="store.deleteAllPolygons()") #[i.bi.bi-trash] Remove
  hr.mt-0.mb-2
  author-info
  b-modal#manualAddModal(
    v-model="showAddModal",
    lazy,
    unmount-lazy,
    title="Add manually",
    ok-only,
    ok-title="Close",
    ok-variant="secondary"
  )
    add-manually(@done="showAddModal = false")
</template>

<script setup>
import {ref} from 'vue';
import {BButton, BModal} from 'bootstrap-vue-next';
import {usePolygonsStore} from '@/store';
import {useCopy} from '@/composables/useCopy';
import AddManually from './AddManually.vue';
import FeatureCard from './FeatureCard.vue';
import AuthorInfo from './AuthorInfo.vue';
import EmptyState from './EmptyState.vue';

const store = usePolygonsStore();
const {copy} = useCopy();

const showAddModal = ref(false);
</script>

<style scoped>
.maxHeight {
  max-height: 100vh;
  overflow-y: auto;
}
.smalltext {
  font-size: 14pt;
}
</style>

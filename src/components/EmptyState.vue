<template lang="pug">
b-alert.border-warning.bg-yellow.mb-0(variant='warning', :model-value='show') #[i.bi.bi-brush] Draw or add some shapes first
</template>

<script setup>
import {BAlert} from 'bootstrap-vue-next';

defineProps({
  show: {
    type: Boolean,
    required: true,
  },
});
</script>

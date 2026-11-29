<template lang="pug">
b-button-group.d-flex
  b-button.w-100(
    v-for="item of items",
    :key="item.value",
    size="sm",
    variant="secondary",
    :class="{ active: selected === item.value }",
    @click.prevent="selected = item.value"
  ) {{ item.text }}
  slot
</template>

<script setup>
import {BButton, BButtonGroup} from 'bootstrap-vue-next';

defineProps({
  items: {
    type: Array,
    required: true,
  },
});

const selected = defineModel({
  type: [Number, String],
  required: true,
});
</script>

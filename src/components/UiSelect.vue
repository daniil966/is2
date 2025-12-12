<template>
  <div class="select-wrapper">
    <select v-model="selected" class="select" :disabled="disabled">
      <option v-for="option in options" :key="option.value" :value="option.value">
        {{ option.label }}
      </option>
    </select>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';

defineProps({
  options: {
    type: Array,
    required: true,
    default: () => []
  },
  disabled: {
    type: Boolean,
    default: false
  }
});

const selected = ref('');
</script>

<style module lang="scss">
.select-wrapper {
  width: 100%;
}
.select {
  width: 100%;
  padding: 8px;
  border: 1px solid #ddd;
  border-radius: 4px;
  font-size: 14px;
  background: white;
}
.select:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}
</style>
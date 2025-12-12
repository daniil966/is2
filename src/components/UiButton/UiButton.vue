<template>
  <button class="ui-button" :class="{ 'ui-button--primary': primary }">
    <slot />
  </button>
</template>

<script setup lang="ts">
defineProps({
  primary: {
    type: Boolean,
    default: false
  }
});
</script>

<style module lang="scss">
.ui-button {
  padding: 8px 16px;
  border: none;
  cursor: pointer;
  font-size: 14px;
  border-radius: 4px;
}
.ui-button--primary {
  background: #6c5ce7;
  color: white;
}
.ui-button:not(.ui-button--primary) {
  background: #f0f0f0;
  color: #333;
}
</style>
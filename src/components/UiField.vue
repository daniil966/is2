<template>
  <div class="ui-field">
    <label v-if="label" class="ui-field__label">{{ label }}</label>
    <slot />
  </div>
</template>

<script setup lang="ts">
defineProps({
  label: {
    type: String,
    default: ''
  }
});
</script>

<style module lang="scss">
.ui-field {
  margin-bottom: 16px;
}
.ui-field__label {
  display: block;
  margin-bottom: 8px;
  font-weight: bold;
}
</style>
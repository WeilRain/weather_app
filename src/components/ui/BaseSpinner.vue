<template>
  <div class="base-spinner">
    <div class="spinner" />
  </div>
</template>

<script>
export default {
  name: 'BaseSpinner',
};
</script>

<style scoped>
.base-spinner {
  display: flex;
  justify-content: center;
  align-items: center;
  height: 100%;
}
.spinner {
  width: 32px;
  height: 32px;
  border: 4px solid #ccc;
  border-top-color: #1d4ed8;
  border-radius: 50%;
  animation: spin 1s linear infinite;
}
@keyframes spin {
  to {
    transform: rotate(360deg);
  }
}
</style>

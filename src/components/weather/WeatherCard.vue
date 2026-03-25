<template>
  <div class="weather-card">
    <slot />
  </div>
</template>

<script>
export default {
  name: 'WeatherCard',
};
</script>

<style scoped>
.weather-card {
  display: flex;
  flex-direction: column;
  gap: 8px;
}
</style>

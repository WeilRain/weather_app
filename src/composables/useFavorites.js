import { ref, watch } from 'vue';

const favorites = ref(JSON.parse(localStorage.getItem('weather_favorites')) || []);

watch(favorites, (newVal) => {
  localStorage.setItem('weather_favorites', JSON.stringify(newVal));
}, { deep: true });

export function useFavorites() {
  
  const toggleFavorite = (cityData) => {
    const index = favorites.value.findIndex(f => f.name === cityData.name);
    
    if (index !== -1) {
      favorites.value.splice(index, 1);
      return { success: true, action: 'removed' };
    } else {
      if (favorites.value.length >= 5) {
        return { success: false, error: 'limit_reached' };
      }
      
      favorites.value.push({
        name: cityData.name,
        lat: cityData.coord.lat,
        lon: cityData.coord.lon,
        country: cityData.sys.country
      });
      return { success: true, action: 'added' };
    }
  };

  const isFavorite = (cityName) => {
    return favorites.value.some(f => f.name === cityName);
  };

  return {
    favorites,
    toggleFavorite,
    isFavorite
  };
}
import api from './index';

const GEO_URL = 'https://api.openweathermap.org/geo/1.0';

export const locationApi = {
  searchCities(query) {
    return api.get(`${GEO_URL}/direct`, {
      params: {
        q: query,
        limit: 5
      }
    });
  },

  async getUserByIP() {
    try {
      const response = await fetch('https://get.geojs.io/v1/ip/geo.json');
      const data = await response.json();
      
      return {
        lat: parseFloat(data.latitude),
        lon: parseFloat(data.longitude),
        city: data.city
      };
    } catch (error) {
      console.error('Помилка отримання геолокації:', error);
      return {
        lat: 50.4501,
        lon: 30.5234,
        city: 'Kyiv'
      };
    }
  }
};
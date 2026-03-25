import api from './index';

export const weatherApi = {

  getCurrentWeather(lat, lon) {
    return api.get('/weather', {
      params: { lat, lon }
    });
  },


  getForecast(lat, lon) {
    return api.get('/forecast', {
      params: { lat, lon }
    });
  }
};
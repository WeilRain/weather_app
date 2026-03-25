import axios from 'axios';

const API_KEY = import.meta.env.VITE_WEATHER_API_KEY

const api = axios.create({
  baseURL: 'https://api.openweathermap.org/data/2.5',
  params: {
    appid: API_KEY,
    units: 'metric',
  }
});

api.interceptors.request.use(config => {
  const lang = localStorage.getItem('lang') || 'uk';
  config.params.lang = lang;
  return config;
});

export default api;
import { ref } from 'vue';

const currentLang = ref(localStorage.getItem('lang') || 'uk');

const dictionary = {
  uk: {
    main: 'Головна',
    favorites: 'Обране',
    addBlock: '+ Додати блок',
    blocks: 'блоків',
    favTitle: 'Обрані міста',
    emptyFav: 'Список обраних міст порожній.',
    emptyHint: 'Перейдіть на головну вкладку та натисніть на ♡ біля назви міста.',
    searchPlaceholder: 'Введіть місто (наприклад: Київ)',
    feelsLike: 'Відчувається як',
    wind: 'Вітер',
    humidity: 'Вологість',
    pressure: 'Тиск',
    day1: '1 День',
    days5: '5 Днів',
    selectCity: 'Оберіть місто для відображення погоди',
    loading: 'Отримуємо дані про погоду...',
    deleteBlockText: 'Ви впевнені, що хочете видалити блок для міста',
    searchPlaceholder: 'Введіть місто (наприклад: Київ)',
    dayTime: 'День',
    nightTime: 'Ніч',
    cancelModal: 'Скасувати',
    confirmModal: 'Підтвердити',
    searching: 'Шукаємо...',
    pressureUnit: 'гПа',
    windUnit: 'м/с'
  },
  en: {
    main: 'Home',
    favorites: 'Favorites',
    addBlock: '+ Add block',
    blocks: 'blocks',
    favTitle: 'Favorite cities',
    emptyFav: 'Favorite cities list is empty.',
    emptyHint: 'Go to the main tab and click ♡ next to the city name.',
    searchPlaceholder: 'Enter city (e.g., Kyiv)',
    feelsLike: 'Feels like',
    wind: 'Wind',
    humidity: 'Humidity',
    pressure: 'Pressure',
    day1: '1 Day',
    days5: '5 Days',
    selectCity: 'Select a city to display the weather',
    loading: 'Fetching weather data...',
    deleteBlockText: 'Are you sure you want to delete the block for',
    searchPlaceholder: 'Enter city (e.g., Kyiv)',
    dayTime: 'Day',
    nightTime: 'Night',
    cancelModal: 'Cancel',
    confirmModal: 'Confirm',
    searching: 'Searching...',
    pressureUnit: 'hPa',
    windUnit: 'm/s'
  }
};

export function useLang() {
  const setLang = (lang) => {
    currentLang.value = lang;
    localStorage.setItem('lang', lang);
    window.location.reload(); 
  };

  const t = (key) => {
    return dictionary[currentLang.value][key] || key;
  };

  return {
    currentLang,
    setLang,
    t
  };
}
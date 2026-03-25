<script setup>
import { ref, computed, onMounted } from 'vue';
import CityAutocomplete from './CityAutocomplete.vue';
import WeatherChart from './WeatherChart.vue';
import { weatherApi } from '../../api/weather';
import BaseModal from '../ui/BaseModal.vue';
import { useFavorites } from '@/composables/useFavorites';
import BaseSpinner from '../ui/BaseSpinner.vue';
import { locationApi } from '@/api/location';
import { useLang } from '@/composables/uselang';

const props = defineProps({
    isMain: {
        type: Boolean,
        default: false
    },
    favoriteCity: {
        type: Object,
        default: null
    }
});
const { isFavorite, toggleFavorite } = useFavorites();
const isModalOpen = ref(false);
const showLimitModal = ref(false);
const weatherData = ref(null);
const isLoading = ref(false);

const { t, currentLang } = useLang();
const forecastList = ref([]);
const viewMode = ref('day');
const timeOfDay = ref('d');
const emit = defineEmits(['remove']);

onMounted(() => {
    if (props.favoriteCity) {
        handleCitySelect({
            lat: props.favoriteCity.lat,
            lon: props.favoriteCity.lon,
            name: props.favoriteCity.name
        });
    }
});
const processedForecast = computed(() => {
    if (!forecastList.value.length) return { labels: [], data: [] };

    const locale = currentLang.value === 'uk' ? 'uk-UA' : 'en-US';
    const filteredList = forecastList.value.filter(item => item.sys.pod === timeOfDay.value);

    if (viewMode.value === 'day') {
        const next24 = filteredList.slice(0, 4);
        return {
            labels: next24.map(item => {
                const date = new Date(item.dt * 1000);
                return date.toLocaleTimeString(locale, { hour: '2-digit', minute: '2-digit' });
            }),
            data: next24.map(item => Math.round(item.main.temp))
        };
    } else {
        const dailyData = {};
        filteredList.forEach(item => {
            const date = new Date(item.dt * 1000);
            const dayString = date.toLocaleDateString(locale, { day: 'numeric', month: 'short' });
            if (!dailyData[dayString]) dailyData[dayString] = { sum: 0, count: 0 };
            dailyData[dayString].sum += item.main.temp;
            dailyData[dayString].count += 1;
        });

        const labels = Object.keys(dailyData);
        const data = labels.map(label => Math.round(dailyData[label].sum / dailyData[label].count));
        return { labels, data };
    }
});
const handleCitySelect = async (city) => {
    isLoading.value = true;
    try {
        const [currentRes, forecastRes] = await Promise.all([
            weatherApi.getCurrentWeather(city.lat, city.lon),
            weatherApi.getForecast(city.lat, city.lon)
        ]);
        weatherData.value = currentRes.data;
        forecastList.value = forecastRes.data.list;
    } catch (error) {
        console.error('Помилка при отриманні погоди:', error);
    } finally {
        isLoading.value = false;
    }
};
onMounted(async () => {
    if (props.favoriteCity) {
        handleCitySelect({
            lat: props.favoriteCity.lat,
            lon: props.favoriteCity.lon,
            name: props.favoriteCity.name
        });
    } else if (props.isMain) {
        isLoading.value = true;
        try {
            const ipData = await locationApi.getUserByIP();
            await handleCitySelect({
                lat: ipData.lat,
                lon: ipData.lon,
                name: ipData.city
            });
        } catch (error) {
            console.error('Помилка отримання локації за IP:', error);
        } finally {
        }
    }
});
const confirmDelete = () => {
    isModalOpen.value = false;
    emit('remove');
};
const handleFavoriteClick = () => {
    const result = toggleFavorite(weatherData.value);

    if (!result.success && result.error === 'limit_reached') {
        showLimitModal.value = true;
    }
};
</script>


<template>
    <div class="weather-block">
        <button v-if="!isMain && !favoriteCity" class="remove-btn" @click="isModalOpen = true"
            :title="t('removeBlockTitle')">
            ✕
        </button>

        <CityAutocomplete v-if="!favoriteCity" @select="handleCitySelect" />

        <div v-if="isLoading" class="loading-state">
            <BaseSpinner />
            <p>{{ t('loading') }}</p>
        </div>

        <div v-else-if="weatherData" class="weather-layout">

            <div class="weather-info">
                <div class="info-header">
                    <div class="title-wrapper">
                        <h3>{{ weatherData.name }}, {{ weatherData.sys.country }}</h3>
                        <button class="favorite-btn" :class="{ 'is-active': isFavorite(weatherData.name) }"
                            @click="handleFavoriteClick" :title="t('addToFavorites')">
                            {{ isFavorite(weatherData.name) ? '♥' : '♡' }}
                        </button>
                    </div>
                    <p class="description">{{ weatherData.weather[0].description }}</p>
                </div>

                <div class="current-temp-wrapper">
                    <img :src="`https://openweathermap.org/img/wn/${weatherData.weather[0].icon}@4x.png`"
                        :alt="weatherData.weather[0].description" class="weather-icon" />
                    <div class="main-temp">{{ Math.round(weatherData.main.temp) }}°</div>
                </div>

                <div class="weather-details">
                    <div class="detail-item">
                        <span class="label">{{ t('feelsLike') }}</span>
                        <span class="value">{{ Math.round(weatherData.main.feels_like) }} °C</span>
                    </div>
                    <div class="detail-item">
                        <span class="label">{{ t('wind') }}</span>
                        <span class="value">{{ weatherData.wind.speed }} {{ t('windUnit') }}</span>
                    </div>
                    <div class="detail-item">
                        <span class="label">{{ t('humidity') }}</span>
                        <span class="value">{{ weatherData.main.humidity }} %</span>
                    </div>
                    <div class="detail-item">
                        <span class="label">{{ t('pressure') }}</span>
                        <span class="value">{{ weatherData.main.pressure }} {{ t('pressureUnit') }}</span>
                    </div>
                </div>
            </div>

            <div class="weather-chart-section">
                <div class="view-toggles">
                    <div class="toggle-group">
                        <button :class="{ active: viewMode === 'day' }" @click="viewMode = 'day'">
                            {{ t('day1') }}
                        </button>
                        <button :class="{ active: viewMode === 'week' }" @click="viewMode = 'week'">
                            {{ t('days5') }}
                        </button>
                    </div>

                    <div class="toggle-group">
                        <button :class="{ active: timeOfDay === 'd' }" @click="timeOfDay = 'd'">
                            ☀️ {{ t('dayTime') }}
                        </button>
                        <button :class="{ active: timeOfDay === 'n' }" @click="timeOfDay = 'n'">
                            🌙 {{ t('nightTime') }}
                        </button>
                    </div>
                </div>

                <div class="chart-wrapper">
                    <WeatherChart :chartData="processedForecast" />
                </div>
            </div>

        </div>

        <div v-else class="placeholder">
            <p>{{ t('selectCity') }}</p>
        </div>

    </div>
    <BaseModal v-if="isModalOpen" :title="t('deleteBlockTitle')" :confirmText="t('delete')"
        @cancel="isModalOpen = false" @confirm="confirmDelete">
        {{ t('deleteBlockText') }}
    </BaseModal>
    <BaseModal v-if="showLimitModal" :title="t('limitTitle')" :confirmText="t('understood')"
        @cancel="showLimitModal = false" @confirm="showLimitModal = false">
        {{ t('limitMessage') }}
    </BaseModal>
</template>


<style lang="scss" scoped>
.weather-block {
    background-color: #ffffff;
    border: 1px solid #eaeaea;
    border-radius: 16px;
    padding: 24px;
    margin-bottom: 24px;
    position: relative;
    box-shadow: 0 8px 24px rgba(0, 0, 0, 0.04);
    transition: box-shadow 0.3s ease;

    &:hover {
        box-shadow: 0 12px 32px rgba(0, 0, 0, 0.08);
    }

    .remove-btn {
        position: absolute;
        top: -10px;
        right: -10px;
        width: 30px;
        height: 30px;
        background: #ff4d4f;
        color: white;
        border: none;
        border-radius: 50%;
        cursor: pointer;
        font-size: 14px;
        display: flex;
        align-items: center;
        justify-content: center;
        box-shadow: 0 2px 8px rgba(255, 77, 79, 0.4);
        transition: transform 0.2s ease, background 0.2s ease;

        &:hover {
            background: #ff7875;
            transform: scale(1.1);
        }
    }

    .weather-layout {
        display: grid;
        grid-template-columns: 1fr 1.5fr;
        gap: 40px;
        margin-top: 20px;
        overflow: hidden;

        @media (max-width: 992px) {
            grid-template-columns: 1fr;
            gap: 30px;
        }
    }

    .weather-info {
        display: flex;
        flex-direction: column;
        justify-content: center;

        .info-header {
            h3 {
                margin: 0 0 5px 0;
                font-size: 24px;
                color: #333;
            }

            .description {
                margin: 0;
                color: #777;
                font-size: 16px;
                text-transform: capitalize;
            }

            .title-wrapper {
                display: flex;
                align-items: center;
                gap: 10px;

                h3 {
                    margin: 0;
                    font-size: 24px;
                    color: #333;
                }

                .favorite-btn {
                    background: none;
                    border: none;
                    font-size: 28px;
                    line-height: 1;
                    color: #ccc;
                    cursor: pointer;
                    padding: 0;
                    transition: all 0.2s ease;
                    display: flex;
                    align-items: center;

                    &:hover {
                        transform: scale(1.1);
                    }

                    &.is-active {
                        color: #ff4d4f;
                        animation: pop 0.3s ease;
                    }
                }
            }
        }

        .current-temp-wrapper {
            display: flex;
            align-items: center;
            margin: 15px 0;

            .weather-icon {
                width: 100px;
                height: 100px;
                margin-left: -15px;
            }

            .main-temp {
                font-size: 64px;
                font-weight: 700;
                color: #222;
                line-height: 1;
            }
        }

        .weather-details {
            display: grid;
            grid-template-columns: repeat(2, 1fr);
            gap: 15px;
            background: #f8f9fa;
            padding: 15px;
            border-radius: 12px;



            .detail-item {
                display: flex;
                flex-direction: column;

                .label {
                    font-size: 12px;
                    color: #888;
                    margin-bottom: 4px;
                }

                .value {
                    font-size: 15px;
                    font-weight: 600;
                    color: #444;
                }
            }

            @media (max-width: 450px) {
                grid-template-columns: 1fr;
            }
        }
    }

    .weather-chart-section {
        min-width: 0;
        width: 100%;
        display: flex;
        flex-direction: column;

        .view-toggles {
            display: flex;
            justify-content: space-between;
            align-items: center;
            margin-bottom: 15px;

            .toggle-group {
                display: flex;
                gap: 6px;

                button {
                    padding: 6px 14px;
                    border: 1px solid #e0e0e0;
                    background: #f8f9fa;
                    color: #555;
                    border-radius: 12px;
                    cursor: pointer;
                    font-weight: 600;
                    font-size: 13px;
                    transition: all 0.3s ease;

                    &:hover {
                        background: #e9ecef;
                    }

                    &.active {
                        background: #007bff;
                        border-color: #007bff;
                        color: #fff;
                        box-shadow: 0 4px 10px rgba(0, 123, 255, 0.2);
                    }
                }
            }
        }

        .chart-wrapper {
            width: 100%;
            height: 250px;
            position: relative;
            padding: 10px;
            background: var(--secondary-bg);
            border-radius: 12px;
        }
    }

    .placeholder {
        margin-top: 20px;
        text-align: center;
        color: #888;
        padding: 40px;
        background: #f8f9fa;
        border-radius: 12px;
        border: 1px dashed #ccc;
    }
}

@keyframes pop {
    0% {
        transform: scale(1);
    }

    50% {
        transform: scale(1.3);
    }

    100% {
        transform: scale(1);
    }
}
</style>
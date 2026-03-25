<script setup>
import { ref } from 'vue';
import { locationApi } from '@/api/location';
import { useLang } from '@/composables/uselang';
const { t } = useLang();
const query = ref('');
const results = ref([]);
const isOpen = ref(false);
const isLoading = ref(false);
let debounceTimeout = null;

const emit = defineEmits(['select']);

const onInput = () => {
    clearTimeout(debounceTimeout);

    if (query.value.trim().length < 2) {
        isOpen.value = false;
        results.value = [];
        return;
    }

    isLoading.value = true;

    debounceTimeout = setTimeout(async () => {
        try {
            const response = await locationApi.searchCities(query.value);
            results.value = response.data;
            isOpen.value = true;
        } catch (error) {
            console.error('Помилка пошуку міст:', error);
        } finally {
            isLoading.value = false;
        }
    }, 500);
};

const selectCity = (city) => {
    query.value = city.name;
    isOpen.value = false;

    emit('select', {
        lat: city.lat,
        lon: city.lon,
        name: city.name
    });
};
</script>

<template>
    <div class="autocomplete-wrapper">
        <input type="text" v-model="query" @input="onInput" :placeholder="t('searchPlaceholder')"
            class="autocomplete-input" />

        <ul v-if="isOpen && results.length" class="autocomplete-dropdown">
            <li v-for="(city, index) in results" :key="index" @click="selectCity(city)" class="autocomplete-item">
                {{ city.name }}, {{ city.country }}
                <span v-if="city.state">({{ city.state }})</span>
            </li>
        </ul>

        <div v-if="isLoading" class="autocomplete-loading">{{ t('searching') }}</div>
    </div>
</template>



<style lang="scss" scoped>
.autocomplete-wrapper {
    position: relative;
    width: 100%;
    max-width: 400px;
    box-sizing: border-box;
}

.autocomplete-input {
    width: 100%;
    padding: 10px 15px;
    border: 1px solid #ccc;
    border-radius: 8px;
    font-size: 16px;
    outline: none;
    transition: border-color 0.3s ease;
box-sizing: border-box;
    &:focus {
        border-color: #007bff;
    }
}

.autocomplete-dropdown {
    position: absolute;
    top: 100%;
    left: 0;
    width: 100%;
    margin: 4px 0 0 0;
    padding: 0;
    list-style: none;
    background: white;
    border: 1px solid #eee;
    border-radius: 8px;
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
    z-index: 10;
    overflow: hidden;
    box-sizing: border-box;
}

.autocomplete-item {
    padding: 12px 15px;
    cursor: pointer;
    border-bottom: 1px solid #f5f5f5;
    transition: background-color 0.2s ease;

    &:last-child {
        border-bottom: none;
    }

    &:hover {
        background-color: #f0f8ff;
    }
}

.autocomplete-loading {
    position: absolute;
    top: 100%;
    left: 0;
    margin-top: 5px;
    font-size: 12px;
    color: #666;
}
</style>
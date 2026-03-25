<script setup>
import { ref, onMounted } from 'vue';
import AppHeader from './components/layout/AppHeader.vue';
import WeatherBlock from './components/weather/WeatherBlock.vue';
import { useFavorites } from './composables/useFavorites';
import { useLang } from './composables/uselang';

const { t } = useLang();
const { favorites } = useFavorites();

const currentTab = ref('main');
const blocks = ref([
  { id: Date.now(), isMain: true }
]);

const addBlock = () => {
  if (blocks.value.length < 5) {
    blocks.value.push({ id: Date.now(), isMain: false });
  } else {
    alert('Максимум 5 блоків!');
  }
};

const removeBlock = (id) => {
  const blockToDelete = blocks.value.find(b => b.id === id);
  if (blockToDelete && blockToDelete.isMain) return;
  blocks.value = blocks.value.filter(block => block.id !== id);
};
const handleTabChange = (tab) => {
  console.log('AppHeader відправив таб:', tab);

  const tabName = typeof tab === 'string' ? tab.toLowerCase() : '';

  if (tabName.includes('main') || tabName.includes('головна')) {
    currentTab.value = 'main';
  } else if (tabName.includes('fav') || tabName.includes('вибран') || tabName.includes('обран')) {
    currentTab.value = 'favorites';
  } else {
    currentTab.value = tab;
  }
};
</script>

<template>
  <AppHeader @change-tab="handleTabChange" />

  <main class="container">

    <div v-show="currentTab === 'main'">
      <div class="actions-panel">
        <button class="add-btn" @click="addBlock" :disabled="blocks.length >= 5">
          {{ t('addBlock') }}
        </button>
        <span class="blocks-counter">{{ blocks.length }} / 5 {{ t('blocks') }}</span>
      </div>

      <div class="blocks-container">
        <WeatherBlock v-for="block in blocks" :key="block.id" :is-main="block.isMain" @remove="removeBlock(block.id)" />
      </div>
    </div>

    <div v-show="currentTab === 'favorites'" class="favorites-tab">
      <h2 class="tab-title">{{ t('favTitle') }} ({{ favorites.length }} / 5)</h2>

      <div v-if="favorites.length === 0" class="empty-state">
        <p>{{ t('emptyFav') }}</p>
        <p>{{ t('emptyHint') }}</p>
      </div>

      <div v-else class="blocks-container">
        <WeatherBlock v-for="city in favorites" :key="city.name" :favoriteCity="city" />
      </div>
    </div>

  </main>
</template>

<style scoped>
.container {
  max-width: 1200px;
  min-width: 360px;
  width: 100%;
  margin: 0 auto;
  padding: 0 15px;
  box-sizing: border-box;
}

.tab-title {
  font-size: 28px;
  color: #333;
  margin: 30px 0 20px 0;
}

.empty-state {
  text-align: center;
  padding: 50px 20px;
  background: #f8f9fa;
  border-radius: 12px;
  color: #666;
  font-size: 16px;
  border: 1px dashed #ccc;
}

.empty-state p {
  margin: 10px 0;
}

.actions-panel {
  display: flex;
  align-items: center;
  gap: 15px;
  margin: 20px 0;
}

.add-btn {
  background-color: #007bff;
  color: white;
  border: none;
  padding: 10px 20px;
  border-radius: 8px;
  font-size: 16px;
  cursor: pointer;
  transition: background 0.3s;
}

.add-btn:hover:not(:disabled) {
  background-color: #0056b3;
}

.add-btn:disabled {
  background-color: #ccc;
  cursor: not-allowed;
}

.blocks-counter {
  color: #666;
  font-size: 14px;
}
</style>
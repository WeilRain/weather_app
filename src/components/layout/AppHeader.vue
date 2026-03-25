<template>
  <header class="header">
    <h1 class="header__logo">Weather App</h1>
    <div class="header__container">


      <nav class="header__nav">
        <button :class="['nav-btn', { 'is-active': activeTab === 'main' }]" @click="setTab('main')">
          {{ t('main') }}
        </button>
        <button :class="['nav-btn', { 'is-active': activeTab === 'favorites' }]" @click="setTab('favorites')">
          {{ t('favorites') }}
        </button>
        <div class="nav-underline" :class="activeTab"></div>
      </nav>

      <div class="header__controls">
        <div class="lang-switch">
          <span class="lang-btn" :class="{ active: currentLang === 'uk' }" @click="setLang('uk')">UA</span>
          <span class="divider">|</span>
          <span class="lang-btn" :class="{ active: currentLang === 'en' }" @click="setLang('en')">EN</span>
        </div>

      </div>
    </div>
  </header>
</template>

<script setup>
import { useLang } from '@/composables/uselang';
import { ref } from 'vue';

const { t, currentLang, setLang } = useLang();
const activeTab = ref('main');

const emit = defineEmits(['change-tab']);

const setTab = (tab) => {
  activeTab.value = tab;
  emit('change-tab', tab);
};
</script>

<style lang="scss" scoped>
.header {
  width: 100%;
  padding: 20px 0;
  background: rgba(255, 255, 255, 0.1);
  backdrop-filter: blur(10px);
  border-bottom: 1px solid rgba(255, 255, 255, 0.2);

  &__container {
    max-width: 1200px;
    margin: 0 auto;
    padding: 0 15px;
    display: flex;
    justify-content: space-between;
    align-items: center;
  }

  &__logo {
    font-size: 24px;
    font-weight: 700;
    color: #333;
    margin: 0;
    text-align: center;
  }

  &__nav {
    display: flex;
    gap: 30px;
    position: relative;
  }
}

.nav-btn {
  background: none;
  border: none;
  font-size: 16px;
  font-weight: 500;
  color: #666;
  cursor: pointer;
  padding: 10px 5px;
  position: relative;
  transition: color 0.3s ease;

  &:hover {
    color: #000;
  }

  &.is-active {
    color: #4a90e2;
    font-weight: 600;

    &::after {
      content: '';
      position: absolute;
      bottom: 0;
      left: 0;
      width: 100%;
      height: 3px;
      background: #4a90e2;
      border-radius: 2px;
      transform: scaleX(1);
    }
  }
}

.nav-underline {
  position: absolute;
  bottom: 0;
  height: 3px;
  background: #4a90e2;
  border-radius: 2px;
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);

  &.main {
    left: 0;
    width: 72px;
  }

  &.favorites {
    left: calc(72px + 30px);
    width: 68px;
  }
}

.header__controls {
  display: flex;
  gap: 15px;
  align-items: center;
}

.control-placeholder {
  cursor: pointer;
  font-size: 14px;
  color: #888;
}


.lang-switch {
  display: flex;
  gap: 8px;
  align-items: center;
  font-size: 14px;
  color: #888;

  .lang-btn {
    cursor: pointer;
    transition: color 0.3s ease;

    &:hover {
      color: #333;
    }

    &.active {
      color: #4a90e2;
      font-weight: bold;
    }
  }

  .divider {
    color: #ccc;
    cursor: default;
  }
}

@media (max-width: 600px) {
  .header__container {
    flex-direction: column;
    gap: 15px;
  }
}
</style>
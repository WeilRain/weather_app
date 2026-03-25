import { ref } from 'vue';

const weatherBlocks = ref([]);

export default function useWeatherBlocks() {
  const addBlock = block => {
    if (weatherBlocks.value.length < 5) {
      weatherBlocks.value.push(block);
    }
  };

  const removeBlock = id => {
    weatherBlocks.value = weatherBlocks.value.filter(b => b.id !== id);
  };

  return {
    weatherBlocks,
    addBlock,
    removeBlock,
  };
}

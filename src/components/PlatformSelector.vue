<template>
  <div class="platform-selector">
    <label for="platform-select" class="selector-label">
      Choose Platform
    </label>
    
    <!-- Loading state -->
    <div v-if="loading" class="loading-state">
      Loading platforms...
    </div>
    
    <!-- Error state -->
    <div v-else-if="error" class="error-state">
      <p>Error loading platforms: {{ error }}</p>
      <button @click="loadPlatforms" class="retry-button">Retry</button>
    </div>
    
    <!-- Normal state -->
    <select 
      v-else
      id="platform-select"
      v-model="selectedPlatform"
      @change="handlePlatformChange"
      class="selector-dropdown"
      :disabled="platforms.length === 0"
    >
      <option value="" disabled>
        {{ platforms.length === 0 ? 'No platforms available' : 'Select a platform...' }}
      </option>
      <option 
        v-for="platform in platforms" 
        :key="platform.id" 
        :value="platform"
      >
        {{ platform.name }}
      </option>
    </select>
    
    <div v-if="selectedPlatform" class="platform-info">
      <div class="selected-platform">
        <strong>Selected:</strong> {{ selectedPlatform.name }}
      </div>
      <div class="available-actions">
        {{ actionCount }} actions available
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, defineEmits } from 'vue'
import { api } from '@/services/api.js'

// Props and emits
const emit = defineEmits(['update:modelValue'])

// Reactive data
const selectedPlatform = ref(null)
const platforms = ref([])
const actionCount = ref(0)
const loading = ref(false)
const error = ref(null)

// Methods
const handlePlatformChange = () => {
  setActionCount(selectedPlatform.value.id)
  emit('update:modelValue', selectedPlatform.value)
}

const setActionCount = async (platformId) => {
  try {
    const actions = await api.platforms.getActions(platformId)
    actionCount.value = actions.length
  } catch (err) {
    console.error('Error fetching actions:', err)
    actionCount.value = 0
  }
}

const loadPlatforms = async () => {
  loading.value = true
  error.value = null
  
  try {
    platforms.value = await api.platforms.getAll()
  } catch (err) {
    error.value = err.message
    console.error('Error loading platforms:', err)
  } finally {
    loading.value = false
  }
}

// Load platforms on component mount
onMounted(() => {
  loadPlatforms()
})
</script>

<style scoped>
.platform-selector {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.selector-label {
  font-weight: 500;
  color: #495057;
  font-size: 0.95rem;
  margin-bottom: 4px;
}

.selector-dropdown {
  width: 100%;
  padding: 14px 20px;
  border: 2px solid #dee2e6;
  border-radius: 8px;
  font-size: 1.1rem;
  background-color: white;
  color: #495057;
  cursor: pointer;
  transition: all 0.2s ease;
}

.selector-dropdown:focus {
  outline: none;
  border-color: #6c757d;
  box-shadow: 0 0 0 3px rgba(108, 117, 125, 0.1);
}

.selector-dropdown:hover {
  border-color: #adb5bd;
}

.selector-dropdown option {
  padding: 8px;
}

.platform-info {
  background-color: #f8f9fa;
  border: 1px solid #dee2e6;
  border-radius: 6px;
  padding: 12px;
  margin-top: 8px;
}

.selected-platform {
  color: #212529;
  font-size: 0.95rem;
  margin-bottom: 4px;
}

.available-actions {
  color: #6c757d;
  font-size: 0.85rem;
}

.loading-state {
  padding: 14px 20px;
  background-color: #f8f9fa;
  border: 2px solid #dee2e6;
  border-radius: 8px;
  color: #6c757d;
  text-align: center;
  font-style: italic;
}

.error-state {
  padding: 14px 20px;
  background-color: #f8d7da;
  border: 2px solid #f5c6cb;
  border-radius: 8px;
  color: #721c24;
}

.error-state p {
  margin: 0 0 10px 0;
  font-size: 0.9rem;
}

.retry-button {
  background-color: #dc3545;
  color: white;
  border: none;
  padding: 6px 12px;
  border-radius: 4px;
  font-size: 0.85rem;
  cursor: pointer;
  transition: background-color 0.2s ease;
}

.retry-button:hover {
  background-color: #c82333;
}

/* Responsive design */
@media (max-width: 768px) {
  .selector-dropdown {
    padding: 16px 20px;
    font-size: 1.2rem;
  }
}</style>


<template>
  <div class="action-selector">
    <label for="action-select" class="selector-label">
      Choose Action for {{ platform.name }}
    </label>
    
    <!-- Loading state -->
    <div v-if="loading" class="loading-state">
      Loading actions...
    </div>
    
    <!-- Error state -->
    <div v-else-if="error" class="error-state">
      <p>Error loading actions: {{ error }}</p>
      <button @click="loadActions" class="retry-button">Retry</button>
    </div>
    
    <!-- Normal state -->
    <select 
      v-else
      id="action-select"
      v-model="selectedAction"
      @change="handleActionChange"
      class="selector-dropdown"
      :disabled="availableActions.length === 0"
    >
      <option value="" disabled>
        {{ availableActions.length === 0 ? 'No actions available' : 'Select an action...' }}
      </option>
      <option 
        v-for="action in availableActions" 
        :key="action.id" 
        :value="action"
      >
        {{ action.name }}
      </option>
    </select>
    
    <div v-if="selectedAction" class="action-info">
      <div class="selected-action">
        <strong>Selected:</strong> {{ selectedAction.name }}
      </div>
      <div class="action-description">
        {{ selectedAction.description }}
      </div>
      <div class="required-fields">
        {{ fieldCount }} field(s) required
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, defineProps, defineEmits, watch, onMounted } from 'vue'
import { api } from '@/services/api.js'

// Props and emits
const props = defineProps({
  platform: {
    type: Object,
    required: true
  }
})

const emit = defineEmits(['update:modelValue'])

// Reactive data
const selectedAction = ref(null)
const availableActions = ref([])
const fieldCount = ref(0)
const loading = ref(false)
const error = ref(null)

// Methods
const handleActionChange = () => {
  setRequiredFieldsCount()
  emit('update:modelValue', selectedAction.value)
}

const setRequiredFieldsCount = async () => {
  if (!selectedAction.value) {
    fieldCount.value = 0
    return
  }
  
  try {
    const variables = await api.actions.getVariables(selectedAction.value.id)
    fieldCount.value = variables.filter(variable => variable.required).length
  } catch (err) {
    console.error('Error fetching variables:', err)
    fieldCount.value = 0
  }
}

const loadActions = async () => {
  if (!props.platform?.id) return
  
  loading.value = true
  error.value = null
  
  try {
    availableActions.value = await api.platforms.getActions(props.platform.id)
  } catch (err) {
    error.value = err.message
    console.error('Error loading actions:', err)
  } finally {
    loading.value = false
  }
}

// Watch for platform changes to load actions and reset selection
watch(() => props.platform, async (newPlatform) => {
  selectedAction.value = null
  if (newPlatform?.id) {
    await loadActions()
  } else {
    availableActions.value = []
  }
}, { immediate: true })

// Load actions on mount if platform is already set
onMounted(() => {
  if (props.platform?.id) {
    loadActions()
  }
})
</script>

<style scoped>
.action-selector {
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

.action-info {
  background-color: #f8f9fa;
  border: 1px solid #dee2e6;
  border-radius: 6px;
  padding: 12px;
  margin-top: 8px;
}

.selected-action {
  color: #212529;
  font-size: 0.95rem;
  margin-bottom: 6px;
}

.action-description {
  color: #495057;
  font-size: 0.9rem;
  margin-bottom: 6px;
  font-style: italic;
}

.required-fields {
  color: #6c757d;
  font-size: 0.85rem;
  font-weight: 500;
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


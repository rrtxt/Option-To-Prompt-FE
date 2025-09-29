<template>
  <div class="option-to-prompt-converter">
    <div class="header">
      <h1>Option-to-Prompt Converter</h1>
      <p>Convert your automation selections into LLM-ready prompts</p>
    </div>

    <div class="converter-form">
      <!-- Step 1: Platform Selection -->
      <div class="form-section">
        <h2>1. Select Platform</h2>
        <PlatformSelector 
          v-model="selectedPlatform"
          @update:modelValue="onPlatformChange"
        />
      </div>

      <!-- Step 2: Action Selection -->
      <div class="form-section" v-if="selectedPlatform">
        <h2>2. Select Action</h2>
        <ActionSelector 
          :platform="selectedPlatform"
          v-model="selectedAction"
          @update:modelValue="onActionChange"
        />
      </div>

      <!-- Step 3: Variables Input -->
      <div class="form-section" v-if="selectedAction">
        <h2>3. Fill Required Information</h2>
        <DynamicForm 
          :platform="selectedPlatform"
          :action="selectedAction"
          v-model="formVariables"
          @update:modelValue="onVariablesChange"
        />
      </div>

      <!-- Step 4: Prompt Preview -->
      <div class="form-section" v-if="selectedAction">
        <h2>4. Generated Prompt</h2>
        <PromptPreview 
          :platform="selectedPlatform"
          :action="selectedAction"
          :variables="formVariables"
          :validation-errors="validationErrors"
          @clear="clearForm"
        />
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, watch } from 'vue'
import { api } from '@/services/api.js'
import PlatformSelector from './PlatformSelector.vue'
import ActionSelector from './ActionSelector.vue'
import DynamicForm from './DynamicForm.vue'
import PromptPreview from './PromptPreview.vue'

// Reactive state
const selectedPlatform = ref(null)
const selectedAction = ref(null)
const formVariables = ref({})
const validationErrors = ref([])

// Methods
let validationTimer = null

const validateVariablesAsync = async () => {
  if (!selectedPlatform.value?.id || !selectedAction.value?.id) {
    validationErrors.value = []
    return
  }
  
  // Clear existing timer
  if (validationTimer) {
    clearTimeout(validationTimer)
  }
  
  // Debounce validation API calls
  validationTimer = setTimeout(async () => {
    try {
      const response = await api.convert.validateVariables(
        selectedPlatform.value.id,
        selectedAction.value.id,
        formVariables.value
      )
      
      if (response.valid) {
        validationErrors.value = []
      } else {
        validationErrors.value = response.errors || []
      }
    } catch (err) {
      // If validation API fails, use basic client-side validation
      const hasRequiredFields = Object.keys(formVariables.value).length > 0
      validationErrors.value = hasRequiredFields ? [] : ['Please fill in the required fields']
      console.error('Validation error:', err)
    }
  }, 500) // 500ms debounce for API calls
}

const clearForm = () => {
  selectedPlatform.value = null
  selectedAction.value = null
  formVariables.value = {}
  validationErrors.value = []
}

// Event handlers
const onPlatformChange = (platform) => {
  selectedPlatform.value = platform
  // Reset dependent selections
  selectedAction.value = null
  formVariables.value = {}
  validationErrors.value = []
}

const onActionChange = (action) => {
  selectedAction.value = action
  // Reset form variables
  formVariables.value = {}
  validationErrors.value = []
}

const onVariablesChange = (variables) => {
  formVariables.value = variables
  // Trigger async validation
  validateVariablesAsync()
}

// Watch for changes to trigger validation (optimized)
watch([selectedPlatform, selectedAction], () => {
  // Immediate validation for platform/action changes
  validationErrors.value = []
  validateVariablesAsync()
})

// Separate watcher for form variables with debouncing built-in
watch(formVariables, () => {
  validateVariablesAsync()
}, { deep: true })
</script>

<style scoped>
.option-to-prompt-converter {
  max-width: 900px;
  width: 100%;
  margin: 0 auto;
  padding: 20px;
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
}

.header {
  text-align: center;
  margin-bottom: 40px;
}

.header h1 {
  color: #212529;
  margin-bottom: 10px;
  font-size: 2.5rem;
  font-weight: 600;
}

.header p {
  color: #6c757d;
  font-size: 1.1rem;
  margin: 0;
}

.converter-form {
  display: flex;
  flex-direction: column;
  gap: 30px;
}

.form-section {
  background: white;
  border: 1px solid #dee2e6;
  border-radius: 12px;
  padding: 24px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.04);
  transition: all 0.2s ease;
}

.form-section:hover {
  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.08);
}

.form-section h2 {
  color: #212529;
  margin: 0 0 20px 0;
  font-size: 1.4rem;
  font-weight: 500;
  display: flex;
  align-items: center;
  gap: 8px;
}

.form-section h2::before {
  content: '';
  width: 4px;
  height: 24px;
  background: linear-gradient(135deg, #495057 0%, #6c757d 100%);
  border-radius: 2px;
}

/* Responsive design */
@media (max-width: 768px) {
  .option-to-prompt-converter {
    padding: 16px;
  }

  .header h1 {
    font-size: 2rem;
  }

  .form-section {
    padding: 20px;
  }

  .form-section h2 {
    font-size: 1.2rem;
  }
}
</style>


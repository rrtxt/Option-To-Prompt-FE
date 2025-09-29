<template>
  <div class="dynamic-form">
    <!-- Loading State -->
    <div v-if="loading" class="loading-state">
      Loading form fields...
    </div>
    
    <!-- Error State -->
    <div v-else-if="error" class="error-state">
      <p>Error loading form fields: {{ error }}</p>
      <button @click="loadVariables" class="retry-button">Retry</button>
    </div>
    
    <!-- No Fields -->
    <div v-else-if="formFields.length === 0" class="no-fields">
      No additional information required for this action.
    </div>
    
    <!-- Form Fields -->
    <div v-else class="form-fields">
      <div 
        v-for="field in formFields" 
        :key="field.name"
        class="form-field"
      >
        <label :for="field.name" class="field-label">
          {{ field.label }}
          <span v-if="field.required" class="required-indicator">*</span>
        </label>
        
        <!-- Text Input -->
        <input 
          v-if="field.type === 'text' || field.type === 'email' || field.type === 'tel'"
          :id="field.name"
          :type="field.type"
          v-model="formData[field.name]"
          :placeholder="field.placeholder"
          :required="field.required"
          @input="handleFieldChange"
          class="field-input"
        />
        
        <!-- Number Input -->
        <input 
          v-else-if="field.type === 'number'"
          :id="field.name"
          type="number"
          v-model.number="formData[field.name]"
          :placeholder="field.placeholder"
          :required="field.required"
          @input="handleFieldChange"
          class="field-input"
        />
        
        <!-- Textarea -->
        <textarea 
          v-else-if="field.type === 'textarea'"
          :id="field.name"
          v-model="formData[field.name]"
          :placeholder="field.placeholder"
          :required="field.required"
          @input="handleFieldChange"
          rows="3"
          class="field-textarea"
        ></textarea>
        
        <!-- Select Dropdown -->
        <select 
          v-else-if="field.type === 'select'"
          :id="field.name"
          v-model="formData[field.name]"
          :required="field.required"
          @change="handleFieldChange"
          class="field-select"
        >
          <option value="" disabled>Choose {{ field.label.toLowerCase() }}...</option>
          <option 
            v-for="option in field.options" 
            :key="option" 
            :value="option"
          >
            {{ formatOptionLabel(option) }}
          </option>
        </select>
        
        <!-- Field validation message -->
        <div v-if="getFieldError(field.name)" class="field-error">
          {{ getFieldError(field.name) }}
        </div>
      </div>
    </div>
    
    <!-- Form summary -->
    <div v-if="formFields.length > 0" class="form-summary">
      <div class="completion-status">
        {{ completedFields }} of {{ requiredFields }} required fields completed
      </div>
      <div class="progress-bar">
        <div 
          class="progress-fill" 
          :style="{ width: `${completionPercentage}%` }"
        ></div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, defineProps, defineEmits, watch, onMounted } from 'vue'
import { api } from '@/services/api.js'

// Props and emits
const props = defineProps({
  platform: {
    type: Object,
    required: true
  },
  action: {
    type: Object,
    required: true
  },
  validationErrors: {
    type: Array,
    default: () => []
  }
})

const emit = defineEmits(['update:modelValue'])

// Reactive data
const formData = ref({})
const formFields = ref([])
const loading = ref(false)
const error = ref(null)

// Computed
const requiredFields = computed(() => {
  return formFields.value.filter(field => field.required).length
})

const completedFields = computed(() => {
  return formFields.value.filter(field => 
    field.required && formData.value[field.name] && 
    String(formData.value[field.name]).trim() !== ''
  ).length
})

const completionPercentage = computed(() => {
  if (requiredFields.value === 0) return 100
  return Math.round((completedFields.value / requiredFields.value) * 100)
})

// Methods
const loadVariables = async () => {
  if (!props.action?.id) return
  
  loading.value = true
  error.value = null
  
  try {
    const variables = await api.actions.getVariables(props.action.id)
    // Sort by order field
    formFields.value = variables.sort((a, b) => a.order - b.order)
  } catch (err) {
    error.value = err.message
    console.error('Error loading variables:', err)
  } finally {
    loading.value = false
  }
}

// Debounce function to prevent excessive updates
let debounceTimer = null
let lastEmittedData = '{}'

const handleFieldChange = () => {
  // Clear existing timer
  if (debounceTimer) {
    clearTimeout(debounceTimer)
  }
  
  // Set new timer for debounced update
  debounceTimer = setTimeout(() => {
    const currentData = JSON.stringify(formData.value)
    // Only emit if data has actually changed
    if (currentData !== lastEmittedData) {
      lastEmittedData = currentData
      emit('update:modelValue', { ...formData.value })
    }
  }, 300) // 300ms debounce
}

const formatOptionLabel = (option) => {
  // Convert snake_case or camelCase to Title Case
  return option.replace(/[_-]/g, ' ')
    .replace(/\b\w/g, letter => letter.toUpperCase())
}

const getFieldError = (fieldName) => {
  const error = props.validationErrors.find(err => 
    typeof err === 'object' ? err.field === fieldName : err.includes(fieldName)
  )
  return error ? (typeof error === 'object' ? error.message : error) : null
}

// Watch for action changes to load variables and reset form
watch(() => props.action, async (newAction) => {
  formData.value = {}
  formFields.value = []
  emit('update:modelValue', {})
  
  if (newAction?.id) {
    await loadVariables()
  }
}, { immediate: true })

// Initialize form data structure when fields are loaded
watch(formFields, (newFields) => {
  const newFormData = {}
  newFields.forEach(field => {
    newFormData[field.name] = formData.value[field.name] || field.default_value || ''
  })
  formData.value = newFormData
  emit('update:modelValue', { ...formData.value })
}, { immediate: true })

// Load variables on mount if action is already set
onMounted(() => {
  if (props.action?.id) {
    loadVariables()
  }
})
</script>

<style scoped>
.dynamic-form {
  display: flex;
  flex-direction: column;
  gap: 16px;
  max-width: 100%;
  overflow: hidden; /* Prevent horizontal scrolling */
}

.no-fields {
  background-color: #f8f9fa;
  border: 1px solid #dee2e6;
  border-radius: 6px;
  padding: 16px;
  text-align: center;
  color: #495057;
  font-style: italic;
}

.form-fields {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.form-field {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.field-label {
  font-weight: 500;
  color: #495057;
  font-size: 0.95rem;
  display: flex;
  align-items: center;
  gap: 4px;
}

.required-indicator {
  color: #dc3545;
  font-weight: bold;
}

.field-input,
.field-textarea,
.field-select {
  width: 100%;
  max-width: 100%;
  box-sizing: border-box;
  padding: 12px 16px;
  border: 2px solid #dee2e6;
  border-radius: 6px;
  font-size: 1rem;
  background-color: white;
  color: #495057;
  transition: border-color 0.2s ease, box-shadow 0.2s ease;
  will-change: border-color, box-shadow; /* Optimize for animations */
}

.field-input:focus,
.field-textarea:focus,
.field-select:focus {
  outline: none;
  border-color: #6c757d;
  box-shadow: 0 0 0 3px rgba(108, 117, 125, 0.1);
}

.field-input:hover,
.field-textarea:hover,
.field-select:hover {
  border-color: #adb5bd;
}

.field-textarea {
  resize: vertical;
  min-height: 80px;
  font-family: inherit;
}

.field-select {
  cursor: pointer;
}

.field-error {
  color: #dc3545;
  font-size: 0.85rem;
  margin-top: 4px;
}

.form-summary {
  background-color: #f8f9fa;
  border: 1px solid #dee2e6;
  border-radius: 8px;
  padding: 16px;
  margin-top: 8px;
}

.completion-status {
  color: #495057;
  font-size: 0.9rem;
  margin-bottom: 8px;
  font-weight: 500;
}

.progress-bar {
  width: 100%;
  height: 8px;
  background-color: #dee2e6;
  border-radius: 4px;
  overflow: hidden;
}

.progress-fill {
  height: 100%;
  background: linear-gradient(90deg, #495057 0%, #6c757d 100%);
  border-radius: 4px;
  transition: width 0.5s ease;
  will-change: width; /* Optimize for width animations */
}

.loading-state {
  padding: 20px;
  background-color: #f8f9fa;
  border: 2px solid #dee2e6;
  border-radius: 8px;
  color: #6c757d;
  text-align: center;
  font-style: italic;
}

.error-state {
  padding: 20px;
  background-color: #f8d7da;
  border: 2px solid #f5c6cb;
  border-radius: 8px;
  color: #721c24;
}

.error-state p {
  margin: 0 0 12px 0;
  font-size: 0.9rem;
}

.retry-button {
  background-color: #dc3545;
  color: white;
  border: none;
  padding: 8px 16px;
  border-radius: 6px;
  font-size: 0.9rem;
  cursor: pointer;
  transition: background-color 0.2s ease;
}

.retry-button:hover {
  background-color: #c82333;
}

/* Responsive design */
@media (max-width: 768px) {
  .field-input,
  .field-textarea,
  .field-select {
    padding: 14px 16px;
    font-size: 1.1rem;
  }
}</style>


<template>
  <div class="prompt-preview">
    <!-- Validation Errors -->
    <div v-if="validationErrors.length > 0" class="error-section">
      <div class="error-header">
        Please fix the following issues:
      </div>
      <ul class="error-list">
        <li v-for="error in validationErrors" :key="error" class="error-item">
          {{ error }}
        </li>
      </ul>
    </div>
    
    <!-- Generated Prompt -->
    <div v-else-if="generatedPrompt && !isGenerating" class="prompt-section">
      <div class="prompt-header">
        Generated Prompt
      </div>
      <div class="prompt-content">
        <div class="prompt-text">
          {{ generatedPrompt }}
        </div>
        <div class="prompt-actions">
          <button @click="copyToClipboard" class="copy-button">
            {{ copyButtonText }}
          </button>
          <button @click="generatePrompt" class="regenerate-button">
            Regenerate
          </button>
          <button @click="clearForm" class="clear-button">
            Start Over
          </button>
        </div>
      </div>
      
      <!-- Prompt Details -->
      <div class="prompt-details">
        <div class="detail-item">
          <strong>Platform:</strong> {{ platform.name }}
        </div>
        <div class="detail-item">
          <strong>Action:</strong> {{ action.name }}
        </div>
        <div class="detail-item">
          <strong>Variables:</strong> {{ Object.keys(variables).length }} provided
        </div>
      </div>
    </div>
    
    <!-- Loading State -->
    <div v-if="isGenerating" class="loading-section">
      <div class="loading-spinner"></div>
      <div class="loading-text">Generating your custom prompt...</div>
    </div>
    
    <!-- Generate Button -->
    <div v-else-if="showGenerateButton" class="generate-section">
      <div class="generate-header">
        Ready to Generate Prompt
      </div>
      <p class="generate-description">
        {{ Object.keys(variables).length > 0 
          ? 'All required information has been provided. Click the button below to generate your prompt.' 
          : 'Ready to generate your prompt for this action. No additional information required.' }}
      </p>
      <button @click="generatePrompt" class="generate-button">
        Generate Prompt
      </button>
    </div>
    
    <!-- Error State -->
    <div v-else-if="promptError" class="error-section">
      <div class="error-header">
        Error Generating Prompt
      </div>
      <p class="error-message">{{ promptError }}</p>
      <button @click="generatePrompt" class="retry-button">Retry</button>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, watch, defineProps, defineEmits } from 'vue'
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
  variables: {
    type: Object,
    default: () => ({})
  },
  validationErrors: {
    type: Array,
    default: () => []
  }
})

const emit = defineEmits(['clear'])

// Reactive data
const copyButtonText = ref('Copy Prompt')
const isGenerating = ref(false)
const generatedPrompt = ref('')
const promptError = ref(null)

// Computed
const canGenerate = computed(() => {
  return props.platform?.id && 
         props.action?.id && 
         props.validationErrors.length === 0
  // Note: We removed the variables length check since some actions might not require variables
})

const showGenerateButton = computed(() => {
  return canGenerate.value && !generatedPrompt.value && !isGenerating.value
})

// Methods
const generatePrompt = async () => {
  if (props.validationErrors.length > 0) return
  if (!props.platform?.id || !props.action?.id) return
  
  isGenerating.value = true
  promptError.value = null
  
  try {
    const response = await api.convert.convertToPrompt(
      props.platform.id,
      props.action.id,
      props.variables
    )
    generatedPrompt.value = response.prompt
  } catch (err) {
    promptError.value = err.message || 'Failed to generate prompt'
    console.error('Error generating prompt:', err)
  } finally {
    isGenerating.value = false
  }
}

const copyToClipboard = async () => {
  try {
    await navigator.clipboard.writeText(generatedPrompt.value)
    copyButtonText.value = 'Copied! ✓'
    setTimeout(() => {
      copyButtonText.value = 'Copy Prompt'
    }, 2000)
  } catch (error) {
    console.error('Failed to copy:', error)
    // Fallback for older browsers
    const textArea = document.createElement('textarea')
    textArea.value = generatedPrompt.value
    document.body.appendChild(textArea)
    textArea.select()
    document.execCommand('copy')
    document.body.removeChild(textArea)
    
    copyButtonText.value = 'Copied! ✓'
    setTimeout(() => {
      copyButtonText.value = 'Copy Prompt'
    }, 2000)
  }
}

const clearForm = () => {
  generatedPrompt.value = ''
  promptError.value = null
  emit('clear')
}

// Reset prompt when platform or action changes
watch([() => props.platform, () => props.action], () => {
  generatedPrompt.value = ''
  promptError.value = null
})

// Clear prompt when validation errors appear
watch(() => props.validationErrors, (newErrors) => {
  if (newErrors.length > 0) {
    generatedPrompt.value = ''
    promptError.value = null
  }
})
</script>

<style scoped>
.prompt-preview {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

/* Error Section */
.error-section {
  background-color: #f8f9fa;
  border: 1px solid #dee2e6;
  border-radius: 8px;
  padding: 16px;
}

.error-header {
  color: #dc3545;
  font-weight: 600;
  font-size: 1rem;
  margin-bottom: 12px;
}

.error-list {
  margin: 0;
  padding-left: 20px;
}

.error-item {
  color: #dc3545;
  margin-bottom: 4px;
  font-size: 0.9rem;
}

/* Prompt Section */
.prompt-section {
  background-color: #f8f9fa;
  border: 1px solid #dee2e6;
  border-radius: 8px;
  padding: 20px;
}

.prompt-header {
  color: #495057;
  font-weight: 600;
  font-size: 1.1rem;
  margin-bottom: 16px;
}

.prompt-content {
  background-color: white;
  border: 1px solid #dee2e6;
  border-radius: 6px;
  padding: 16px;
  margin-bottom: 16px;
}

.prompt-text {
  color: #495057;
  line-height: 1.6;
  font-size: 0.95rem;
  margin-bottom: 16px;
  font-family: 'Monaco', 'Menlo', 'Ubuntu Mono', monospace;
  background-color: #f8f9fa;
  padding: 12px;
  border-radius: 4px;
  border-left: 4px solid #6c757d;
  white-space: pre-wrap;
  word-wrap: break-word;
}

.prompt-actions {
  display: flex;
  gap: 12px;
  flex-wrap: wrap;
}

.copy-button,
.clear-button,
.regenerate-button {
  padding: 8px 16px;
  border-radius: 6px;
  font-size: 0.9rem;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.2s ease;
  border: none;
}

.copy-button {
  background-color: #495057;
  color: white;
}

.copy-button:hover {
  background-color: #343a40;
  transform: translateY(-1px);
}

.clear-button {
  background-color: #f8f9fa;
  color: #495057;
  border: 1px solid #dee2e6;
}

.clear-button:hover {
  background-color: #e9ecef;
  transform: translateY(-1px);
}

.regenerate-button {
  background-color: #6c757d;
  color: white;
}

.regenerate-button:hover {
  background-color: #5a6268;
  transform: translateY(-1px);
}

/* Prompt Details */
.prompt-details {
  display: flex;
  flex-direction: column;
  gap: 8px;
  padding-top: 16px;
  border-top: 1px solid #dee2e6;
}

.detail-item {
  color: #495057;
  font-size: 0.85rem;
}

/* Loading Section */
.loading-section {
  background-color: #f8f9fa;
  border: 1px solid #dee2e6;
  border-radius: 8px;
  padding: 20px;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 12px;
}

.loading-spinner {
  width: 20px;
  height: 20px;
  border: 2px solid #adb5bd;
  border-top: 2px solid #6c757d;
  border-radius: 50%;
  animation: spin 1s linear infinite;
}

@keyframes spin {
  0% { transform: rotate(0deg); }
  100% { transform: rotate(360deg); }
}

.loading-text {
  color: #495057;
  font-weight: 500;
}

.error-message {
  color: #721c24;
  font-size: 0.9rem;
  margin: 8px 0 12px 0;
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

/* Generate Section */
.generate-section {
  background: linear-gradient(135deg, #f8f9fa 0%, #e9ecef 100%);
  border: 2px solid #28a745;
  border-radius: 12px;
  padding: 24px;
  text-align: center;
  position: relative;
  overflow: hidden;
}

.generate-section::before {
  content: '';
  position: absolute;
  top: 0;
  left: -100%;
  width: 100%;
  height: 100%;
  background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.3), transparent);
  animation: shimmer 2s infinite;
}

@keyframes shimmer {
  0% { left: -100%; }
  100% { left: 100%; }
}

.generate-header {
  color: #28a745;
  font-weight: 600;
  font-size: 1.2rem;
  margin-bottom: 12px;
}

.generate-description {
  color: #495057;
  font-size: 0.95rem;
  margin-bottom: 20px;
  line-height: 1.5;
}

.generate-button {
  background: linear-gradient(135deg, #28a745 0%, #20c997 100%);
  color: white;
  border: none;
  padding: 14px 32px;
  border-radius: 8px;
  font-size: 1rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
  text-transform: uppercase;
  letter-spacing: 0.5px;
  box-shadow: 0 4px 15px rgba(40, 167, 69, 0.3);
  position: relative;
  z-index: 1;
}

.generate-button:hover {
  transform: translateY(-2px);
  box-shadow: 0 6px 20px rgba(40, 167, 69, 0.4);
  background: linear-gradient(135deg, #20c997 0%, #28a745 100%);
}

.generate-button:active {
  transform: translateY(0);
  box-shadow: 0 2px 10px rgba(40, 167, 69, 0.3);
}

/* Responsive design */
@media (max-width: 768px) {
  .prompt-actions {
    flex-direction: column;
  }
  
  .copy-button,
  .clear-button,
  .regenerate-button {
    width: 100%;
    padding: 12px 16px;
  }
  
  .prompt-details {
    flex-direction: column;
  }
  
  .generate-button {
    width: 100%;
    padding: 16px 32px;
    font-size: 1.1rem;
  }
  
  .generate-section {
    padding: 20px;
  }
}</style>


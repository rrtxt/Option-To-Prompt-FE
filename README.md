# OptionToPrompt Frontend

A modern Vue.js 3 application that provides an intuitive interface for converting platform + action selections into LLM-ready prompts. Built with Vite for fast development and optimized production builds.

## Features

### Core Functionality
- **Platform Selection**: Dynamic dropdown with popular social media platforms
- **Action Selection**: Context-aware action dropdown based on selected platform
- **Dynamic Forms**: Auto-generated form fields based on action requirements
- **Real-time Preview**: Live prompt generation and preview
- **Error Handling**: Comprehensive validation and user-friendly error messages

### User Experience
- **Responsive Design**: Mobile-first approach with modern UI components
- **Progressive Enhancement**: Works without JavaScript for basic functionality
- **Accessibility**: WCAG 2.1 compliant with keyboard navigation support
- **Performance**: Optimized bundle size and lazy loading

### Technical Features
- **Vue 3 Composition API**: Modern reactive state management
- **TypeScript Support**: Type-safe development (via JSConfig)
- **Hot Module Replacement**: Instant feedback during development
- **Modern ES Modules**: Optimized bundling with Vite
- **ESLint Integration**: Consistent code quality and formatting

## Technology Stack

- **Framework**: Vue.js 3.5.18
- **Build Tool**: Vite 7.0.6
- **Language**: JavaScript (ES2022+)
- **Styling**: CSS3 with modern features
- **Linting**: ESLint 9.31.0 with Vue plugin
- **Formatting**: Prettier 3.6.2

## Installation

### Prerequisites
- Node.js (^20.19.0 || >=22.12.0)
- npm or yarn package manager

### Quick Start

```bash
# Clone the repository
git clone https://github.com/rrtxt/Option-To-Prompt-FE.git
cd OptionToPrompt/FE

# Install dependencies
npm install

# Start development server
npm run dev
```

The application will be available at `http://localhost:5173`

### Available Scripts

```bash
# Development server with hot reload
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview

# Lint and auto-fix code
npm run lint

# Format code with Prettier
npm run format
```

## Usage Examples

### Basic Usage Flow

1. **Select Platform**: Choose from available platforms (Instagram, Facebook, LinkedIn, etc.)
2. **Choose Action**: Select the desired action (Create Post, Send Message, etc.)
3. **Fill Variables**: Complete the dynamically generated form fields
4. **Generate Prompt**: Click to generate and preview the LLM-ready prompt

### Example Interaction

```javascript
// Platform Selection
selectedPlatform: "Instagram"

// Action Selection  
selectedAction: "Create Post"

// Variable Input
variables: {
  content: "Excited to share our latest product update! 🚀",
  hashtags: "#innovation #startup #tech",
  schedule_time: "2024-01-15T14:30:00Z"
}

// Generated Prompt
prompt: "Create a new Instagram post with the following content: 'Excited to share our latest product update! 🚀' using hashtags: #innovation #startup #tech, scheduled for 2024-01-15 at 14:30 UTC"
```

## Configuration

### API Configuration

```javascript
// src/services/api.js
const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8000'
const API_VERSION = '/api/v1'

// Configure proxy for development (vite.config.js)
server: {
  proxy: {
    '/api': {
      target: 'http://localhost:8000',
      changeOrigin: true
    }
  }
}
```

### Environment Variables

Create a `.env` file for environment-specific configuration:

```bash
# API Configuration
VITE_API_BASE_URL=http://localhost:8000

# Feature Flags
VITE_ENABLE_ANALYTICS=false
VITE_ENABLE_DEBUG=true

# UI Configuration  
VITE_APP_TITLE="OptionToPrompt Converter"
VITE_DEFAULT_THEME="light"
```

## Production Deployment

### Build Process

```bash
# Create production build
npm run build

# Build output will be in dist/ directory
# Static files ready for deployment to any web server
```

## Additional Resources

- [Vue.js 3 Documentation](https://vuejs.org/)
- [Vite Documentation](https://vite.dev/)
- [Vue Composition API Guide](https://vuejs.org/guide/extras/composition-api-faq.html)
- [ESLint Vue Plugin](https://eslint.vuejs.org/)

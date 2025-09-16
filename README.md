# React Template

A comprehensive React application template with modern tools and best practices for rapid development of web and mobile applications.

## 🚀 Features

- **⚡ Vite 7.x** - Fast development server and optimized builds with PWA support
- **⚛️ React 19.x** - Latest React with TypeScript support
- **🎨 Mantine UI 8.x** - Complete component library with theming
- **📱 Capacitor 7.x** - Cross-platform mobile development
- **🔗 GraphQL** - Apollo Client 4.x for GraphQL integration
- **💾 IndexedDB** - Dexie abstraction for local database
- **📊 Zustand** - Lightweight state management with persistence
- **🌍 i18next** - Internationalization support (EN, ES, FR)
- **🐛 Sentry 10.x** - Error tracking and performance monitoring
- **🎯 TypeScript 5.x** - Full type safety
- **✅ Form Validation** - Zod schemas with Mantine Form integration
- **🧪 Testing** - Vitest with React Testing Library and MSW
- **🎨 Code Quality** - Prettier, ESLint, Husky, lint-staged
- **📊 Web Vitals** - Performance monitoring and analytics
- **🔒 Error Boundaries** - Graceful error handling
- **📦 PWA Ready** - Progressive Web App configuration

## 📦 Tech Stack

### Core
- React 19.x (Latest)
- TypeScript 5.x (Latest)
- Vite 7.x (Latest with PWA plugin)

### UI & Styling
- @mantine/core 8.x (Complete UI library)
- @mantine/hooks, @mantine/form, @mantine/dates
- @mantine/notifications, @mantine/modals, @mantine/spotlight
- @mantine/dropzone, @mantine/carousel, @mantine/nprogress
- PostCSS with Mantine preset and simple variables
- @fontsource/oswald & @fontsource/roboto
- @tabler/icons-react (Icon library)

### Mobile Development
- @capacitor/core 7.x (Latest)
- @capacitor/android & @capacitor/ios
- @capacitor/app, @capacitor/device
- @capacitor/push-notifications, @capacitor/local-notifications
- @capacitor/toast
- @capawesome/capacitor-android-edge-to-edge-support

### Data & State Management
- Apollo Client 4.x (GraphQL with WebSocket support)
- Axios (Latest - REST API)
- Zustand (Latest - State management with persistence)
- Dexie (Latest - IndexedDB wrapper)

### Form Validation & Testing
- Zod (Schema validation)
- Vitest & @testing-library/react (Testing framework)
- MSW (API mocking for tests)
- React Hook Form compatible patterns

### Developer Experience & Code Quality
- @reactuses/core (React utilities)
- i18next & react-i18next (Internationalization)
- @sentry/react 10.x (Error tracking with performance)
- dayjs (Date utilities)
- Prettier & ESLint (Code formatting)
- Husky & lint-staged (Git hooks)
- commitlint (Commit message linting)
- web-vitals (Performance monitoring)
- vite-plugin-pwa (Progressive Web App)

## 🛠️ Installation

1. **Clone and setup the project:**
```bash
cd your-project-directory
npm install
```

2. **Environment setup:**
```bash
cp .env.example .env
# Edit .env with your configuration
```

3. **Start development server:**
```bash
npm run dev
```

## 🌱 Environment Variables

Copy `.env.example` to `.env` and configure:

```env
# App Configuration
VITE_APP_NAME="Your App Name"
VITE_APP_VERSION="0.1.0"

# API Configuration
VITE_API_BASE_URL="https://api.yourdomain.com"
VITE_GRAPHQL_ENDPOINT="https://api.yourdomain.com/graphql"

# Sentry (Optional)
VITE_SENTRY_DSN="your-sentry-dsn"
VITE_SENTRY_ENVIRONMENT="development"

# Add other variables as needed
```

## 📱 Mobile Development

### Setup Capacitor

1. **Add platforms:**
```bash
npm run cap:add ios
npm run cap:add android
```

2. **Build and sync:**
```bash
npm run build:mobile
```

3. **Open in native IDE:**
```bash
npm run cap:open ios
npm run cap:open android
```

### Available Scripts

```bash
npm run dev          # Start development server
npm run build        # Build for production
npm run preview      # Preview production build
npm run build:mobile # Build and copy to mobile platforms
npm run android      # Build and run on Android
npm run ios          # Build and run on iOS
```

## 🏗️ Project Structure

```
src/
├── components/           # Reusable UI components
├── pages/               # Page components
├── hooks/               # Custom React hooks
├── services/            # External service integrations
│   ├── api/            # REST API client and utilities
│   ├── graphql/        # GraphQL client, queries, mutations
│   └── database/       # IndexedDB abstraction (Dexie)
├── stores/             # Zustand state stores
├── utils/              # Utility functions and constants
├── types/              # TypeScript type definitions
├── i18n/               # Internationalization configuration
│   └── locales/        # Translation files (en, es, fr)
├── assets/             # Static assets
├── App.tsx             # Main application component
├── main.tsx            # Application entry point
└── theme.ts            # Mantine theme configuration
```

## 🔧 Architecture

### API Layer
- **REST API**: Axios-based client with interceptors, error handling, and auth
- **GraphQL**: Apollo Client with caching, subscriptions, and error management
- **Local Database**: Dexie wrapper for IndexedDB with automatic migrations

### State Management
- **Auth Store**: User authentication and session management
- **App Store**: Global application state and settings
- Zustand with persistence for local storage integration

### UI Components
- Mantine UI library with custom theming
- Responsive design with mobile-first approach
- Dark/light theme support

### Internationalization
- i18next with React integration
- Support for English, Spanish, and French
- Easy to add new languages

## 🎨 Customization

### Theme
Edit `src/theme.ts` to customize colors, fonts, and component defaults:

```typescript
export const theme = createTheme({
  primaryColor: 'blue',
  fontFamily: 'Roboto, sans-serif',
  headings: { fontFamily: 'Oswald, sans-serif' },
  // ... your customizations
})
```

### API Endpoints
Configure API endpoints in `src/utils/constants.ts`:

```typescript
export const API_ENDPOINTS = {
  AUTH: {
    LOGIN: '/auth/login',
    // ... other endpoints
  },
  // ... your endpoints
}
```

## 🧪 Development Guidelines

### Adding New Components
1. Create component in appropriate folder
2. Export from index file
3. Add TypeScript interfaces
4. Include proper error handling
5. Add translations if needed

### State Management
- Use Zustand stores for global state
- Keep stores focused and small
- Use React's built-in state for component-level state

### API Integration
- Use the provided API client for REST endpoints
- Use Apollo Client hooks for GraphQL
- Implement proper error handling and loading states

## 🚀 Deployment

### Web Deployment
```bash
npm run build
# Deploy dist/ folder to your hosting service
```

### Mobile App Store
1. Build for production: `npm run build:mobile`
2. Open in Xcode/Android Studio: `npm run cap:open [platform]`
3. Configure app signing and metadata
4. Build and submit to app stores

## 🔍 Error Monitoring

The template includes Sentry integration for error tracking:

1. Set `VITE_SENTRY_DSN` in your environment
2. Errors are automatically captured and reported
3. User feedback can be collected on errors
4. Performance monitoring is enabled

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## 📄 License

This template is open source and available under the MIT License.

## 🆘 Support

For questions and support:
- Check the documentation in each service/component
- Review the example implementations
- Open an issue for bugs or feature requests

---

Happy coding! 🎉

import React from 'react'
import ReactDOM from 'react-dom/client'
import { MantineProvider } from '@mantine/core'
import { ModalsProvider } from '@mantine/modals'
import { Notifications } from '@mantine/notifications'
import { NavigationProgress } from '@mantine/nprogress'
import { ApolloProvider } from '@apollo/client/react'
import * as Sentry from '@sentry/react'

import App from './App.tsx'
import { theme } from './theme'
import { apolloClient } from './services/graphql/client'
import { initializeApp } from './utils/app-initialization'
import './i18n/config'
import '@mantine/core/styles.css'
import '@mantine/notifications/styles.css'
import '@mantine/nprogress/styles.css'
import '@mantine/dropzone/styles.css'
import '@mantine/carousel/styles.css'
import '@mantine/spotlight/styles.css'
import '@mantine/dates/styles.css'

// Initialize Sentry
if (import.meta.env.VITE_SENTRY_DSN) {
  Sentry.init({
    dsn: import.meta.env.VITE_SENTRY_DSN,
    environment: import.meta.env.VITE_SENTRY_ENVIRONMENT || 'development',
    tracesSampleRate: Number(import.meta.env.VITE_SENTRY_TRACE_SAMPLE_RATE) || 1.0,
    integrations: [
      Sentry.browserTracingIntegration(),
    ],
  })
}

// Initialize app (Capacitor, fonts, etc.)
initializeApp()

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <ApolloProvider client={apolloClient}>
      <MantineProvider theme={theme}>
        <ModalsProvider>
          <Notifications />
          <NavigationProgress />
          <App />
        </ModalsProvider>
      </MantineProvider>
    </ApolloProvider>
  </React.StrictMode>,
)

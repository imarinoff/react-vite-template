import { onCLS, onINP, onFCP, onLCP, onTTFB, Metric } from 'web-vitals'
import * as Sentry from '@sentry/react'

const vitalsUrl = 'https://vitals.vercel-analytics.com/v1/vitals'

function getConnectionSpeed(): string {
  const connection = (navigator as any).connection
  if (connection) {
    return connection.effectiveType || 'unknown'
  }
  return 'unknown'
}

function sendToAnalytics(metric: Metric) {
  const body = JSON.stringify({
    dsn: import.meta.env.VITE_VERCEL_ANALYTICS_ID, // Optional: Add Vercel Analytics
    id: metric.id,
    page: window.location.pathname,
    href: window.location.href,
    event_name: metric.name,
    value: metric.value.toString(),
    speed: getConnectionSpeed(),
  })

  if (import.meta.env.VITE_VERCEL_ANALYTICS_ID) {
    const blob = new Blob([body], { type: 'application/json' })
    if (navigator.sendBeacon) {
      navigator.sendBeacon(vitalsUrl, blob)
    } else {
      fetch(vitalsUrl, {
        body,
        method: 'POST',
        credentials: 'omit',
        keepalive: true,
        headers: {
          'Content-Type': 'application/json',
        },
      }).catch(console.error)
    }
  }
}

function sendToSentry(metric: Metric) {
  // Send Core Web Vitals to Sentry as custom metrics
  Sentry.addBreadcrumb({
    category: 'web-vitals',
    message: `${metric.name}: ${metric.value}`,
    level: 'info',
    data: {
      name: metric.name,
      value: metric.value,
      id: metric.id,
      delta: metric.delta,
      rating: getMetricRating(metric),
    },
  })
}

function getMetricRating(metric: Metric): 'good' | 'needs-improvement' | 'poor' {
  const thresholds = {
    CLS: [0.1, 0.25],
    INP: [200, 500],
    FCP: [1800, 3000],
    LCP: [2500, 4000],
    TTFB: [800, 1800],
  }

  const [good, poor] = thresholds[metric.name as keyof typeof thresholds] || [0, 0]
  
  if (metric.value <= good) return 'good'
  if (metric.value <= poor) return 'needs-improvement'
  return 'poor'
}

export function reportWebVitals(onPerfEntry?: (metric: Metric) => void) {
  const reportMetric = (metric: Metric) => {
    // Send to custom callback
    if (onPerfEntry && typeof onPerfEntry === 'function') {
      onPerfEntry(metric)
    }

    // Send to Sentry
    sendToSentry(metric)

    // Send to analytics service
    sendToAnalytics(metric)

    // Log in development
    if (import.meta.env.DEV) {
      console.log(`[Web Vitals] ${metric.name}:`, {
        value: metric.value,
        rating: getMetricRating(metric),
        delta: metric.delta,
        id: metric.id,
      })
    }
  }

  onCLS(reportMetric)
  onINP(reportMetric)
  onFCP(reportMetric)
  onLCP(reportMetric)
  onTTFB(reportMetric)
}

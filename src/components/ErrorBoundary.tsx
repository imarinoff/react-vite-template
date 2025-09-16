import { Component, ErrorInfo, ReactNode } from 'react'
import { Container, Title, Text, Button, Stack, Alert, Code } from '@mantine/core'
import { IconAlertTriangle } from '@tabler/icons-react'
import * as Sentry from '@sentry/react'

interface Props {
  children: ReactNode
  fallback?: ReactNode
}

interface State {
  hasError: boolean
  error?: Error
  errorInfo?: ErrorInfo
}

export class ErrorBoundary extends Component<Props, State> {
  constructor(props: Props) {
    super(props)
    this.state = { hasError: false }
  }

  static getDerivedStateFromError(error: Error): State {
    return { hasError: true, error }
  }

  componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    this.setState({ error, errorInfo })
    
    // Log error to Sentry
    Sentry.captureException(error, {
      contexts: {
        react: {
          componentStack: errorInfo.componentStack,
        },
      },
    })
  }

  handleReset = () => {
    this.setState({ hasError: false, error: undefined, errorInfo: undefined })
  }

  render() {
    if (this.state.hasError) {
      if (this.props.fallback) {
        return this.props.fallback
      }

      return (
        <Container size="sm" py="xl">
          <Stack gap="md" align="center">
            <Alert
              icon={<IconAlertTriangle size="1rem" />}
              title="Something went wrong"
              color="red"
              variant="light"
            >
              An unexpected error occurred. The error has been logged and we'll look into it.
            </Alert>

            <Stack gap="sm" align="center">
              <Title order={2}>Oops! Something went wrong</Title>
              <Text c="dimmed" ta="center">
                We're sorry for the inconvenience. Please try refreshing the page or contact support if the problem persists.
              </Text>
            </Stack>

            {import.meta.env.DEV && this.state.error && (
              <Stack gap="xs" w="100%">
                <Text fw={500}>Error Details (Development Only):</Text>
                <Code block>{this.state.error.toString()}</Code>
                {this.state.errorInfo && (
                  <Code block>{this.state.errorInfo.componentStack}</Code>
                )}
              </Stack>
            )}

            <Stack gap="sm" align="center" style={{ flexDirection: 'row' }}>
              <Button onClick={this.handleReset} variant="light">
                Try Again
              </Button>
              <Button onClick={() => window.location.reload()} variant="filled">
                Refresh Page
              </Button>
            </Stack>
          </Stack>
        </Container>
      )
    }

    return this.props.children
  }
}

// Higher-order component wrapper for functional components
export const withErrorBoundary = <P extends object>(
  Component: React.ComponentType<P>,
  fallback?: ReactNode
) => {
  return (props: P) => (
    <ErrorBoundary fallback={fallback}>
      <Component {...props} />
    </ErrorBoundary>
  )
}

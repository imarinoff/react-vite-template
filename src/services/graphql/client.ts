import { ApolloClient, InMemoryCache, createHttpLink, from, split } from '@apollo/client'
import { setContext } from '@apollo/client/link/context'
import { onError } from '@apollo/client/link/error'
import { getMainDefinition } from '@apollo/client/utilities'
import { GraphQLWsLink } from '@apollo/client/link/subscriptions'
import { createClient } from 'graphql-ws'
import * as Sentry from '@sentry/react'

// HTTP Link for queries and mutations
const httpLink = createHttpLink({
  uri: import.meta.env.VITE_GRAPHQL_ENDPOINT || 'http://localhost:4000/graphql',
})

// WebSocket Link for subscriptions (if WebSocket endpoint is provided)
const wsLink = import.meta.env.VITE_GRAPHQL_WS_ENDPOINT
  ? new GraphQLWsLink(
      createClient({
        url: import.meta.env.VITE_GRAPHQL_WS_ENDPOINT,
        connectionParams: () => {
          const token = localStorage.getItem('auth_token')
          return {
            authToken: token ? `Bearer ${token}` : '',
          }
        },
      })
    )
  : null

// Split link based on operation type
const splitLink = wsLink
  ? split(
      ({ query }) => {
        const definition = getMainDefinition(query)
        return (
          definition.kind === 'OperationDefinition' &&
          definition.operation === 'subscription'
        )
      },
      wsLink,
      httpLink
    )
  : httpLink

// Auth link to add authorization header
const authLink = setContext((_, { headers }) => {
  const token = localStorage.getItem('auth_token')
  return {
    headers: {
      ...headers,
      authorization: token ? `Bearer ${token}` : '',
    },
  }
})

// Error link to handle GraphQL errors
const errorLink = onError(({ graphQLErrors, networkError, operation, forward }) => {
  if (graphQLErrors) {
    graphQLErrors.forEach(({ message, locations, path, extensions }) => {
      const errorMessage = `[GraphQL error]: Message: ${message}, Location: ${locations}, Path: ${path}`
      console.error(errorMessage)
      
      // Log to Sentry
      Sentry.captureException(new Error(errorMessage), {
        contexts: {
          graphql: {
            operation: operation.operationName,
            query: operation.query.loc?.source.body,
            variables: operation.variables,
          },
        },
      })

      // Handle specific error types
      if (extensions?.code === 'UNAUTHENTICATED') {
        // Handle authentication errors
        localStorage.removeItem('auth_token')
        window.location.href = '/login'
      }
    })
  }

  if (networkError) {
    console.error(`[Network error]: ${networkError}`)
    Sentry.captureException(networkError)
    
    // Handle network errors
    if ('statusCode' in networkError && networkError.statusCode === 401) {
      localStorage.removeItem('auth_token')
      window.location.href = '/login'
    }
  }
})

// Create Apollo Client
export const apolloClient = new ApolloClient({
  link: from([errorLink, authLink, splitLink]),
  cache: new InMemoryCache({
    typePolicies: {
      // Define cache policies for specific types
      Query: {
        fields: {
          // Example: Define merge policy for paginated fields
          posts: {
            keyArgs: false,
            merge(existing = [], incoming) {
              return [...existing, ...incoming]
            },
          },
        },
      },
    },
  }),
  defaultOptions: {
    watchQuery: {
      errorPolicy: 'all',
    },
    query: {
      errorPolicy: 'all',
    },
  },
  connectToDevTools: import.meta.env.DEV,
})

// Helper functions for common operations
export const updateAuthToken = (token: string) => {
  localStorage.setItem('auth_token', token)
  // Reset the Apollo Client to use the new token
  apolloClient.resetStore()
}

export const clearAuthToken = () => {
  localStorage.removeItem('auth_token')
  // Clear the Apollo Client cache
  apolloClient.clearStore()
}

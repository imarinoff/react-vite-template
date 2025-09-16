import { setupServer } from 'msw/node'
import { http, HttpResponse } from 'msw'

export const handlers = [
  // Mock API endpoints for testing
  http.get('/api/users', () => {
    return HttpResponse.json([
      { id: '1', name: 'John Doe', email: 'john@example.com' },
      { id: '2', name: 'Jane Doe', email: 'jane@example.com' },
    ])
  }),

  http.post('/api/auth/login', async ({ request }) => {
    const { email, password } = await request.json() as any
    
    if (email === 'test@example.com' && password === 'password') {
      return HttpResponse.json({
        token: 'mock-jwt-token',
        user: { id: '1', email: 'test@example.com', name: 'Test User' }
      })
    }
    
    return HttpResponse.json(
      { message: 'Invalid credentials' },
      { status: 401 }
    )
  }),

  http.get('/api/auth/me', ({ request }) => {
    const authHeader = request.headers.get('authorization')
    
    if (authHeader?.includes('mock-jwt-token')) {
      return HttpResponse.json({
        id: '1',
        email: 'test@example.com',
        name: 'Test User'
      })
    }
    
    return HttpResponse.json(
      { message: 'Unauthorized' },
      { status: 401 }
    )
  }),
]

export const server = setupServer(...handlers)

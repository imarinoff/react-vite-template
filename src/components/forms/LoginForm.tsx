import { useState } from 'react'
import {
  Paper,
  Title,
  TextInput,
  PasswordInput,
  Button,
  Stack,
  Text,
  Alert,
  Anchor,
  Checkbox,
} from '@mantine/core'
import { useForm } from '@mantine/form'
import { IconAlertTriangle, IconLock, IconMail } from '@tabler/icons-react'
import { z } from 'zod'
import { useAuthStore } from '@stores/authStore'

// Zod schema for login validation
const loginSchema = z.object({
  email: z
    .string()
    .email('Please enter a valid email address')
    .min(1, 'Email is required'),
  password: z
    .string()
    .min(8, 'Password must be at least 8 characters')
    .regex(
      /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/,
      'Password must contain at least one lowercase letter, one uppercase letter, and one number'
    ),
  rememberMe: z.boolean().optional(),
})

type LoginFormData = z.infer<typeof loginSchema>

interface LoginFormProps {
  onSuccess?: () => void
  onForgotPassword?: () => void
  onSignUp?: () => void
}

export function LoginForm({ onSuccess, onForgotPassword, onSignUp }: LoginFormProps) {
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const login = useAuthStore((state) => state.login)

  const form = useForm({
    initialValues: {
      email: '',
      password: '',
      rememberMe: false,
    },
    validate: {
      email: (value) => {
        const result = z.string().email('Please enter a valid email address').safeParse(value)
        return result.success ? null : result.error.issues[0].message
      },
      password: (value) => {
        const result = loginSchema.shape.password.safeParse(value)
        return result.success ? null : result.error.issues[0].message
      },
    },
  })

  const handleSubmit = async (values: LoginFormData) => {
    setIsSubmitting(true)
    setError(null)

    try {
      // Use the auth store login function which handles the API call
      await login(values.email, values.password)
      onSuccess?.()
    } catch (error) {
      setError(error instanceof Error ? error.message : 'Login failed')
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <Paper p="xl" shadow="sm" radius="md" w="100%" maw={400}>
      <Stack gap="lg">
        <div style={{ textAlign: 'center' }}>
          <Title order={2} mb="xs">Welcome back</Title>
          <Text c="dimmed" size="sm">
            Sign in to your account to continue
          </Text>
        </div>

        {error && (
          <Alert
            icon={<IconAlertTriangle size="1rem" />}
            title="Login Failed"
            color="red"
            variant="light"
          >
            {error}
          </Alert>
        )}

        <form onSubmit={form.onSubmit(handleSubmit)}>
          <Stack gap="md">
            <TextInput
              label="Email"
              placeholder="your@email.com"
              leftSection={<IconMail size="1rem" />}
              withAsterisk
              {...form.getInputProps('email')}
            />

            <PasswordInput
              label="Password"
              placeholder="Your password"
              leftSection={<IconLock size="1rem" />}
              withAsterisk
              {...form.getInputProps('password')}
            />

            <Stack gap="xs">
              <Checkbox
                label="Remember me"
                {...form.getInputProps('rememberMe', { type: 'checkbox' })}
              />
              
              <Button
                type="submit"
                fullWidth
                loading={isSubmitting}
                disabled={!form.isValid()}
              >
                Sign in
              </Button>
            </Stack>
          </Stack>
        </form>

        <Stack gap="xs" align="center">
          {onForgotPassword && (
            <Anchor size="sm" onClick={onForgotPassword}>
              Forgot your password?
            </Anchor>
          )}
          
          {onSignUp && (
            <Text size="sm" ta="center">
              Don't have an account?{' '}
              <Anchor onClick={onSignUp}>
                Sign up
              </Anchor>
            </Text>
          )}
        </Stack>

        {/* Development helper */}
        {import.meta.env.DEV && (
          <Paper p="sm" bg="blue.0" radius="sm">
            <Text size="sm" fw={500} mb="xs">Demo Credentials:</Text>
            <Text size="xs" c="dimmed">Email: demo@example.com</Text>
            <Text size="xs" c="dimmed">Password: Demo123456</Text>
          </Paper>
        )}
      </Stack>
    </Paper>
  )
}

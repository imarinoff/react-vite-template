import { useState } from 'react'
import {
  Paper,
  Title,
  TextInput,
  Textarea,
  Select,
  NumberInput,
  Button,
  Group,
  Stack,
  Text,
  Alert,
  MultiSelect,
  Checkbox,
} from '@mantine/core'
import { DatePickerInput } from '@mantine/dates'
import { useForm } from '@mantine/form'
import { IconAlertTriangle, IconCheck } from '@tabler/icons-react'
import { z } from 'zod'
import dayjs from 'dayjs'

// Zod schema for form validation
const userProfileSchema = z.object({
  firstName: z
    .string()
    .min(2, 'First name must be at least 2 characters')
    .max(50, 'First name must not exceed 50 characters'),
  lastName: z
    .string()
    .min(2, 'Last name must be at least 2 characters')
    .max(50, 'Last name must not exceed 50 characters'),
  email: z
    .string()
    .email('Please enter a valid email address')
    .min(1, 'Email is required'),
  age: z
    .number()
    .min(13, 'Must be at least 13 years old')
    .max(120, 'Age must be realistic')
    .nullable()
    .transform((val) => val || undefined),
  bio: z
    .string()
    .max(500, 'Bio must not exceed 500 characters')
    .optional(),
  country: z
    .string()
    .min(1, 'Please select a country'),
  skills: z
    .array(z.string())
    .min(1, 'Please select at least one skill'),
  birthDate: z
    .date()
    .max(new Date(), 'Birth date cannot be in the future')
    .refine(
      (date) => dayjs().diff(dayjs(date), 'years') >= 13,
      'Must be at least 13 years old'
    ),
  newsletter: z.boolean(),
  terms: z
    .boolean()
    .refine((val) => val === true, 'You must accept the terms and conditions'),
})

type UserProfileFormData = z.infer<typeof userProfileSchema>

const countries = [
  { value: 'us', label: 'United States' },
  { value: 'ca', label: 'Canada' },
  { value: 'uk', label: 'United Kingdom' },
  { value: 'de', label: 'Germany' },
  { value: 'fr', label: 'France' },
  { value: 'es', label: 'Spain' },
  { value: 'it', label: 'Italy' },
  { value: 'jp', label: 'Japan' },
  { value: 'au', label: 'Australia' },
]

const skills = [
  { value: 'javascript', label: 'JavaScript' },
  { value: 'typescript', label: 'TypeScript' },
  { value: 'react', label: 'React' },
  { value: 'vue', label: 'Vue.js' },
  { value: 'angular', label: 'Angular' },
  { value: 'nodejs', label: 'Node.js' },
  { value: 'python', label: 'Python' },
  { value: 'java', label: 'Java' },
  { value: 'csharp', label: 'C#' },
  { value: 'php', label: 'PHP' },
]

export function UserProfileForm() {
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitResult, setSubmitResult] = useState<{
    type: 'success' | 'error'
    message: string
  } | null>(null)

  const form = useForm({
    initialValues: {
      firstName: '',
      lastName: '',
      email: '',
      age: undefined as number | undefined,
      bio: '',
      country: '',
      skills: [] as string[],
      birthDate: new Date(2000, 0, 1),
      newsletter: false,
      terms: false,
    },
    validate: {
      firstName: (value) => {
        const result = z.string().min(2, 'First name must be at least 2 characters').safeParse(value)
        return result.success ? null : result.error.issues[0].message
      },
      lastName: (value) => {
        const result = z.string().min(2, 'Last name must be at least 2 characters').safeParse(value)
        return result.success ? null : result.error.issues[0].message
      },
      email: (value) => {
        const result = z.string().email('Please enter a valid email address').safeParse(value)
        return result.success ? null : result.error.issues[0].message
      },
      age: (value) => {
        if (value === undefined) return 'Age is required'
        const result = z.number().min(13, 'Must be at least 13 years old').max(120, 'Age must be realistic').safeParse(value)
        return result.success ? null : result.error.issues[0].message
      },
      country: (value) => {
        const result = z.string().min(1, 'Please select a country').safeParse(value)
        return result.success ? null : result.error.issues[0].message
      },
      skills: (value) => {
        const result = z.array(z.string()).min(1, 'Please select at least one skill').safeParse(value)
        return result.success ? null : result.error.issues[0].message
      },
      terms: (value) => {
        return value ? null : 'You must accept the terms and conditions'
      },
    },
  })

  const handleSubmit = async (values: UserProfileFormData) => {
    setIsSubmitting(true)
    setSubmitResult(null)

    try {
      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 2000))
      
      // Mock validation - in real app, this would be API response
      if (values.email === 'test@error.com') {
        throw new Error('Email already exists')
      }

      console.log('Form submitted:', values)
      setSubmitResult({
        type: 'success',
        message: 'Profile updated successfully!',
      })
      
      // Reset form on success
      form.reset()
    } catch (error) {
      setSubmitResult({
        type: 'error',
        message: error instanceof Error ? error.message : 'An error occurred',
      })
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <Paper p="lg" shadow="sm" radius="md">
      <Stack gap="lg">
        <Title order={2}>User Profile Form</Title>
        <Text c="dimmed">
          Complete form validation example using Zod and Mantine Form
        </Text>

        {submitResult && (
          <Alert
            icon={
              submitResult.type === 'success' ? (
                <IconCheck size="1rem" />
              ) : (
                <IconAlertTriangle size="1rem" />
              )
            }
            title={submitResult.type === 'success' ? 'Success' : 'Error'}
            color={submitResult.type === 'success' ? 'green' : 'red'}
          >
            {submitResult.message}
          </Alert>
        )}

        <form onSubmit={form.onSubmit(handleSubmit)}>
          <Stack gap="md">
            <Group grow>
              <TextInput
                label="First Name"
                placeholder="Enter your first name"
                withAsterisk
                {...form.getInputProps('firstName')}
              />
              <TextInput
                label="Last Name"
                placeholder="Enter your last name"
                withAsterisk
                {...form.getInputProps('lastName')}
              />
            </Group>

            <TextInput
              label="Email"
              placeholder="your.email@example.com"
              withAsterisk
              {...form.getInputProps('email')}
            />

            <Group grow>
              <NumberInput
                label="Age"
                placeholder="Enter your age"
                min={13}
                max={120}
                {...form.getInputProps('age')}
              />
              <Select
                label="Country"
                placeholder="Select your country"
                data={countries}
                withAsterisk
                searchable
                {...form.getInputProps('country')}
              />
            </Group>

            <DatePickerInput
              label="Birth Date"
              placeholder="Select your birth date"
              withAsterisk
              maxDate={new Date()}
              {...form.getInputProps('birthDate')}
            />

            <MultiSelect
              label="Skills"
              placeholder="Select your skills"
              data={skills}
              withAsterisk
              searchable
              {...form.getInputProps('skills')}
            />

            <Textarea
              label="Bio"
              placeholder="Tell us about yourself (optional)"
              minRows={3}
              maxRows={5}
              {...form.getInputProps('bio')}
            />

            <Stack gap="xs">
              <Checkbox
                label="Subscribe to newsletter"
                {...form.getInputProps('newsletter', { type: 'checkbox' })}
              />
              <Checkbox
                label="I accept the terms and conditions *"
                {...form.getInputProps('terms', { type: 'checkbox' })}
              />
            </Stack>

            <Group justify="flex-end" mt="md">
              <Button
                type="button"
                variant="light"
                onClick={() => form.reset()}
                disabled={isSubmitting}
              >
                Reset
              </Button>
              <Button
                type="submit"
                loading={isSubmitting}
                disabled={!form.isValid()}
              >
                Save Profile
              </Button>
            </Group>
          </Stack>
        </form>

        {/* Development helper */}
        {import.meta.env.DEV && (
          <Paper p="sm" bg="gray.0" radius="sm">
            <Text size="sm" fw={500} mb="xs">
              Development Info:
            </Text>
            <Text size="xs" c="dimmed">
              Form valid: {form.isValid() ? 'Yes' : 'No'}
            </Text>
            <Text size="xs" c="dimmed">
              Touched fields: {Object.keys(form.isTouched()).join(', ') || 'None'}
            </Text>
            <Text size="xs" c="dimmed">
              Try email "test@error.com" to simulate server error
            </Text>
          </Paper>
        )}
      </Stack>
    </Paper>
  )
}

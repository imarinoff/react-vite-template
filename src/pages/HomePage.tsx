import {
  Title,
  Text,
  Card,
  SimpleGrid,
  Stack,
  ThemeIcon,
  Group,
  Badge,
} from '@mantine/core'
import { useTranslation } from 'react-i18next'
import {
  IconBolt,
  IconBrandReact,
  IconPalette,
  IconDeviceMobile,
  IconLink,
  IconDatabase,
  IconChartDots3,
  IconWorld,
  IconBug,
  IconForms,
  IconTestPipe,
  IconCode,
  IconShield,
  IconGauge,
  IconDeviceTablet,
} from '@tabler/icons-react'

export function HomePage() {
  const { t } = useTranslation()

  const features = [
    {
      icon: IconBolt,
      title: 'Vite 7.x + PWA',
      description: 'Fast development with PWA support',
      color: 'yellow',
    },
    {
      icon: IconBrandReact,
      title: 'React 19.x',
      description: 'Latest React with TypeScript 5.x',
      color: 'blue',
    },
    {
      icon: IconPalette,
      title: 'Mantine UI 8.x',
      description: 'Complete component library',
      color: 'grape',
    },
    {
      icon: IconDeviceMobile,
      title: 'Capacitor 7.x',
      description: 'Cross-platform mobile development',
      color: 'teal',
    },
    {
      icon: IconLink,
      title: 'GraphQL + REST',
      description: 'Apollo Client 4.x + Axios integration',
      color: 'pink',
    },
    {
      icon: IconDatabase,
      title: 'IndexedDB',
      description: 'Dexie wrapper for local storage',
      color: 'orange',
    },
    {
      icon: IconChartDots3,
      title: 'Zustand Store',
      description: 'State management with persistence',
      color: 'green',
    },
    {
      icon: IconWorld,
      title: 'i18next',
      description: 'Multi-language support (EN/ES/FR)',
      color: 'cyan',
    },
    {
      icon: IconBug,
      title: 'Sentry 10.x',
      description: 'Error tracking & performance monitoring',
      color: 'red',
    },
    {
      icon: IconForms,
      title: 'Form Validation',
      description: 'Zod schemas + Mantine Form',
      color: 'indigo',
    },
    {
      icon: IconTestPipe,
      title: 'Testing Suite',
      description: 'Vitest + React Testing Library + MSW',
      color: 'violet',
    },
    {
      icon: IconCode,
      title: 'Code Quality',
      description: 'Prettier, ESLint, Husky, lint-staged',
      color: 'dark',
    },
    {
      icon: IconShield,
      title: 'Error Boundaries',
      description: 'Graceful error handling + Sentry',
      color: 'red',
    },
    {
      icon: IconGauge,
      title: 'Web Vitals',
      description: 'Performance monitoring & analytics',
      color: 'lime',
    },
    {
      icon: IconDeviceTablet,
      title: 'PWA Ready',
      description: 'Progressive Web App configuration',
      color: 'blue',
    },
  ]

  return (
    <Stack gap="xl">
      <Stack gap="md" ta="center">
        <Title order={1}>{t('home.welcome')}</Title>
        <Text size="lg" c="dimmed" maw={600} mx="auto">
          {t('home.subtitle')}
        </Text>
        <Group justify="center" gap="xs">
          <Badge variant="light" size="lg" color="blue">
            React 19.x
          </Badge>
          <Badge variant="light" size="lg" color="indigo">
            TypeScript 5.x
          </Badge>
          <Badge variant="light" size="lg" color="yellow">
            Vite 7.x
          </Badge>
          <Badge variant="light" size="lg" color="teal">
            Capacitor 7.x
          </Badge>
          <Badge variant="light" size="lg" color="grape">
            Mantine 8.x
          </Badge>
          <Badge variant="light" size="lg" color="pink">
            PWA Ready
          </Badge>
        </Group>
      </Stack>

      <div>
        <Title order={2} mb="md" ta="center">
          {t('home.features.title')}
        </Title>
        <SimpleGrid cols={{ base: 1, sm: 2, md: 3 }} spacing="md">
          {features.map((feature, index) => (
            <Card key={index} shadow="sm" padding="lg" withBorder>
              <Stack gap="sm">
                <Group>
                  <ThemeIcon
                    size="xl"
                    variant="light"
                    color={feature.color}
                  >
                    <feature.icon size="1.5rem" />
                  </ThemeIcon>
                  <div>
                    <Text fw={500} size="sm">
                      {feature.title}
                    </Text>
                    <Text size="xs" c="dimmed">
                      {feature.description}
                    </Text>
                  </div>
                </Group>
              </Stack>
            </Card>
          ))}
        </SimpleGrid>
      </div>
    </Stack>
  )
}

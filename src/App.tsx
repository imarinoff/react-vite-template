import { Container, AppShell, Burger, Group, Title } from '@mantine/core'
import { useDisclosure } from '@mantine/hooks'
import { useTranslation } from 'react-i18next'
import { HomePage } from '@pages/HomePage'
import { Navigation } from '@components/Navigation'

function App() {
  const [opened, { toggle }] = useDisclosure()
  const { t } = useTranslation()

  return (
    <AppShell
      header={{ height: 60 }}
      navbar={{
        width: 300,
        breakpoint: 'sm',
        collapsed: { mobile: !opened },
      }}
      padding="md"
    >
      <AppShell.Header>
        <Group h="100%" px="md">
          <Burger
            opened={opened}
            onClick={toggle}
            hiddenFrom="sm"
            size="sm"
          />
          <Title order={3}>{t('app.title')}</Title>
        </Group>
      </AppShell.Header>

      <AppShell.Navbar p="md">
        <Navigation />
      </AppShell.Navbar>

      <AppShell.Main>
        <Container size="lg">
          <HomePage />
        </Container>
      </AppShell.Main>
    </AppShell>
  )
}

export default App

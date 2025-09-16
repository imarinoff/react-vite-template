import { NavLink, Stack, Group, Text, ThemeIcon } from '@mantine/core'
import { useTranslation } from 'react-i18next'
import { 
  IconHome, 
  IconDashboard, 
  IconUser, 
  IconSettings, 
  IconLogout 
} from '@tabler/icons-react'
import { useAuthStore } from '@stores/authStore'

export function Navigation() {
  const { t } = useTranslation()
  const { isAuthenticated, logout } = useAuthStore()

  const navigationItems = [
    {
      label: t('navigation.home'),
      icon: IconHome,
      href: '/',
    },
    {
      label: t('navigation.dashboard'),
      icon: IconDashboard,
      href: '/dashboard',
      requireAuth: true,
    },
    {
      label: t('navigation.profile'),
      icon: IconUser,
      href: '/profile',
      requireAuth: true,
    },
    {
      label: t('navigation.settings'),
      icon: IconSettings,
      href: '/settings',
    },
  ]

  const filteredItems = navigationItems.filter(
    item => !item.requireAuth || isAuthenticated
  )

  return (
    <Stack gap="xs">
      {filteredItems.map((item) => (
        <NavLink
          key={item.href}
          href={item.href}
          label={item.label}
          leftSection={
            <ThemeIcon variant="light" size="sm">
              <item.icon size="1rem" />
            </ThemeIcon>
          }
        />
      ))}
      
      {isAuthenticated && (
        <NavLink
          label={t('navigation.logout')}
          leftSection={
            <ThemeIcon variant="light" size="sm" color="red">
              <IconLogout size="1rem" />
            </ThemeIcon>
          }
          onClick={() => logout()}
          style={{ cursor: 'pointer' }}
        />
      )}
    </Stack>
  )
}
